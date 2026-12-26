package nl.graadje.app;

import android.app.Notification;
import android.app.NotificationChannel;
import android.app.NotificationManager;
import android.app.PendingIntent;
import android.content.Context;
import android.content.Intent;
import android.content.SharedPreferences;
import android.service.notification.StatusBarNotification;

import org.json.JSONObject;

/** Waarschuwt één keer als de batterij de gekozen grens haalt, en pas opnieuw nadat hij is afgekoeld. */
final class Alerts {
    static final String HEAT = "hitte";
    static final int HOT = 1, TEST = 2;
    /** Zoveel graden onder de grens telt als afgekoeld; zo krijg je geen reeks meldingen rond de grens. */
    private static final double MARGIN = 2;

    private Alerts() { }

    static NotificationManager manager(Context c) {
        NotificationManager m = c.getSystemService(NotificationManager.class);
        boolean en = Lang.english(c);
        NotificationChannel heat = new NotificationChannel(HEAT, en ? "Heat alert" : "Waarschuwing bij hitte", NotificationManager.IMPORTANCE_HIGH);
        heat.setDescription(en ? "When your battery gets warmer than the limit you set" : "Als je batterij warmer wordt dan je hebt ingesteld");
        m.createNotificationChannel(heat);
        m.deleteNotificationChannel("meten"); // van de vaste melding uit oudere versies
        return m;
    }

    /** Mag Graadje een waarschuwing tonen? */
    static boolean allowed(Context c) {
        NotificationManager m = manager(c);
        return m.areNotificationsEnabled() && m.getNotificationChannel(HEAT).getImportance() != NotificationManager.IMPORTANCE_NONE;
    }

    static synchronized void check(Context c, JSONObject sample) {
        JSONObject battery = sample.optJSONObject("battery");
        double temp = battery == null ? Double.NaN : battery.optDouble("temp");
        if (Double.isNaN(temp)) return;
        SharedPreferences p = Prefs.of(c);
        boolean on = Prefs.alert(c), hot = p.getBoolean("hot", false);
        int limit = Prefs.limit(c);
        if (!on) {
            if (hot) forget(c);
        } else if (!hot && temp >= limit) {
            if (!allowed(c)) return;
            long now = System.currentTimeMillis();
            p.edit().putBoolean("hot", true).putFloat("peak", (float) temp).putLong("since", now).apply();
            manager(c).notify(HOT, heat(c, sample, temp, now));
        } else if (hot && temp <= limit - MARGIN) {
            p.edit().putBoolean("hot", false).apply();
            if (visible(c)) {
                boolean en = Lang.english(c);
                String now = Info.degrees(temp, en), most = Info.degrees(p.getFloat("peak", (float) temp), en);
                manager(c).notify(HOT, build(c, en ? "Your battery has cooled down" : "Je batterij is weer afgekoeld",
                        en ? "Now " + now + ". The peak was " + most + "." : "Nu " + now + ". Het heetst was " + most + ".", p.getLong("since", 0)));
            }
        } else if (hot) {
            if (temp > p.getFloat("peak", 0)) p.edit().putFloat("peak", (float) temp).apply();
            // De melding die er nog staat loopt stil mee; een weggeveegde komt niet terug
            if (visible(c)) manager(c).notify(HOT, heat(c, sample, temp, p.getLong("since", 0)));
        }
    }

    /** De grens is verzet: ligt die nu boven de temperatuur, dan geldt de oude waarschuwing niet meer. */
    static void changed(Context c) {
        Double temp = Sensors.batteryTemp(c);
        if (!Prefs.alert(c) || temp == null || temp < Prefs.limit(c)) forget(c);
    }

    private static synchronized void forget(Context c) {
        Prefs.of(c).edit().putBoolean("hot", false).apply();
        manager(c).cancel(HOT);
    }

    static void test(Context c, JSONObject sample) {
        JSONObject battery = sample.optJSONObject("battery");
        double temp = battery == null ? Double.NaN : battery.optDouble("temp");
        boolean en = Lang.english(c);
        manager(c).notify(TEST, build(c, (en ? "Test alert" : "Proefmelding") + (Double.isNaN(temp) ? "" : (en ? ": your battery is " : ": je batterij is ") + Info.degrees(temp, en)), Info.tip(sample, en), System.currentTimeMillis()));
    }

    private static boolean visible(Context c) {
        for (StatusBarNotification n : manager(c).getActiveNotifications()) if (n.getId() == HOT) return true;
        return false;
    }

    private static Notification heat(Context c, JSONObject sample, double temp, long since) {
        boolean en = Lang.english(c);
        return build(c, (en ? "Your battery is " : "Je batterij is ") + Info.degrees(temp, en), Info.tip(sample, en), since);
    }

    static Notification build(Context c, String title, String text, long since) {
        manager(c);
        return new Notification.Builder(c, HEAT)
                .setSmallIcon(R.drawable.ic_melding)
                .setColor(c.getColor(R.color.heat))
                .setContentTitle(title).setContentText(text)
                .setStyle(new Notification.BigTextStyle().bigText(text))
                .setContentIntent(openApp(c)).setAutoCancel(true)
                .setOnlyAlertOnce(true).setWhen(since).setShowWhen(true)
                .build();
    }

    static PendingIntent openApp(Context c) {
        return PendingIntent.getActivity(c, 0, new Intent(c, MainActivity.class).addFlags(Intent.FLAG_ACTIVITY_NEW_TASK), PendingIntent.FLAG_IMMUTABLE | PendingIntent.FLAG_UPDATE_CURRENT);
    }
}
