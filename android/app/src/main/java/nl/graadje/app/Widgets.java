package nl.graadje.app;

import android.app.PendingIntent;
import android.appwidget.AppWidgetManager;
import android.appwidget.AppWidgetProvider;
import android.appwidget.AppWidgetProviderInfo;
import android.content.ComponentName;
import android.content.Context;
import android.content.Intent;
import android.graphics.Paint;
import android.graphics.Typeface;
import android.os.Build;
import android.os.Bundle;
import android.util.TypedValue;
import android.view.View;
import android.widget.RemoteViews;

import org.json.JSONArray;
import org.json.JSONException;
import org.json.JSONObject;

import java.util.Arrays;
import java.util.Map;

/** De twee widgets: klein (één vakje) en breed (twee vakjes naast elkaar). */
public abstract class Widgets extends AppWidgetProvider {
    public static final class Small extends Widgets { }

    public static final class Wide extends Widgets { }

    private static final String PINNED = "nl.graadje.app.PINNED";
    private static final int[] VALUE = {R.id.value1, R.id.value2}, LABEL = {R.id.label1, R.id.label2}, DOT = {R.id.dot1, R.id.dot2};

    private static Class<?> type(boolean wide) {
        return wide ? Wide.class : Small.class;
    }

    static int[] ids(Context c, boolean wide) {
        AppWidgetManager m = AppWidgetManager.getInstance(c);
        return m == null ? new int[0] : m.getAppWidgetIds(new ComponentName(c, type(wide))); // null: toestel zonder widgets
    }

    static boolean any(Context c) {
        return ids(c, false).length + ids(c, true).length > 0;
    }

    /** Staat 'Hoogste van vandaag' op een van de widgets? */
    static boolean showsPeak(Context c) {
        for (boolean wide : new boolean[]{false, true}) {
            for (int id : ids(c, wide)) if (Arrays.asList(Prefs.items(c, id, wide)).contains("peak")) return true;
        }
        return false;
    }

    static boolean isWide(Context c, int id) {
        AppWidgetProviderInfo info = AppWidgetManager.getInstance(c).getAppWidgetInfo(id);
        return info != null && info.provider.getClassName().equals(Wide.class.getName());
    }

    /** Zet de laatste meting op alle widgets. */
    static void show(Context c, JSONObject sample) {
        if (!any(c)) return;
        Map<String, Heat.Part> parts = Heat.read(sample);
        double peak = History.peakToday(c);
        AppWidgetManager m = AppWidgetManager.getInstance(c);
        for (boolean wide : new boolean[]{false, true}) {
            for (int id : ids(c, wide)) {
                Bundle size = m.getAppWidgetOptions(id);
                int width = size == null ? 0 : size.getInt(AppWidgetManager.OPTION_APPWIDGET_MIN_WIDTH), height = size == null ? 0 : size.getInt(AppWidgetManager.OPTION_APPWIDGET_MIN_HEIGHT);
                m.updateAppWidget(id, views(c, wide, Prefs.items(c, id, wide), parts, sample, peak, width, height));
            }
        }
    }

    /** width en height in dp, 0 als het startscherm dat niet doorgeeft. */
    static RemoteViews views(Context c, boolean wide, String[] items, Map<String, Heat.Part> parts, JSONObject sample, double peak, int width, int height) {
        RemoteViews v = new RemoteViews(c.getPackageName(), wide ? R.layout.widget_breed : R.layout.widget_klein);
        // Ruimte voor de tekst: de widget min de ronde zijkanten, bij breed verdeeld over twee helften
        float room = Math.max(width > 0 ? width : wide ? 130 : 60, wide ? 104 : 48) - 14;
        if (wide) room = room / 2 - 3;
        // De twee regels zijn samen 37 dp; op een laag vakje (liggend scherm) wordt de rand smaller
        float density = c.getResources().getDisplayMetrics().density, edge = Math.min(9, Math.max(1, ((height > 0 ? height : 60) - 39) / 2f));
        int side = Math.round(5 * density);
        v.setViewPadding(android.R.id.background, side, Math.round(Math.max(1, edge - 1) * density), side, Math.round(edge * density));
        StringBuilder spoken = new StringBuilder("Graadje");
        boolean en = Lang.english(c);
        for (int i = 0; i < items.length; i++) {
            Info info = Info.of(items[i], parts, sample, peak, en);
            v.setTextViewText(VALUE[i], info.value);
            v.setTextViewText(LABEL[i], info.label);
            v.setTextViewTextSize(VALUE[i], TypedValue.COMPLEX_UNIT_DIP, fit(info.value, room - (info.color == 0 ? 0 : 13), 18));
            v.setTextViewTextSize(LABEL[i], TypedValue.COMPLEX_UNIT_DIP, fit(info.label, room, 12));
            v.setViewVisibility(DOT[i], info.color == 0 ? View.GONE : View.VISIBLE);
            if (info.color != 0) v.setInt(DOT[i], "setColorFilter", info.color);
            spoken.append(", ").append(info.label).append(' ').append(info.value);
        }
        v.setContentDescription(android.R.id.background, spoken);
        v.setOnClickPendingIntent(R.id.cell, Alerts.openApp(c));
        return v;
    }

    /** De grootste letter die past, tot en met most. */
    private static float fit(String text, float room, float most) {
        Paint p = new Paint();
        p.setTypeface(Typeface.create("sans-serif-medium", Typeface.NORMAL));
        p.setTextSize(100);
        return Math.min(most, room / Math.max(1, p.measureText(text)) * 100);
    }

    /* ---------- Plaatsen en beheren vanuit de app ---------- */

    static JSONArray list(Context c) throws JSONException {
        JSONArray out = new JSONArray();
        for (boolean wide : new boolean[]{false, true}) {
            for (int id : ids(c, wide)) out.put(new JSONObject().put("id", id).put("wide", wide).put("items", new JSONArray(Prefs.items(c, id, wide))));
        }
        return out;
    }

    static boolean canPin(Context c) {
        AppWidgetManager m = AppWidgetManager.getInstance(c);
        return m != null && m.isRequestPinAppWidgetSupported();
    }

    /** Android vraagt of de widget erop mag; daarna komt het nummer binnen bij onReceive. */
    static void pin(Context c, boolean wide, String items, JSONObject sample) {
        Intent done = new Intent(c, type(wide)).setAction(PINNED).putExtra("items", items);
        int flags = PendingIntent.FLAG_UPDATE_CURRENT | (Build.VERSION.SDK_INT >= 31 ? PendingIntent.FLAG_MUTABLE : 0); // het startscherm vult het nummer in
        Bundle extras = new Bundle();
        extras.putParcelable(AppWidgetManager.EXTRA_APPWIDGET_PREVIEW, views(c, wide, Prefs.clean(items, wide), Heat.read(sample), sample, History.peakToday(c), 0, 0));
        AppWidgetManager.getInstance(c).requestPinAppWidget(new ComponentName(c, type(wide)), extras, PendingIntent.getBroadcast(c, wide ? 1 : 0, done, flags));
    }

    @Override
    public void onReceive(Context c, Intent intent) {
        if (!PINNED.equals(intent.getAction())) {
            super.onReceive(c, intent);
            return;
        }
        int id = intent.getIntExtra(AppWidgetManager.EXTRA_APPWIDGET_ID, AppWidgetManager.INVALID_APPWIDGET_ID);
        if (id == AppWidgetManager.INVALID_APPWIDGET_ID) return;
        Prefs.setItems(c, id, intent.getStringExtra("items"), this instanceof Wide);
        refresh(c);
    }

    private void refresh(Context c) {
        PendingResult result = goAsync();
        Monitor.measureSoon(c, result == null ? null : result::finish);
    }

    @Override
    public void onUpdate(Context c, AppWidgetManager m, int[] ids) {
        refresh(c);
    }

    @Override
    public void onAppWidgetOptionsChanged(Context c, AppWidgetManager m, int id, Bundle options) {
        refresh(c);
    }

    @Override
    public void onEnabled(Context c) {
        Monitor.sync(c);
    }

    @Override
    public void onDisabled(Context c) {
        Monitor.sync(c);
    }

    @Override
    public void onDeleted(Context c, int[] ids) {
        for (int id : ids) Prefs.of(c).edit().remove("widget." + id).apply();
    }
}
