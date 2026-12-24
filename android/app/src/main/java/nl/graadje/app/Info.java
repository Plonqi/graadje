package nl.graadje.app;

import org.json.JSONObject;

import java.util.Arrays;
import java.util.List;
import java.util.Locale;
import java.util.Map;

/** Wat er op een widget kan staan, en de tip bij een waarschuwing. Gelijk aan src/info.js. */
final class Info {
    static final List<String> ALL = Arrays.asList("hottest", "battery", "soc", "memory", "modem", "camera", "display", "port", "speaker", "peak", "level", "watt");
    private static final Locale DUTCH = new Locale("nl", "NL");

    final String value, label;
    /** Kleur van het bolletje; 0 = geen temperatuur, dus geen bolletje. */
    final int color;

    private Info(String value, String label, int color) {
        this.value = value;
        this.label = label;
        this.color = color;
    }

    static String degrees(double temp) {
        return String.format(DUTCH, "%.1f°", temp);
    }

    static Info of(String id, Map<String, Heat.Part> parts, JSONObject sample, double peak) {
        JSONObject b = sample.optJSONObject("battery");
        if (b == null) b = new JSONObject();
        switch (id) {
            case "level":
                return new Info(b.has("level") ? b.optInt("level") + "%" : "–", "Lading", 0);
            case "watt":
                double watt = b.optBoolean("charging") ? Math.abs(b.optDouble("current", 0) / 1000) * b.optDouble("volt", 0) : 0;
                return new Info(Math.round(watt) + " W", "Laden", 0);
            case "peak":
                return Double.isNaN(peak) ? new Info("–", "Hoogste", 0) : new Info(degrees(peak), "Hoogste", Heat.color(Heat.batteryLevel(peak)));
            default:
                if (parts == null) return new Info("–", Heat.nameOf(id) == null ? "Warmste" : Heat.nameOf(id), 0);
                Heat.Part p = parts.containsKey(id) ? parts.get(id) : Heat.hottest(parts);
                return new Info(p.measured ? degrees(p.temp) : "±" + Math.round(p.temp) + "°", p.name, p.color());
        }
    }

    /** Wat helpt nu het meest tegen de hitte? */
    static String tip(JSONObject sample) {
        JSONObject b = sample.optJSONObject("battery");
        if (b != null && b.optBoolean("charging")) return b.optBoolean("wireless") ? "Haal hem van de draadloze lader en laat hem even afkoelen." : "Haal de lader eruit tot hij is afgekoeld.";
        if (Heat.load(sample) > 0.6) return "Sluit even je spelletje of andere zware apps.";
        if (sample.optDouble("brightness", 0) > 0.75) return "Zet je scherm minder fel en leg hem uit de zon.";
        return "Leg hem op een koele plek en haal het hoesje er even af.";
    }
}
