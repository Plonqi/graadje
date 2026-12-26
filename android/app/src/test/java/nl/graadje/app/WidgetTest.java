package nl.graadje.app;

import static org.junit.Assert.assertArrayEquals;
import static org.junit.Assert.assertEquals;
import static org.junit.Assert.assertFalse;
import static org.junit.Assert.assertTrue;

import android.app.Activity;
import android.appwidget.AppWidgetManager;
import android.appwidget.AppWidgetProviderInfo;
import android.content.ComponentName;
import android.content.Context;
import android.content.Intent;
import android.graphics.Bitmap;
import android.graphics.Canvas;
import android.graphics.LinearGradient;
import android.graphics.Paint;
import android.graphics.Shader;
import android.view.View;
import android.widget.FrameLayout;
import android.widget.TextView;

import org.json.JSONObject;
import org.junit.Before;
import org.junit.Test;
import org.junit.runner.RunWith;
import org.robolectric.Robolectric;
import org.robolectric.RobolectricTestRunner;
import org.robolectric.RuntimeEnvironment;
import org.robolectric.Shadows;
import org.robolectric.android.controller.ActivityController;
import org.robolectric.annotation.Config;
import org.robolectric.annotation.GraphicsMode;

import java.io.File;
import java.io.FileOutputStream;

@RunWith(RobolectricTestRunner.class)
@GraphicsMode(GraphicsMode.Mode.NATIVE)
@Config(qualifiers = "nl-rNL-w411dp-h891dp-xxhdpi")
public class WidgetTest {
    private Context context;
    private JSONObject sample;

    @Before
    public void setUp() throws Exception {
        context = RuntimeEnvironment.getApplication();
        sample = new JSONObject().put("battery", new JSONObject().put("temp", 39.4).put("level", 100).put("charging", true).put("current", 5200).put("volt", 4.35)).put("load", 0.94).put("brightness", 0.9);
    }

    private int px(float dp) {
        return Math.round(dp * context.getResources().getDisplayMetrics().density);
    }

    private View draw(boolean wide, int w, int h, String... items) {
        View v = Widgets.views(context, wide, items, Heat.read(sample), sample, 41.2, w, h).apply(context, new FrameLayout(context));
        v.measure(View.MeasureSpec.makeMeasureSpec(px(w), View.MeasureSpec.EXACTLY), View.MeasureSpec.makeMeasureSpec(px(h), View.MeasureSpec.EXACTLY));
        v.layout(0, 0, px(w), px(h));
        return v;
    }

    /** Elke keuze moet helemaal te lezen zijn, ook op het krapste startscherm. */
    @Test
    public void allesPastOpBeideFormaten() {
        for (String id : Info.ALL) {
            for (int[] size : new int[][]{{57, 50}, {57, 66}, {74, 92}, {88, 110}}) fits(draw(false, size[0], size[1], id), id + " klein " + size[0], R.id.value1, R.id.label1);
            for (int[] size : new int[][]{{118, 50}, {130, 66}, {168, 92}}) fits(draw(true, size[0], size[1], id, "soc"), id + " breed " + size[0], R.id.value1, R.id.label1, R.id.value2, R.id.label2);
        }
    }

    @Test
    public void ookInHetEngelsPastAlles() {
        Lang.choose(context, "en");
        allesPastOpBeideFormaten();
        assertEquals("Graadje, High 41.2°, Charging 23 W", draw(true, 130, 66, "peak", "watt").findViewById(android.R.id.background).getContentDescription().toString());
    }

    private void fits(View v, String at, int... ids) {
        View pill = v.findViewById(android.R.id.background);
        assertTrue(at + ": past in de hoogte", pill.getTop() >= 0 && pill.getBottom() <= v.getHeight());
        for (int id : ids) {
            TextView t = v.findViewById(id);
            assertTrue(at + ": '" + t.getText() + "' past", t.getPaint().measureText(t.getText().toString()) <= t.getWidth() + 1);
            assertTrue(at + ": '" + t.getText() + "' is leesbaar", t.getTextSize() >= px(8));
            assertTrue(at + ": '" + t.getText() + "' heeft genoeg hoogte", t.getPaint().getFontMetrics().descent - t.getPaint().getFontMetrics().ascent <= t.getHeight() + px(1));
        }
    }

    @Test
    public void toontDeKeuzeEnLeestVoor() {
        View v = draw(true, 130, 66, "peak", "watt");
        assertEquals("41,2°", ((TextView) v.findViewById(R.id.value1)).getText().toString());
        assertEquals("23 W", ((TextView) v.findViewById(R.id.value2)).getText().toString());
        assertEquals(View.GONE, v.findViewById(R.id.dot2).getVisibility());
        assertEquals("Graadje, Hoogste 41,2°, Laden 23 W", v.findViewById(android.R.id.background).getContentDescription().toString());
    }

    @Test
    public void keuzesWordenBewaardEnGecontroleerd() {
        assertArrayEquals(new String[]{"battery"}, Prefs.items(context, 7, false));
        assertArrayEquals(new String[]{"battery", "soc"}, Prefs.items(context, 7, true));
        Prefs.setItems(context, 7, "level,onzin,peak", true);
        assertArrayEquals(new String[]{"level", "peak"}, Prefs.items(context, 7, true));
        new Widgets.Wide().onDeleted(context, new int[]{7});
        assertArrayEquals(new String[]{"battery", "soc"}, Prefs.items(context, 7, true));
    }

    @Test
    public void plaatsenVraagtWatErOpMoet() throws Exception {
        int small = 11, wide = 12;
        place(small, Widgets.Small.class);
        place(wide, Widgets.Wide.class);
        assertTrue(Widgets.any(context));
        assertEquals("[{\"id\":" + small + ",\"wide\":false,\"items\":[\"battery\"]},{\"id\":" + wide + ",\"wide\":true,\"items\":[\"battery\",\"soc\"]}]", Widgets.list(context).toString());

        ActivityController<WidgetActivity> c = Robolectric.buildActivity(WidgetActivity.class, new Intent().putExtra(AppWidgetManager.EXTRA_APPWIDGET_ID, wide)).setup();
        assertEquals("zonder keuze niet plaatsen", Activity.RESULT_CANCELED, Shadows.shadowOf(c.get()).getResultCode());
        WidgetActivity.Bridge b = c.get().new Bridge();
        assertTrue(new JSONObject(b.read()).getBoolean("wide"));
        b.done("hottest,level");
        assertEquals(Activity.RESULT_OK, Shadows.shadowOf(c.get()).getResultCode());
        assertTrue(c.get().isFinishing());
        assertArrayEquals(new String[]{"hottest", "level"}, Prefs.items(context, wide, true));

        Activity other = Robolectric.buildActivity(WidgetActivity.class, new Intent().putExtra(AppWidgetManager.EXTRA_APPWIDGET_ID, 999)).create().get();
        assertTrue("een vreemd nummer wordt geweigerd", other.isFinishing());
        assertFalse(Prefs.of(context).contains("widget.999"));
    }

    @Test
    public void hoogsteVanVandaagMeetDeBatterijOokAlsJeDieNietBijhoudt() throws Exception {
        JSONObject warm = new JSONObject().put("battery", new JSONObject().put("temp", 37.5).put("level", 50));
        Prefs.of(context).edit().putString("track", "").commit();
        assertFalse("niets gekozen en geen widget: niets te meten", Monitor.needed(context));
        place(8, Widgets.Small.class);
        assertTrue(Monitor.needed(context));
        Prefs.setItems(context, 8, "level", false);
        Monitor.keep(context, warm);
        assertTrue(Double.isNaN(History.peakToday(context)));
        Prefs.setItems(context, 8, "peak", false);
        Monitor.keep(context, warm);
        assertEquals(37.5, History.peakToday(context), 0.001);
    }

    private void place(int id, Class<?> type) {
        AppWidgetManager m = AppWidgetManager.getInstance(context);
        AppWidgetProviderInfo info = new AppWidgetProviderInfo();
        info.provider = new ComponentName(context, type);
        Shadows.shadowOf(m).addBoundWidget(id, info);
        Shadows.shadowOf(m).setAllowedToBindAppWidgets(true);
        Shadows.shadowOf(m).addInstalledProvider(info);
        m.bindAppWidgetIdIfAllowed(id, info.provider);
    }

    /** Zoals een telefoon het logo toont: heel, in één kleur, en als melding. */
    @Test
    public void logo() throws Exception {
        android.graphics.drawable.AdaptiveIconDrawable icon = (android.graphics.drawable.AdaptiveIconDrawable) context.getDrawable(R.mipmap.ic_launcher);
        Bitmap all = Bitmap.createBitmap(1300, 460, Bitmap.Config.ARGB_8888);
        Canvas g = new Canvas(all);
        g.drawColor(0xffeceef2);
        int[] sizes = {400, 192, 144, 96, 72};
        for (int i = 0, x = 20; i < sizes.length; x += sizes[i++] + 20) {
            icon.setBounds(x, 20, x + sizes[i], 20 + sizes[i]);
            icon.draw(g);
        }
        assertEquals("midden van de telefoon is wit of warm", 255, all.getPixel(20 + 180, 20 + 290) >>> 24);
        assertTrue("de mat is blauw", (all.getPixel(20 + 60, 20 + 200) & 0xff) > 190);
        for (int i = 0; i < 2; i++) {
            android.graphics.drawable.Drawable d = context.getDrawable(i == 0 ? R.drawable.ic_mono : R.drawable.ic_melding).mutate();
            d.setTint(0xff0b1220);
            int size = i == 0 ? 330 : 96;
            d.setBounds(480 + i * 330, i == 0 ? 170 : 240, 480 + i * 330 + size, (i == 0 ? 170 : 240) + size);
            d.draw(g);
            d.setBounds(960 + i * 60, 260, 960 + i * 60 + 48, 308);
            d.draw(g);
        }
        String dir = System.getenv("GRAADJE_BEELD");
        if (dir == null) return;
        try (FileOutputStream out = new FileOutputStream(new File(dir, "logo.png"))) {
            all.compress(Bitmap.CompressFormat.PNG, 100, out);
        }
    }

    /** Alleen om zelf te bekijken: GRAADJE_BEELD=/een/map gradle testDebugUnitTest */
    @Test
    public void tekenVoorbeeld() throws Exception {
        String dir = System.getenv("GRAADJE_BEELD");
        if (dir == null) return;
        Bitmap all = Bitmap.createBitmap(px(400), px(330), Bitmap.Config.ARGB_8888);
        Canvas g = new Canvas(all);
        Paint p = new Paint();
        p.setShader(new LinearGradient(0, 0, px(400), px(330), new int[]{0xfff2a65a, 0xff7a5cff, 0xff0f2a63}, null, Shader.TileMode.CLAMP));
        g.drawRect(0, 0, px(400), px(330), p);
        String[][] row = {{"battery"}, {"soc"}, {"speaker"}, {"level"}, {"hottest", "peak"}, {"battery", "watt"}, {"speaker", "port"}, {"level", "camera"}, {"battery"}, {"memory"}, {"speaker"}, {"battery", "speaker"}};
        int[][] at = {{4, 6, 88, 104}, {98, 6, 88, 104}, {194, 6, 88, 104}, {294, 6, 88, 104}, {4, 100, 184, 92}, {196, 100, 184, 92}, {4, 180, 150, 80}, {160, 180, 150, 80}, {4, 260, 57, 57}, {66, 260, 57, 57}, {128, 260, 57, 57}, {190, 260, 118, 50}};
        for (int i = 0; i < row.length; i++) {
            View v = draw(row[i].length == 2, at[i][2], at[i][3], row[i]);
            g.save();
            g.translate(px(at[i][0]), px(at[i][1]));
            v.draw(g);
            g.restore();
        }
        try (FileOutputStream out = new FileOutputStream(new File(dir, "widgets.png"))) {
            all.compress(Bitmap.CompressFormat.PNG, 100, out);
        }
    }
}
