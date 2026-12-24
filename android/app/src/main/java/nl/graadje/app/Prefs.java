package nl.graadje.app;

import android.content.Context;
import android.content.SharedPreferences;

import java.util.ArrayList;
import java.util.Arrays;
import java.util.List;

/** De keuzes uit het instellingenmenu. */
final class Prefs {
    /** Grenzen van de schuif, in graden. */
    static final int MIN = 30, MAX = 55;

    private Prefs() { }

    static SharedPreferences of(Context c) {
        return c.getSharedPreferences("instellingen", Context.MODE_PRIVATE);
    }

    static boolean alert(Context c) {
        return of(c).getBoolean("alert", false);
    }

    static int limit(Context c) {
        return of(c).getInt("limit", 42);
    }

    /** Elke minuut meten in plaats van elke 5 minuten. */
    static boolean live(Context c) {
        return of(c).getBoolean("live", false);
    }

    /** Wat houdt de app bij voor Verloop? Mag ook niets zijn. */
    static List<String> track(Context c) {
        List<String> given = Arrays.asList(of(c).getString("track", "battery").split(",")), on = new ArrayList<>(Info.TRACKS);
        on.retainAll(given);
        return on;
    }

    /** De effen kleur van de gekozen achtergrond, te zien tot de app getekend is. */
    static int ground(Context c) {
        return of(c).getInt("ground", c.getColor(R.color.ground));
    }

    /** Is die achtergrond zo donker dat de klok van Android wit moet zijn? */
    static boolean dark(Context c) {
        return of(c).getBoolean("ground.dark", false);
    }

    /** Wat staat er op deze widget? Altijd 1 (klein) of 2 (breed) geldige keuzes. */
    static String[] items(Context c, int widget, boolean wide) {
        return clean(of(c).getString("widget." + widget, ""), wide);
    }

    static String[] clean(String text, boolean wide) {
        String[] normal = wide ? new String[]{"battery", "soc"} : new String[]{"battery"};
        List<String> given = new ArrayList<>();
        for (String s : (text == null ? "" : text).split(",")) if (Info.ALL.contains(s)) given.add(s);
        for (int i = 0; i < normal.length && i < given.size(); i++) normal[i] = given.get(i);
        return normal;
    }

    static void setItems(Context c, int widget, String text, boolean wide) {
        of(c).edit().putString("widget." + widget, String.join(",", clean(text, wide))).apply();
    }
}
