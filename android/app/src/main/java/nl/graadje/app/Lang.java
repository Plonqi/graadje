package nl.graadje.app;

import android.content.Context;

/** Nederlands of Engels, voor de app, de meldingen en de widgets. Zonder keuze geldt de taal van de telefoon. */
final class Lang {
    private Lang() { }

    static boolean english(Context c) {
        String chosen = Prefs.of(c).getString("lang", "");
        return !"nl".equals(chosen.isEmpty() ? c.getResources().getConfiguration().getLocales().get(0).getLanguage() : chosen);
    }

    static String code(Context c) {
        return english(c) ? "en" : "nl";
    }

    static void choose(Context c, String lang) {
        if (lang.equals("nl") || lang.equals("en")) Prefs.of(c).edit().putString("lang", lang).apply();
    }
}
