package nl.graadje.app;

import android.Manifest;
import android.annotation.SuppressLint;
import android.app.Activity;
import android.content.ActivityNotFoundException;
import android.content.ClipData;
import android.content.ClipboardManager;
import android.content.Context;
import android.content.Intent;
import android.content.SharedPreferences;
import android.content.pm.PackageManager;
import android.graphics.Color;
import android.media.AudioManager;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.os.SystemClock;
import android.provider.Settings;
import android.view.View;
import android.view.WindowInsets;
import android.view.WindowInsetsController;
import android.webkit.JavascriptInterface;
import android.webkit.RenderProcessGoneDetail;
import android.webkit.WebResourceRequest;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;

import org.json.JSONArray;
import org.json.JSONException;
import org.json.JSONObject;

import java.util.Locale;

/** Toont de app uit assets/ en geeft die toegang tot de sensoren. */
public final class MainActivity extends Activity {
    private WebView web;
    private Sensors sensors;
    private int top, bottom;
    private long widgetsAt;

    @Override
    @SuppressLint("SetJavaScriptEnabled") // alleen eigen bestanden, zie setBlockNetworkLoads
    protected void onCreate(Bundle saved) {
        super.onCreate(saved);
        sensors = new Sensors(this);
        LogJob.schedule(this);

        web = new WebView(this);
        web.setBackgroundColor(Prefs.ground(this));
        web.setOverScrollMode(View.OVER_SCROLL_NEVER);
        setVolumeControlStream(AudioManager.STREAM_MUSIC); // de volumeknoppen regelen de geluiden van de app
        WebSettings s = web.getSettings();
        s.setJavaScriptEnabled(true);
        s.setBlockNetworkLoads(true); // de pagina zelf mag nooit het internet op
        s.setMediaPlaybackRequiresUserGesture(false); // de eerste tik mag meteen klinken
        s.setDomStorageEnabled(true);
        s.setTextZoom(100);
        web.addJavascriptInterface(new Bridge(), "GraadjeNative");
        web.setWebViewClient(new Client());
        setContentView(web);

        Install.watch = () -> runOnUiThread(() -> {
            if (!isDestroyed()) refreshSettings();
        });
        edgeToEdge();
        colorBars();
        web.loadUrl("file:///android_asset/index.html");
    }

    /** De kleur van de app loopt door achter de statusbalk. */
    @SuppressWarnings("deprecation")
    private void edgeToEdge() {
        if (Build.VERSION.SDK_INT >= 30) {
            getWindow().setDecorFitsSystemWindows(false);
        } else {
            View v = getWindow().getDecorView();
            v.setSystemUiVisibility(v.getSystemUiVisibility() | View.SYSTEM_UI_FLAG_LAYOUT_STABLE
                    | View.SYSTEM_UI_FLAG_LAYOUT_FULLSCREEN | View.SYSTEM_UI_FLAG_LAYOUT_HIDE_NAVIGATION);
        }
        if (Build.VERSION.SDK_INT >= 29) getWindow().setNavigationBarContrastEnforced(false);
        web.setOnApplyWindowInsetsListener((v, in) -> {
            if (Build.VERSION.SDK_INT >= 30) {
                android.graphics.Insets bars = in.getInsets(WindowInsets.Type.systemBars() | WindowInsets.Type.displayCutout());
                android.graphics.Insets keys = in.getInsets(WindowInsets.Type.ime());
                top = bars.top;
                bottom = Math.max(bars.bottom, keys.bottom);
            } else {
                top = in.getSystemWindowInsetTop();
                bottom = in.getSystemWindowInsetBottom();
            }
            sendInsets();
            return in;
        });
    }

    /** Witte of zwarte klok en knoppen in de balken van Android, passend bij de gekozen achtergrond. */
    @SuppressWarnings("deprecation")
    private void colorBars() {
        boolean dark = Prefs.dark(this);
        if (Build.VERSION.SDK_INT >= 30) {
            int black = WindowInsetsController.APPEARANCE_LIGHT_STATUS_BARS | WindowInsetsController.APPEARANCE_LIGHT_NAVIGATION_BARS;
            WindowInsetsController bars = getWindow().getInsetsController();
            if (bars != null) bars.setSystemBarsAppearance(dark ? 0 : black, black);
        } else {
            int black = View.SYSTEM_UI_FLAG_LIGHT_STATUS_BAR | View.SYSTEM_UI_FLAG_LIGHT_NAVIGATION_BAR;
            View v = getWindow().getDecorView();
            v.setSystemUiVisibility(dark ? v.getSystemUiVisibility() & ~black : v.getSystemUiVisibility() | black);
        }
    }

    private void sendInsets() {
        float d = getResources().getDisplayMetrics().density;
        web.evaluateJavascript(String.format(Locale.ROOT,
                "(s=>{s.setProperty('--top','%.1fpx');s.setProperty('--bottom','%.1fpx')})(document.documentElement.style)", top / d, bottom / d), null);
    }

    @Override
    protected void onResume() {
        super.onResume();
        web.onResume();
        if (Updates.due(this)) lookForUpdate();
        // Terug van het scherm waar je installeren toestaat: meteen verder
        if ("toestemming".equals(Install.state())) {
            if (getPackageManager().canRequestPackageInstalls()) Install.start(this);
            else Install.set("");
        }
    }

    @Override
    protected void onPause() {
        web.onPause(); // stopt ook het meten op het scherm
        super.onPause();
    }

    @Override
    protected void onDestroy() {
        sensors.close();
        web.destroy();
        super.onDestroy();
    }

    @Override
    @SuppressWarnings("deprecation")
    public void onBackPressed() {
        web.evaluateJavascript("!!(window.graadjeBack && graadjeBack())", closed -> {
            if (!"true".equals(closed)) finish();
        });
    }

    /* ---------- Toestemming voor meldingen ---------- */

    private void askNotifications() {
        if (Build.VERSION.SDK_INT >= 33 && checkSelfPermission(Manifest.permission.POST_NOTIFICATIONS) != PackageManager.PERMISSION_GRANTED) {
            requestPermissions(new String[]{Manifest.permission.POST_NOTIFICATIONS}, 1);
        } else if (!Alerts.allowed(this)) {
            openNotificationSettings();
        }
    }

    private void openNotificationSettings() {
        startActivity(new Intent(Settings.ACTION_APP_NOTIFICATION_SETTINGS).putExtra(Settings.EXTRA_APP_PACKAGE, getPackageName()));
    }

    @Override
    public void onRequestPermissionsResult(int code, String[] permissions, int[] results) {
        // Leeg = afgebroken. Vraagt Android het niet meer, dan kan het alleen nog via de instellingen van Android
        boolean refused = results.length > 0 && results[0] != PackageManager.PERMISSION_GRANTED;
        if (refused && Build.VERSION.SDK_INT >= 33 && !shouldShowRequestPermissionRationale(Manifest.permission.POST_NOTIFICATIONS)) openNotificationSettings();
        refreshSettings();
    }

    /** Eerst moet Android weten dat Graadje zijn eigen update mag installeren. */
    private void install() {
        if (getPackageManager().canRequestPackageInstalls()) {
            Install.start(this);
            return;
        }
        try {
            startActivity(new Intent(Settings.ACTION_MANAGE_UNKNOWN_APP_SOURCES, Uri.parse("package:" + getPackageName())));
            Install.set("toestemming");
        } catch (ActivityNotFoundException e) {
            Install.set("fout");
        }
    }

    private void lookForUpdate() {
        Updates.checkSoon(this, () -> runOnUiThread(() -> {
            if (!isDestroyed()) refreshSettings();
        }));
    }

    private void refreshSettings() {
        web.evaluateJavascript("window.graadjeSettings && graadjeSettings()", null);
    }

    private final class Client extends WebViewClient {
        @Override
        public boolean shouldOverrideUrlLoading(WebView view, WebResourceRequest request) {
            return true; // de app bestaat uit één pagina
        }

        @Override
        public void onPageFinished(WebView view, String url) {
            sendInsets();
        }

        @Override
        public boolean onRenderProcessGone(WebView view, RenderProcessGoneDetail detail) {
            recreate();
            return true;
        }
    }

    /** Aangeroepen vanuit src/source.js, op een achtergrondthread. */
    private final class Bridge {
        @JavascriptInterface
        public String language() {
            return Lang.code(MainActivity.this);
        }

        /** De app begint zelf opnieuw; hier volgen de widgets en de naam van de melding in de instellingen van Android. */
        @JavascriptInterface
        public void setLanguage(String lang) {
            Lang.choose(MainActivity.this, lang);
            Alerts.manager(MainActivity.this);
            Monitor.measureSoon(getApplicationContext(), null);
        }

        @JavascriptInterface
        public String device() {
            try {
                return Sensors.device(MainActivity.this).toString();
            } catch (JSONException e) {
                return "{}";
            }
        }

        @JavascriptInterface
        public String sample() {
            Context c = getApplicationContext();
            try {
                JSONObject sample = sensors.sample();
                Monitor.keep(c, sample);
                Alerts.check(c, sample);
                long now = SystemClock.elapsedRealtime();
                if (now - widgetsAt > 15_000) {
                    widgetsAt = now;
                    Widgets.show(c, sample);
                }
                return sample.toString();
            } catch (JSONException e) {
                return "null";
            }
        }

        @JavascriptInterface
        public String history(String id) {
            return Info.TRACKS.contains(id) ? History.json(MainActivity.this, id) : "[]";
        }

        @JavascriptInterface
        public String settings() {
            Context c = MainActivity.this;
            try {
                return new JSONObject().put("alert", Prefs.alert(c)).put("limit", Prefs.limit(c)).put("min", Prefs.MIN).put("max", Prefs.MAX)
                        .put("live", Prefs.live(c)).put("track", new JSONArray(Prefs.track(c))).put("allowed", Alerts.allowed(c)).put("canPin", Widgets.canPin(c)).put("widgets", Widgets.list(c)).put("update", Updates.json(c)).toString();
            } catch (JSONException e) {
                return "{}";
            }
        }

        @JavascriptInterface
        public void save(String patch) {
            Context c = MainActivity.this;
            try {
                JSONObject p = new JSONObject(patch);
                SharedPreferences.Editor to = Prefs.of(c).edit();
                if (p.has("alert")) to.putBoolean("alert", p.getBoolean("alert"));
                if (p.has("limit")) to.putInt("limit", Math.min(Prefs.MAX, Math.max(Prefs.MIN, p.getInt("limit"))));
                if (p.has("autoUpdate")) to.putBoolean("update.auto", p.getBoolean("autoUpdate"));
                if (p.has("live")) to.putBoolean("live", p.getBoolean("live"));
                if (p.has("track")) to.putString("track", p.getJSONArray("track").join(",").replace("\"", ""));
                to.apply();
                if (p.has("alert") || p.has("limit")) Alerts.changed(c);
                Monitor.sync(c);
            } catch (JSONException e) {
                // Onleesbaar: alles blijft zoals het was
            }
        }

        @JavascriptInterface
        public void ground(String color, boolean dark) {
            int c;
            try {
                c = Color.parseColor(color);
            } catch (IllegalArgumentException e) {
                return; // onleesbaar: alles blijft zoals het was
            }
            Prefs.of(MainActivity.this).edit().putInt("ground", c).putBoolean("ground.dark", dark).apply();
            runOnUiThread(MainActivity.this::colorBars);
        }

        /** Op stil of trillen maakt de app geen geluid. */
        @JavascriptInterface
        public boolean silent() {
            return getSystemService(AudioManager.class).getRingerMode() != AudioManager.RINGER_MODE_NORMAL;
        }

        @JavascriptInterface
        public void checkUpdate() {
            lookForUpdate();
        }

        @JavascriptInterface
        public void installUpdate() {
            runOnUiThread(MainActivity.this::install);
        }

        /** Lukt het in de app niet, dan kan het nog via de browser. */
        @JavascriptInterface
        public void openUpdate() {
            try {
                startActivity(new Intent(Intent.ACTION_VIEW, Uri.parse(Updates.APK)));
            } catch (ActivityNotFoundException e) {
                copy(Updates.APK); // geen browser: dan staat het adres op het klembord
            }
        }

        @JavascriptInterface
        public void askNotifications() {
            runOnUiThread(MainActivity.this::askNotifications);
        }

        @JavascriptInterface
        public void testAlert() {
            try {
                Alerts.test(MainActivity.this, sensors.sample());
            } catch (JSONException e) {
                // Geen meting, geen proefmelding
            }
        }

        @JavascriptInterface
        public void pin(boolean wide, String items) {
            try {
                Widgets.pin(MainActivity.this, wide, items, sensors.sample());
            } catch (JSONException e) {
                // Geen meting; opnieuw drukken kan
            }
        }

        @JavascriptInterface
        public void setWidget(int id, String items) {
            Prefs.setItems(MainActivity.this, id, items, Widgets.isWide(MainActivity.this, id));
            Monitor.measureSoon(getApplicationContext(), null);
        }

        @JavascriptInterface
        public void copy(String text) {
            runOnUiThread(() -> getSystemService(ClipboardManager.class).setPrimaryClip(ClipData.newPlainText("Graadje", text)));
        }
    }
}
