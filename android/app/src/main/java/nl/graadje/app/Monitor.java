package nl.graadje.app;

import android.content.Context;

import org.json.JSONException;
import org.json.JSONObject;

import java.util.List;
import java.util.Map;

/** Eén meting: bewaren, zo nodig waarschuwen en de widgets bijwerken. */
final class Monitor {
    private Monitor() { }

    /** Is er iets om voor te meten als de app dicht is? */
    static boolean needed(Context c) {
        return Prefs.alert(c) || !Prefs.track(c).isEmpty() || Widgets.any(c);
    }

    /** Laat het meten op de achtergrond doorlopen of stoppen, afhankelijk van de instellingen. */
    static void sync(Context c) {
        LogJob.schedule(c);
        LiveService.sync(c);
    }

    /** Bewaart wat je bijhoudt, hooguit elke minuut. */
    static void keep(Context c, JSONObject sample) {
        List<String> ids = Prefs.track(c);
        if (!ids.contains("battery") && Widgets.showsPeak(c)) ids.add("battery"); // die widget heeft de batterij van vandaag nodig
        if (ids.isEmpty()) return;
        Map<String, Heat.Part> parts = Heat.read(sample);
        for (String id : ids) History.add(c, id, Info.number(id, parts, sample), 60);
    }

    /** Meet zelf, als de app dicht is. Alleen op een achtergrondthread. */
    static void measure(Context context) {
        Context c = context.getApplicationContext();
        Sensors sensors = new Sensors(c);
        try {
            sensors.readDump();
            JSONObject sample = sensors.sample();
            keep(c, sample);
            Alerts.check(c, sample);
            Widgets.show(c, sample);
        } catch (JSONException e) {
            // Volgende keer beter
        } finally {
            sensors.close();
        }
    }

    static void measureSoon(Context context, Runnable done) {
        new Thread(() -> {
            try {
                measure(context);
            } finally {
                if (done != null) done.run();
            }
        }, "graadje-meting").start();
    }
}
