package nl.graadje.app;

import static org.junit.Assert.assertEquals;
import static org.junit.Assert.assertFalse;
import static org.junit.Assert.assertNotNull;
import static org.junit.Assert.assertNull;
import static org.junit.Assert.assertTrue;

import android.app.job.JobScheduler;
import android.content.Context;
import android.content.Intent;
import android.os.BatteryManager;
import android.os.Looper;
import android.view.WindowInsetsController;
import android.webkit.WebView;

import org.json.JSONArray;
import org.json.JSONObject;
import org.junit.Before;
import org.junit.Test;
import org.junit.runner.RunWith;
import org.robolectric.Robolectric;
import org.robolectric.RobolectricTestRunner;
import org.robolectric.RuntimeEnvironment;
import org.robolectric.Shadows;
import org.robolectric.android.controller.ActivityController;

import java.io.File;
import java.io.FileWriter;

@RunWith(RobolectricTestRunner.class)
public class AppTest {
    private Context context;

    @Before
    public void setUp() {
        context = RuntimeEnvironment.getApplication();
    }

    private void battery(int tenths) {
        context.sendStickyBroadcast(new Intent(Intent.ACTION_BATTERY_CHANGED)
                .putExtra(BatteryManager.EXTRA_TEMPERATURE, tenths)
                .putExtra(BatteryManager.EXTRA_LEVEL, 62).putExtra(BatteryManager.EXTRA_SCALE, 100)
                .putExtra(BatteryManager.EXTRA_VOLTAGE, 4100)
                .putExtra(BatteryManager.EXTRA_PLUGGED, BatteryManager.BATTERY_PLUGGED_WIRELESS)
                .putExtra(BatteryManager.EXTRA_STATUS, BatteryManager.BATTERY_STATUS_CHARGING));
    }

    @Test
    public void metingBevatBatterij() throws Exception {
        battery(314);
        Sensors sensors = new Sensors(context);
        JSONObject s = sensors.sample();
        JSONObject b = s.getJSONObject("battery");
        assertEquals(31.4, b.getDouble("temp"), 0.001);
        assertEquals(62, b.getInt("level"));
        assertEquals(4.1, b.getDouble("volt"), 0.001);
        assertTrue(b.getBoolean("charging"));
        assertTrue(b.getBoolean("wireless"));
        assertFalse("zonder adb-toestemming geen uitgebreide meting", s.getBoolean("precise"));
        assertTrue(s.has("thermalStatus"));
        sensors.close();
    }

    @Test
    public void zonderBatterijGeenCrash() throws Exception {
        assertNull(Sensors.batteryTemp(context));
        assertFalse(new Sensors(context).sample().getJSONObject("battery").has("temp"));
        assertTrue(Sensors.device(context).has("model"));
    }

    @Test
    public void verloopBewaartEnNegeertRommel() throws Exception {
        long now = System.currentTimeMillis() / 1000;
        try (FileWriter w = new FileWriter(new File(context.getFilesDir(), "verloop.csv"))) {
            w.write((now - 20 * 86_400) + ",30.0\n" + (now - 900) + ",-3.5\n17000");
            w.write("\n");
        }
        History.add(context, "battery", 28.6, 0);
        History.add(context, "battery", 99.0, 60); // te snel na de vorige
        History.add(context, "battery", null, 0);
        JSONArray all = new JSONArray(History.json(context, "battery"));
        assertEquals(2, all.length());
        assertEquals(-3.5, all.getJSONArray(0).getDouble(1), 0.001);
        assertEquals(28.6, all.getJSONArray(1).getDouble(1), 0.001);
    }

    /** Roept de app aan zoals src/source.js dat doet. */
    private static Object call(Object bridge, String name, Object... args) throws Exception {
        for (java.lang.reflect.Method m : bridge.getClass().getMethods()) {
            if (!m.getName().equals(name)) continue;
            m.setAccessible(true);
            return m.invoke(bridge, args);
        }
        throw new NoSuchMethodException(name);
    }

    @Test
    public void instellingenWordenBewaard() throws Exception {
        battery(430);
        MainActivity app = Robolectric.buildActivity(MainActivity.class).setup().get();
        WebView web = (WebView) ((android.view.ViewGroup) app.findViewById(android.R.id.content)).getChildAt(0);
        Object bridge = Shadows.shadowOf(web).getJavascriptInterface("GraadjeNative");
        JSONObject s = new JSONObject((String) call(bridge, "settings"));
        assertFalse("waarschuwen staat uit tot je het aanzet", s.getBoolean("alert"));
        assertFalse(s.getBoolean("live"));
        assertEquals(42, s.getInt("limit"));
        assertEquals(0, s.getJSONArray("widgets").length());

        call(bridge, "save", "{\"alert\":true}");
        call(bridge, "save", "{\"limit\":99}");
        call(bridge, "save", "rommel");
        s = new JSONObject((String) call(bridge, "settings"));
        assertTrue(s.getBoolean("alert"));
        assertEquals("nooit buiten de schuif", 55, s.getInt("limit"));

        call(bridge, "save", "{\"limit\":43}");
        call(bridge, "sample");
        assertNotNull("ook een waarschuwing als de app openstaat", Shadows.shadowOf(context.getSystemService(android.app.NotificationManager.class)).getNotification(Alerts.HOT));
    }

    private int rows(String id) throws Exception {
        return new JSONArray(History.json(context, id)).length();
    }

    @Test
    public void bewaartAlleenWatJeKiest() throws Exception {
        battery(300);
        MainActivity app = Robolectric.buildActivity(MainActivity.class).setup().get();
        WebView web = (WebView) ((android.view.ViewGroup) app.findViewById(android.R.id.content)).getChildAt(0);
        Object bridge = Shadows.shadowOf(web).getJavascriptInterface("GraadjeNative");
        JobScheduler jobs = context.getSystemService(JobScheduler.class);
        assertEquals("[\"battery\"]", new JSONObject((String) call(bridge, "settings")).getJSONArray("track").toString());

        call(bridge, "save", "{\"track\":[\"level\",\"soc\",\"onzin\"]}");
        assertEquals("[\"soc\",\"level\"]", new JSONObject((String) call(bridge, "settings")).getJSONArray("track").toString());
        Monitor.measure(context); // zoals met de app dicht
        assertEquals(0, rows("battery"));
        assertEquals(1, rows("soc"));
        assertEquals(62, new JSONArray((String) call(bridge, "history", "level")).getJSONArray(0).getDouble(1), 0.001);
        assertEquals("[]", call(bridge, "history", "../instellingen"));
        assertEquals(2, jobs.getAllPendingJobs().size());

        call(bridge, "save", "{\"track\":[]}");
        assertEquals("[]", new JSONObject((String) call(bridge, "settings")).getJSONArray("track").toString());
        assertEquals("niets te meten, dus ook geen taken", 0, jobs.getAllPendingJobs().size());
        assertEquals("oude metingen blijven", 1, rows("soc"));
        call(bridge, "save", "{\"alert\":true}");
        assertEquals("de waarschuwing meet altijd door", 2, jobs.getAllPendingJobs().size());
    }

    @Test
    public void hoogsteVanVandaag() throws Exception {
        assertTrue(Double.isNaN(History.peakToday(context)));
        long now = System.currentTimeMillis() / 1000;
        try (FileWriter w = new FileWriter(new File(context.getFilesDir(), "verloop.csv"))) {
            w.write((now - 86_400) + ",45.0\n" + (now - 2) + ",31.5\n" + (now - 1) + ",30.0\n");
        }
        assertEquals(31.5, History.peakToday(context), 0.001);
    }

    @Test
    public void meetElkeVijfMinuten() {
        JobScheduler jobs = context.getSystemService(JobScheduler.class);
        LogJob.schedule(context);
        LogJob.schedule(context); // app nog eens geopend: geen tweede reeks
        assertEquals(2, jobs.getAllPendingJobs().size());
        assertEquals("vangnet", 15 * 60_000, jobs.getPendingJob(LogJob.NET).getIntervalMillis());
        assertEquals(5 * 60_000, jobs.getPendingJob(LogJob.EVEN).getMinLatencyMillis());

        jobs.cancel(LogJob.EVEN); // deze is nu aan de beurt
        LogJob.next(context, LogJob.EVEN);
        assertEquals("elke meting plant de volgende", 5 * 60_000, jobs.getPendingJob(LogJob.ODD).getMinLatencyMillis());
        assertTrue("ook na een herstart", jobs.getPendingJob(LogJob.ODD).isPersisted());
        jobs.cancel(LogJob.ODD);
        LogJob.next(context, LogJob.ODD);
        assertNotNull(jobs.getPendingJob(LogJob.EVEN));

        jobs.cancel(LogJob.EVEN); // reeks gestopt: het vangnet begint een nieuwe
        LogJob.schedule(context);
        assertNotNull(jobs.getPendingJob(LogJob.EVEN));
    }

    @Test
    public void elkeMinuutZonderVasteMelding() throws Exception {
        battery(300);
        MainActivity app = Robolectric.buildActivity(MainActivity.class).setup().get();
        WebView web = (WebView) ((android.view.ViewGroup) app.findViewById(android.R.id.content)).getChildAt(0);
        Object bridge = Shadows.shadowOf(web).getJavascriptInterface("GraadjeNative");
        JobScheduler jobs = context.getSystemService(JobScheduler.class);
        assertEquals(5 * 60_000, jobs.getPendingJob(LogJob.EVEN).getMinLatencyMillis());
        call(bridge, "save", "{\"live\":true}");
        assertEquals("nieuw tempo geldt meteen", 60_000, jobs.getPendingJob(LogJob.EVEN).getMinLatencyMillis());
        assertEquals(2, jobs.getAllPendingJobs().size());
        Monitor.measure(context);
        assertEquals("geen melding zonder hitte", 0, context.getSystemService(android.app.NotificationManager.class).getActiveNotifications().length);
        assertNull("geen dienst die blijft draaien", Shadows.shadowOf(RuntimeEnvironment.getApplication()).getNextStartedService());
        call(bridge, "save", "{\"live\":false}");
        assertEquals(5 * 60_000, jobs.getPendingJob(LogJob.EVEN).getMinLatencyMillis());
    }

    @Test
    public void achtergrondKleurtDeBalkenVanAndroid() throws Exception {
        battery(300);
        int black = WindowInsetsController.APPEARANCE_LIGHT_STATUS_BARS | WindowInsetsController.APPEARANCE_LIGHT_NAVIGATION_BARS;
        MainActivity app = Robolectric.buildActivity(MainActivity.class).setup().get();
        WebView web = (WebView) ((android.view.ViewGroup) app.findViewById(android.R.id.content)).getChildAt(0);
        Object bridge = Shadows.shadowOf(web).getJavascriptInterface("GraadjeNative");
        assertEquals("begint blauw", context.getColor(R.color.ground), Prefs.ground(context));
        assertEquals(black, app.getWindow().getInsetsController().getSystemBarsAppearance() & black);

        call(bridge, "ground", "#525964", true);
        call(bridge, "ground", "rommel", false);
        Shadows.shadowOf(Looper.getMainLooper()).idle();
        assertEquals(0xff525964, Prefs.ground(context));
        assertEquals("witte klok op een donkere achtergrond", 0, app.getWindow().getInsetsController().getSystemBarsAppearance() & black);

        MainActivity again = Robolectric.buildActivity(MainActivity.class).setup().get();
        assertEquals("ook meteen bij het opstarten", 0, again.getWindow().getInsetsController().getSystemBarsAppearance() & black);
    }

    @Test
    public void appStartEnPlantMetingen() {
        battery(300);
        ActivityController<MainActivity> c = Robolectric.buildActivity(MainActivity.class).setup();
        WebView web = (WebView) ((android.view.ViewGroup) c.get().findViewById(android.R.id.content)).getChildAt(0);
        assertEquals("file:///android_asset/index.html", Shadows.shadowOf(web).getLastLoadedUrl());
        assertNotNull(Shadows.shadowOf(web).getJavascriptInterface("GraadjeNative"));
        assertEquals(2, context.getSystemService(JobScheduler.class).getAllPendingJobs().size());
        c.pause().resume().pause().stop().destroy();
    }
}
