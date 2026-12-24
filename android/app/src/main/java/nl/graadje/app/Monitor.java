package nl.graadje.app;

import android.content.Context;

import org.json.JSONException;
import org.json.JSONObject;

/** Eén meting: bewaren, zo nodig waarschuwen en de widgets bijwerken. */
final class Monitor {
    private Monitor() { }

    /** Meet zelf, als de app dicht is. Alleen op een achtergrondthread. */
    static void measure(Context context) {
        Context c = context.getApplicationContext();
        Sensors sensors = new Sensors(c);
        try {
            sensors.readDump();
            JSONObject sample = sensors.sample();
            History.add(c, Sensors.batteryTemp(c), 60);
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
