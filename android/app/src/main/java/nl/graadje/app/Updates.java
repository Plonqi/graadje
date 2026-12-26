package nl.graadje.app;

import android.content.Context;
import android.content.SharedPreferences;
import android.content.pm.PackageManager;
import android.net.ConnectivityManager;
import android.net.NetworkCapabilities;
import android.os.Build;

import org.json.JSONArray;
import org.json.JSONException;
import org.json.JSONObject;

import java.io.ByteArrayOutputStream;
import java.io.IOException;
import java.io.InputStream;
import java.net.HttpURLConnection;
import java.net.URL;
import java.nio.charset.StandardCharsets;

/**
 * Kijkt in uitgave/versie.json op GitHub of er een nieuwere versie is. Alleen hiervoor gebruikt de app internet; er gaat niets
 * over jou, je telefoon of je metingen mee. Downloaden en installeren doet Install, pas als jij erop drukt.
 */
final class Updates {
    private static final String FOLDER = "https://raw.githubusercontent.com/Plonqi/graadje/main/uitgave/";
    /** Altijd de nieuwste versie. Het adres staat vast, zodat het bestand op GitHub je nooit ergens anders heen stuurt. */
    static final String APK = FOLDER + "Graadje.apk";
    /** Alleen de tests veranderen dit. */
    static String source = FOLDER + "versie.json";
    private static final long DAY = 24 * 3_600_000L;
    private static final int MOST = 512 * 1024;
    private static boolean busy;

    private Updates() { }

    static String current(Context c) {
        try {
            return c.getPackageManager().getPackageInfo(c.getPackageName(), 0).versionName;
        } catch (PackageManager.NameNotFoundException e) {
            return "0";
        }
    }

    /** Is a nieuwer dan b? 1.10 is nieuwer dan 1.9. */
    static boolean newer(String a, String b) {
        String[] x = a.split("\\."), y = b.split("\\.");
        for (int i = 0; i < Math.max(x.length, y.length); i++) {
            int left = i < x.length ? Integer.parseInt(x[i]) : 0, right = i < y.length ? Integer.parseInt(y[i]) : 0;
            if (left != right) return left > right;
        }
        return false;
    }

    /** Op wifi, en vandaag nog niet gekeken? */
    static boolean due(Context c) {
        SharedPreferences p = Prefs.of(c);
        long since = System.currentTimeMillis() - p.getLong("update.at", 0);
        if (!p.getBoolean("update.auto", true) || (since >= 0 && since < DAY)) return false;
        ConnectivityManager net = c.getSystemService(ConnectivityManager.class);
        NetworkCapabilities now = net == null ? null : net.getNetworkCapabilities(net.getActiveNetwork());
        return now != null && now.hasCapability(NetworkCapabilities.NET_CAPABILITY_INTERNET) && now.hasCapability(NetworkCapabilities.NET_CAPABILITY_NOT_METERED);
    }

    static void checkSoon(Context context, Runnable done) {
        Context c = context.getApplicationContext();
        synchronized (Updates.class) {
            if (busy) return;
            busy = true;
        }
        new Thread(() -> {
            try {
                check(c);
            } finally {
                synchronized (Updates.class) {
                    busy = false;
                }
                done.run();
            }
        }, "graadje-update").start();
    }

    /** Niet op de hoofdthread. Lukt het niet, dan blijft staan wat we al wisten. */
    static void check(Context c) {
        SharedPreferences.Editor to = Prefs.of(c).edit();
        try {
            HttpURLConnection web = (HttpURLConnection) new URL(source).openConnection();
            try {
                web.setConnectTimeout(10_000);
                web.setReadTimeout(10_000);
                web.setRequestProperty("User-Agent", "Graadje"); // anders stuurt Android je model en versie mee
                int code = web.getResponseCode();
                if (code != 200) throw new IOException("antwoord " + code);
                keep(to, new JSONObject(read(web.getInputStream())));
                to.putLong("update.at", System.currentTimeMillis());
            } finally {
                web.disconnect();
            }
        } catch (IOException | JSONException e) {
            to.putString("update.state", "fout");
        }
        to.apply();
    }

    private static void keep(SharedPreferences.Editor to, JSONObject online) throws JSONException {
        String version = online.getString("versie");
        if (!version.matches("\\d{1,6}(\\.\\d{1,6}){0,3}")) throw new JSONException("vreemd versienummer");
        to.putString("update.latest", version).putString("update.notes", notes(online.optJSONArray("nieuw"))).putString("update.notes.en", notes(online.optJSONArray("new"))).putString("update.state", "goed");
    }

    private static String notes(JSONArray lines) throws JSONException {
        StringBuilder out = new StringBuilder();
        for (int i = 0; lines != null && i < lines.length(); i++) out.append(i > 0 ? "\n- " : "- ").append(lines.getString(i));
        return out.length() > 400 ? out.substring(0, 400) + "…" : out.toString();
    }

    private static String read(InputStream in) throws IOException {
        ByteArrayOutputStream out = new ByteArrayOutputStream();
        byte[] part = new byte[8192];
        for (int n; (n = in.read(part)) > 0; ) {
            out.write(part, 0, n);
            if (out.size() > MOST) throw new IOException("te groot");
        }
        return new String(out.toByteArray(), StandardCharsets.UTF_8);
    }

    static boolean ready(Context c) {
        String latest = Prefs.of(c).getString("update.latest", "");
        return !latest.isEmpty() && newer(latest, current(c));
    }

    /** Voor het instellingenmenu. */
    static JSONObject json(Context c) throws JSONException {
        SharedPreferences p = Prefs.of(c);
        String notes = p.getString("update.notes", ""), english = p.getString("update.notes.en", "");
        if (Lang.english(c) && !english.isEmpty()) notes = english; // zonder Engelse tekst liever Nederlands dan niets
        boolean now;
        synchronized (Updates.class) {
            now = busy;
        }
        return new JSONObject().put("auto", p.getBoolean("update.auto", true)).put("current", current(c)).put("latest", p.getString("update.latest", "")).put("ready", ready(c))
                .put("notes", notes).put("install", Install.state()).put("percent", Install.percent())
                .put("samsung", "samsung".equalsIgnoreCase(Build.MANUFACTURER)).put("at", p.getLong("update.at", 0)).put("state", now ? "bezig" : p.getString("update.state", ""));
    }
}
