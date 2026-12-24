package nl.graadje.app;

import static org.junit.Assert.assertEquals;
import static org.junit.Assert.assertFalse;
import static org.junit.Assert.assertNotNull;
import static org.junit.Assert.assertNull;
import static org.junit.Assert.assertTrue;

import android.app.Notification;
import android.app.NotificationManager;
import android.content.Context;
import android.content.Intent;
import android.os.BatteryManager;

import org.json.JSONObject;
import org.junit.Before;
import org.junit.Test;
import org.junit.runner.RunWith;
import org.robolectric.Robolectric;
import org.robolectric.RobolectricTestRunner;
import org.robolectric.RuntimeEnvironment;
import org.robolectric.Shadows;
import org.robolectric.android.controller.ServiceController;
import org.robolectric.shadows.ShadowLooper;

@RunWith(RobolectricTestRunner.class)
public class WaarschuwingTest {
    private Context context;
    private NotificationManager notes;

    @Before
    public void setUp() {
        context = RuntimeEnvironment.getApplication();
        notes = context.getSystemService(NotificationManager.class);
        Prefs.of(context).edit().putBoolean("alert", true).putInt("limit", 41).commit();
    }

    private void at(double temp) throws Exception {
        Alerts.check(context, new JSONObject().put("battery", new JSONObject().put("temp", temp).put("charging", true)));
    }

    private String title() {
        Notification n = Shadows.shadowOf(notes).getNotification(Alerts.HOT);
        return n == null ? null : n.extras.getString(Notification.EXTRA_TITLE);
    }

    @Test
    public void waarschuwtVanafDeGekozenGraden() throws Exception {
        at(40.9);
        assertNull(title());
        at(41);
        assertEquals("Je batterij is 41,0°", title());
        assertEquals("Haal de lader eruit tot hij is afgekoeld.", Shadows.shadowOf(notes).getNotification(Alerts.HOT).extras.getString(Notification.EXTRA_TEXT));
        assertEquals(NotificationManager.IMPORTANCE_HIGH, notes.getNotificationChannel(Alerts.HEAT).getImportance());
    }

    @Test
    public void meldtEenKeerEnPasWeerNaAfkoelen() throws Exception {
        at(43);
        at(44.5);
        assertEquals("de melding loopt stil mee", "Je batterij is 44,5°", title());
        assertTrue((Shadows.shadowOf(notes).getNotification(Alerts.HOT).flags & Notification.FLAG_ONLY_ALERT_ONCE) != 0);
        notes.cancel(Alerts.HOT); // weggeveegd
        at(40.2);
        at(42);
        assertNull("rond de grens geen nieuwe melding", title());
        at(39);
        assertNull("weggeveegd blijft weg", title());
        at(41.3);
        assertEquals("Je batterij is 41,3°", title());
        at(38.7);
        assertEquals("Je batterij is weer afgekoeld", title());
        assertEquals("Nu 38,7°. Het heetst was 41,3°.", Shadows.shadowOf(notes).getNotification(Alerts.HOT).extras.getString(Notification.EXTRA_TEXT));
    }

    @Test
    public void uitIsUitEnGeblokkeerdTeltNiet() throws Exception {
        Prefs.of(context).edit().putBoolean("alert", false).commit();
        at(50);
        assertNull(title());
        Prefs.of(context).edit().putBoolean("alert", true).commit();
        Shadows.shadowOf(notes).setNotificationsEnabled(false);
        assertFalse(Alerts.allowed(context));
        at(50);
        assertFalse(Prefs.of(context).getBoolean("hot", false));
        Shadows.shadowOf(notes).setNotificationsEnabled(true);
        at(50);
        assertEquals("alsnog gemeld zodra het mag", "Je batterij is 50,0°", title());
    }

    @Test
    public void grensVerzettenGeeftGeenReeksMeldingen() throws Exception {
        context.sendStickyBroadcast(new Intent(Intent.ACTION_BATTERY_CHANGED).putExtra(BatteryManager.EXTRA_TEMPERATURE, 430));
        at(43);
        Prefs.of(context).edit().putInt("limit", 40).commit();
        Alerts.changed(context);
        assertTrue("nog steeds boven de grens: geen nieuwe", Prefs.of(context).getBoolean("hot", false));
        Prefs.of(context).edit().putInt("limit", 44).commit();
        Alerts.changed(context);
        assertNull(title());
        at(44);
        assertNotNull("ook vlak boven de vorige stand", title());
    }

    @Test
    public void proefmelding() throws Exception {
        Alerts.test(context, new JSONObject().put("battery", new JSONObject().put("temp", 31.4)));
        assertEquals("Proefmelding: je batterij is 31,4°", Shadows.shadowOf(notes).getNotification(Alerts.TEST).extras.getString(Notification.EXTRA_TITLE));
    }

    @Test
    public void directMetenStartEnStopt() {
        LiveService.sync(context);
        ShadowLooper.idleMainLooper();
        assertNull("staat standaard uit", Shadows.shadowOf(RuntimeEnvironment.getApplication()).getNextStartedService());
        Prefs.of(context).edit().putBoolean("live", true).commit();
        LiveService.sync(context);
        ShadowLooper.idleMainLooper();
        assertEquals(LiveService.class.getName(), Shadows.shadowOf(RuntimeEnvironment.getApplication()).getNextStartedService().getComponent().getClassName());

        ServiceController<LiveService> s = Robolectric.buildService(LiveService.class).create().startCommand(0, 1);
        assertNotNull(Shadows.shadowOf(s.get()).getLastForegroundNotification());
        assertFalse(Shadows.shadowOf(s.get()).isStoppedBySelf());
        Prefs.of(context).edit().putBoolean("live", false).commit();
        LiveService.sync(context);
        ShadowLooper.idleMainLooper();
        assertTrue(Shadows.shadowOf(s.get()).isStoppedBySelf());
        s.destroy();
    }
}
