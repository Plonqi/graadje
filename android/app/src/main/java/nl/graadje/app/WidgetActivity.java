package nl.graadje.app;

import android.annotation.SuppressLint;
import android.app.Activity;
import android.appwidget.AppWidgetManager;
import android.content.Intent;
import android.graphics.Color;
import android.os.Build;
import android.os.Bundle;
import android.view.WindowInsets;
import android.webkit.JavascriptInterface;
import android.webkit.WebResourceRequest;
import android.webkit.WebView;
import android.webkit.WebViewClient;

import org.json.JSONArray;
import org.json.JSONException;
import org.json.JSONObject;

import java.util.Locale;

/** Kiezen wat er op een widget staat, bij het plaatsen of via lang indrukken. Het scherm zelf is assets/widget.html. */
public final class WidgetActivity extends Activity {
    private int id;
    private boolean wide;
    private WebView web;
    private Sensors sensors;

    @Override
    @SuppressLint("SetJavaScriptEnabled") // alleen eigen bestanden, zie setBlockNetworkLoads
    protected void onCreate(Bundle saved) {
        super.onCreate(saved);
        id = getIntent().getIntExtra(AppWidgetManager.EXTRA_APPWIDGET_ID, AppWidgetManager.INVALID_APPWIDGET_ID);
        // Zonder keuze gaat het plaatsen niet door
        setResult(RESULT_CANCELED, new Intent().putExtra(AppWidgetManager.EXTRA_APPWIDGET_ID, id));
        if (!ours()) {
            finish();
            return;
        }
        wide = Widgets.isWide(this, id);
        sensors = new Sensors(this);
        web = new WebView(this);
        web.setBackgroundColor(Color.TRANSPARENT);
        web.getSettings().setJavaScriptEnabled(true);
        web.getSettings().setBlockNetworkLoads(true);
        web.getSettings().setTextZoom(100);
        web.addJavascriptInterface(new Bridge(), "GraadjeWidget");
        web.setWebViewClient(new WebViewClient() {
            @Override
            public boolean shouldOverrideUrlLoading(WebView view, WebResourceRequest request) {
                return true;
            }
        });
        setContentView(web);
        if (Build.VERSION.SDK_INT >= 30) getWindow().setDecorFitsSystemWindows(false);
        web.setOnApplyWindowInsetsListener((v, in) -> {
            @SuppressWarnings("deprecation")
            int bottom = Build.VERSION.SDK_INT >= 30 ? in.getInsets(WindowInsets.Type.systemBars()).bottom : 0;
            web.evaluateJavascript(String.format(Locale.ROOT, "document.documentElement.style.setProperty('--bottom','%.1fpx')", bottom / getResources().getDisplayMetrics().density), null);
            return in;
        });
        web.loadUrl("file:///android_asset/widget.html");
    }

    /** Andere apps mogen dit scherm openen, maar alleen voor een widget van Graadje. */
    private boolean ours() {
        for (boolean w : new boolean[]{false, true}) for (int own : Widgets.ids(this, w)) if (own == id) return true;
        return false;
    }

    @Override
    protected void onDestroy() {
        if (sensors != null) sensors.close();
        if (web != null) web.destroy();
        super.onDestroy();
    }

    /** Aangeroepen vanuit src/widget-page.js, op een achtergrondthread. */
    final class Bridge {
        @JavascriptInterface
        public String language() {
            return Lang.code(WidgetActivity.this);
        }

        @JavascriptInterface
        public String read() {
            try {
                JSONObject out = new JSONObject().put("wide", wide).put("items", new JSONArray(Prefs.items(WidgetActivity.this, id, wide)));
                double peak = History.peakToday(WidgetActivity.this);
                if (!Double.isNaN(peak)) out.put("peak", peak);
                return out.toString();
            } catch (JSONException e) {
                return "null";
            }
        }

        @JavascriptInterface
        public String sample() {
            try {
                return sensors.sample().toString();
            } catch (JSONException e) {
                return "null";
            }
        }

        @JavascriptInterface
        public void done(String items) {
            Prefs.setItems(WidgetActivity.this, id, items, wide);
            Monitor.measureSoon(getApplicationContext(), null);
            runOnUiThread(() -> {
                setResult(RESULT_OK, new Intent().putExtra(AppWidgetManager.EXTRA_APPWIDGET_ID, id));
                finish();
            });
        }

        @JavascriptInterface
        public void close() {
            runOnUiThread(WidgetActivity.this::finish);
        }
    }
}
