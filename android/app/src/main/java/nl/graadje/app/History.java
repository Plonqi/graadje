package nl.graadje.app;

import android.content.Context;

import java.io.BufferedReader;
import java.io.File;
import java.io.FileReader;
import java.io.FileWriter;
import java.io.IOException;
import java.time.LocalDate;
import java.time.ZoneId;
import java.util.HashMap;
import java.util.Locale;
import java.util.Map;

/** Bewaart de metingen van de afgelopen dagen: één klein tekstbestand per ding dat je bijhoudt (zie Info.TRACKS). */
final class History {
    private static final long KEEP_SECONDS = 8 * 86_400;
    private static final long TRIM_ABOVE = 256 * 1024;
    private static final Object LOCK = new Object();
    private static final Map<String, Long> LAST = new HashMap<>();

    private History() { }

    private static File file(Context c, String id) {
        return new File(c.getFilesDir(), "battery".equals(id) ? "verloop.csv" : "verloop-" + id + ".csv");
    }

    /** Voegt een meting toe, hooguit één keer per gap seconden. */
    static void add(Context c, String id, Double value, long gap) {
        if (value == null) return;
        long now = System.currentTimeMillis() / 1000;
        synchronized (LOCK) {
            // Een teruggezette klok mag het bijhouden niet stilleggen
            Long last = LAST.get(id);
            if (last != null && now >= last && now - last < gap) return;
            LAST.put(id, now);
            File f = file(c, id);
            if (f.length() > TRIM_ABOVE) trim(c, id, now - KEEP_SECONDS);
            try (FileWriter w = new FileWriter(f, true)) {
                w.write(String.format(Locale.ROOT, "%d,%.1f\n", now, value));
            } catch (IOException e) {
                // Opslag vol: deze meting slaan we over
            }
        }
    }

    /** Alle metingen als [[seconden,waarde],...]. */
    static String json(Context c, String id) {
        long from = System.currentTimeMillis() / 1000 - KEEP_SECONDS;
        StringBuilder out = new StringBuilder("[");
        for (String line : read(c, id, from).split("\n")) {
            if (line.isEmpty()) continue;
            if (out.length() > 1) out.append(',');
            out.append('[').append(line).append(']');
        }
        return out.append(']').toString();
    }

    /** De hoogste batterijtemperatuur sinds middernacht, of NaN. */
    static double peakToday(Context c) {
        double top = Double.NaN;
        long midnight = LocalDate.now().atStartOfDay(ZoneId.systemDefault()).toEpochSecond();
        for (String line : read(c, "battery", midnight).split("\n")) {
            if (line.isEmpty()) continue;
            double t = Double.parseDouble(line.substring(line.indexOf(',') + 1));
            if (!(t <= top)) top = t;
        }
        return top;
    }

    private static String read(Context c, String id, long from) {
        StringBuilder out = new StringBuilder();
        synchronized (LOCK) {
            try (BufferedReader r = new BufferedReader(new FileReader(file(c, id)))) {
                for (String line; (line = r.readLine()) != null; ) {
                    // Een half geschreven regel (telefoon viel uit) telt niet mee
                    if (line.matches("\\d{9,11},-?\\d{1,3}\\.\\d") && Long.parseLong(line.substring(0, line.indexOf(','))) >= from) out.append(line).append('\n');
                }
            } catch (IOException e) {
                // Nog geen metingen
            }
        }
        return out.toString();
    }

    private static void trim(Context c, String id, long from) {
        String keep = read(c, id, from);
        File next = new File(c.getFilesDir(), "verloop.tmp");
        try (FileWriter w = new FileWriter(next)) {
            w.write(keep);
        } catch (IOException e) {
            return;
        }
        next.renameTo(file(c, id));
    }
}
