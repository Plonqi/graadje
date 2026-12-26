package nl.graadje.app;

import org.json.JSONArray;
import org.json.JSONObject;

import java.util.LinkedHashMap;
import java.util.Map;
import java.util.regex.Matcher;
import java.util.regex.Pattern;

/**
 * Dezelfde grenzen, kleuren en schattingen als src/heat.js, voor de waarschuwing en de
 * widgets als de app dicht is. GelijkTest vergelijkt de uitkomsten met die van heat.js.
 */
final class Heat {
    /** Eén onderdeel; temp en level zijn pas gevuld na read(). */
    static final class Part {
        private final String dutch, english;
        final String id;
        final double cool, warm, hot;
        double temp, level;
        boolean measured;

        Part(String id, String dutch, String english, double cool, double warm, double hot) {
            this.id = id;
            this.dutch = dutch;
            this.english = english;
            this.cool = cool;
            this.warm = warm;
            this.hot = hot;
        }

        String name(boolean en) {
            return en ? english : dutch;
        }

        int color() {
            return Heat.color(level);
        }
    }

    private Heat() { }

    private static Map<String, Part> parts() {
        Map<String, Part> all = new LinkedHashMap<>();
        for (Part p : new Part[]{
                new Part("battery", "Batterij", "Battery", 18, 38, 44), new Part("soc", "Processor", "Processor", 22, 58, 75),
                new Part("memory", "Geheugen", "Memory", 22, 52, 68), new Part("modem", "Modem", "Modem", 22, 50, 65),
                new Part("camera", "Camera’s", "Cameras", 20, 44, 55), new Part("display", "Scherm", "Display", 20, 40, 47),
                new Part("port", "Laadpoort", "Charge port", 20, 42, 52), new Part("speaker", "Luidspreker", "Speaker", 20, 42, 52)}) all.put(p.id, p);
        return all;
    }

    static String nameOf(String id, boolean en) {
        Part p = parts().get(id);
        return p == null ? null : p.name(en);
    }

    private static double lerp(double a, double b, double t) {
        return a + (b - a) * t;
    }

    private static double clamp(double x, double lo, double hi) {
        return Math.min(hi, Math.max(lo, x));
    }

    static double level(Part p, double temp) {
        if (temp <= p.cool) return clamp(lerp(0.2, 0, (p.cool - temp) / 15), 0, 1);
        if (temp <= p.warm) return lerp(0.2, 0.6, (temp - p.cool) / (p.warm - p.cool));
        if (temp <= p.hot) return lerp(0.6, 0.85, (temp - p.warm) / (p.hot - p.warm));
        return clamp(lerp(0.85, 1, (temp - p.hot) / 12), 0, 1);
    }

    static double batteryLevel(double temp) {
        return level(parts().get("battery"), temp);
    }

    private static final double[][] RAMP = {
            {0, 0x2b, 0x56, 0xf5}, {0.2, 0x1f, 0x9b, 0xf2}, {0.38, 0x18, 0xc4, 0xc0}, {0.5, 0x6f, 0xd6, 0x9c},
            {0.6, 0xff, 0xc2, 0x3d}, {0.72, 0xff, 0x86, 0x22}, {0.85, 0xf7, 0x38, 0x24}, {1, 0xc9, 0x0f, 0x3a}};

    static int color(double level) {
        double l = clamp(level, 0, 1);
        int i = 1;
        while (i < RAMP.length - 1 && l > RAMP[i][0]) i++;
        double[] a = RAMP[i - 1], b = RAMP[i];
        double t = clamp((l - a[0]) / (b[0] - a[0]), 0, 1);
        int out = 0xff;
        for (int k = 1; k <= 3; k++) out = out << 8 | (int) Math.round(lerp(a[k], b[k], t));
        return out;
    }

    /* ---------- Sensoren uitlezen ---------- */

    /** Fabrikanten gebruiken graden, tienden en duizendsten door elkaar. NaN = sensor staat uit. */
    private static double celsius(String raw) {
        double v;
        try {
            v = Double.parseDouble(raw.trim());
        } catch (NumberFormatException e) {
            return Double.NaN;
        }
        if (Math.abs(v) >= 1000) v /= 1000;
        else if (Math.abs(v) >= 200) v /= 10;
        return v > 5 && v < 130 ? v : Double.NaN;
    }

    private static String halPart(int type) {
        switch (type) {
            case 0: case 1: case 9: case 10: case 13: return "soc";
            case 2: return "battery";
            case 4: return "port";
            case 5: case 12: case 14: return "modem";
            case 11: return "display";
            case 15: return "camera";
            case 17: return "speaker";
            default: return null;
        }
    }

    private static final Pattern READING = Pattern.compile("\\bTemperature\\{mValue=(-?[\\d.]+),\\s*mType=(\\d+)");

    private static void readDump(String text, Map<String, Double> out) {
        Map<String, Double> found = new LinkedHashMap<>();
        for (Matcher m = READING.matcher(text); m.find(); ) most(found, m.group(2).length() > 3 ? null : halPart(Integer.parseInt(m.group(2))), celsius(m.group(1)));
        out.putAll(found);
    }

    private static final String[][] ZONES = {
            {"batt|^bms", "battery"}, {"usb|conn[-_]?therm|charg|chg", "port"}, {"cam[-_]|camera|flash", "camera"},
            {"modem|mdm|[-_]?pa[-_]?therm|rf[-_]?pa|wifi|wlan|^mtktspa|^mtktswmt", "modem"},
            {"cpu|gpu|soc|^tsens|^big|^little|^mid$|^g3d|apc|npu|tpu", "soc"},
            {"disp|lcd|panel", "display"}, {"ddr|dram|ufs|nand", "memory"}, {"spk|speaker", "speaker"}};

    private static String zonePart(String type) {
        for (String[] z : ZONES) if (Pattern.compile(z[0], Pattern.CASE_INSENSITIVE).matcher(type).find()) return z[1];
        return null;
    }

    private static void most(Map<String, Double> out, String part, double temp) {
        if (part == null || Double.isNaN(temp)) return;
        Double had = out.get(part);
        if (had == null || temp > had) out.put(part, temp);
    }

    /** Hoe hard werkt de processor? 0..1, of NaN als dat is afgeschermd. */
    static double load(JSONObject sample) {
        if (sample.has("load")) return sample.optDouble("load");
        JSONArray cores = sample.optJSONArray("cores");
        double sum = 0;
        int n = 0;
        for (int i = 0; cores != null && i < cores.length(); i++) {
            JSONObject k = cores.optJSONObject(i);
            double min = k.optDouble("min"), max = k.optDouble("max"), cur = k.optDouble("cur");
            if (!(max > min && cur > 0)) continue;
            sum += clamp((cur - min) / (max - min), 0, 1);
            n++;
        }
        return n == 0 ? Double.NaN : sum / n;
    }

    /** Temperatuur per onderdeel, of null als zelfs de batterij onbekend is. */
    static Map<String, Part> read(JSONObject sample) {
        JSONObject battery = sample.optJSONObject("battery");
        if (battery == null) battery = new JSONObject();
        Map<String, Double> measured = new LinkedHashMap<>();
        JSONArray zones = sample.optJSONArray("zones");
        for (int i = 0; zones != null && i < zones.length(); i++) {
            JSONObject z = zones.optJSONObject(i);
            most(measured, zonePart(z.optString("type")), celsius(z.optString("temp")));
        }
        String dump = sample.optString("thermal");
        int live = dump.indexOf("Current temperatures from HAL");
        readDump(live >= 0 ? dump.substring(0, live) : dump, measured);
        if (live >= 0) readDump(dump.substring(live), measured);
        double official = battery.optDouble("temp");
        if (official > -40 && official < 110) measured.put("battery", official);
        if (!measured.containsKey("battery")) return null;

        double tb = measured.get("battery"), load = load(sample), headroom = sample.optDouble("headroom");
        if (Double.isNaN(load)) load = 0.25;
        double stress = Double.isNaN(headroom) ? 0 : clamp((headroom - 0.6) / 0.4, 0, 1.5);
        double current = battery.optDouble("current", 0);
        double amps = battery.optBoolean("charging") ? clamp(Math.abs(current == 0 ? 1500 : current) / 1000, 0.3, 6) : 0;
        double light = clamp(sample.optDouble("brightness", 0.4), 0, 1);
        double soc = measured.containsKey("soc") ? measured.get("soc") : tb + 3 + 14 * load + 9 * stress;
        double above = Math.max(0, soc - tb);

        Map<String, Double> guess = new LinkedHashMap<>();
        guess.put("battery", tb);
        guess.put("soc", soc);
        guess.put("memory", tb + above * 0.68);
        guess.put("modem", tb + 1.2 + above * 0.34);
        guess.put("camera", tb - 0.6 + above * 0.2);
        guess.put("display", tb - 2.2 + light * 3.6 + above * 0.08);
        guess.put("port", tb - 1.4 + (battery.optBoolean("wireless") ? 0.6 : amps * 1.5));
        guess.put("speaker", tb - 1.8);

        Map<String, Part> out = parts();
        for (Part p : out.values()) {
            p.measured = measured.containsKey(p.id);
            p.temp = p.measured ? measured.get(p.id) : guess.get(p.id);
            p.level = level(p, p.temp);
        }
        return out;
    }

    static Part hottest(Map<String, Part> parts) {
        Part top = null;
        for (Part p : parts.values()) if (top == null || p.level > top.level) top = p;
        return top;
    }
}
