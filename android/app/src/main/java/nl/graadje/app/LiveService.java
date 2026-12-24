package nl.graadje.app;

import android.app.Service;
import android.content.BroadcastReceiver;
import android.content.Context;
import android.content.Intent;
import android.content.IntentFilter;
import android.os.Handler;
import android.os.IBinder;
import android.os.Looper;
import android.os.SystemClock;

/** Meet steeds door zolang 'Direct' aanstaat. Android meldt zelf elke verandering van de batterij; tussendoor slaapt dit. */
public final class LiveService extends Service {
    private static final long GAP = 20_000;
    private static LiveService alive;
    private long lastAt = -GAP;
    private boolean busy;

    private final BroadcastReceiver battery = new BroadcastReceiver() {
        @Override
        public void onReceive(Context context, Intent intent) {
            long now = SystemClock.elapsedRealtime();
            if (busy || now - lastAt < GAP) return;
            lastAt = now;
            busy = true;
            Monitor.measureSoon(LiveService.this, () -> new Handler(Looper.getMainLooper()).post(() -> {
                busy = false;
                if (alive != null) Alerts.manager(alive).notify(Alerts.LIVE, alive.status());
            }));
        }
    };

    private static boolean wanted(Context c) {
        return Prefs.live(c) && Monitor.needed(c);
    }

    /** Start of stopt, afhankelijk van de instellingen. */
    static void sync(Context context) {
        Context c = context.getApplicationContext();
        new Handler(Looper.getMainLooper()).post(() -> {
            if (!wanted(c)) {
                if (alive != null) alive.stopSelf();
            } else if (alive == null) {
                try {
                    c.startForegroundService(new Intent(c, LiveService.class));
                } catch (IllegalStateException | SecurityException e) {
                    // Mag niet vanuit de achtergrond; zodra je de app opent lukt het wel
                }
            }
        });
    }

    private android.app.Notification status() {
        Double temp = Prefs.alert(this) || Prefs.track(this).contains("battery") ? Sensors.batteryTemp(this) : null;
        return Alerts.build(this, Alerts.QUIET, temp == null ? "Graadje meet door" : "Batterij " + Info.degrees(temp), "Graadje meet door. Uitzetten kan bij Instellingen.", 0);
    }

    @Override
    public void onCreate() {
        super.onCreate();
        try {
            startForeground(Alerts.LIVE, status());
        } catch (IllegalStateException | SecurityException e) {
            stopSelf();
            return;
        }
        alive = this;
        IntentFilter filter = new IntentFilter(Intent.ACTION_BATTERY_CHANGED);
        filter.addAction(Intent.ACTION_SCREEN_ON); // meteen verse widgets als je kijkt
        registerReceiver(battery, filter);
    }

    @Override
    public int onStartCommand(Intent intent, int flags, int startId) {
        if (alive == null || !wanted(this)) {
            stopSelf();
            return START_NOT_STICKY;
        }
        return START_STICKY;
    }

    @Override
    public void onDestroy() {
        if (alive == this) {
            alive = null;
            unregisterReceiver(battery);
        }
        super.onDestroy();
    }

    @Override
    public IBinder onBind(Intent intent) {
        return null;
    }
}
