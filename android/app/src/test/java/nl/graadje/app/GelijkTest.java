package nl.graadje.app;

import static org.junit.Assert.assertEquals;
import static org.junit.Assert.assertNull;

import org.json.JSONArray;
import org.json.JSONObject;
import org.junit.Test;
import org.junit.runner.RunWith;
import org.robolectric.RobolectricTestRunner;

import java.io.InputStream;
import java.nio.charset.StandardCharsets;
import java.util.Map;

/** Rekent Java hetzelfde als src/heat.js en src/info.js? De voorbeelden komen uit test/gelijk.test.js. */
@RunWith(RobolectricTestRunner.class)
public class GelijkTest {
    private static int rgb(JSONArray c) throws Exception {
        return 0xff000000 | c.getInt(0) << 16 | c.getInt(1) << 8 | c.getInt(2);
    }

    @Test
    public void zelfdeUitkomstAlsDeApp() throws Exception {
        JSONArray cases;
        try (InputStream in = getClass().getResourceAsStream("/gelijk.json")) {
            cases = new JSONArray(new String(in.readAllBytes(), StandardCharsets.UTF_8));
        }
        for (int i = 0; i < cases.length(); i++) {
            JSONObject one = cases.getJSONObject(i), sample = one.getJSONObject("sample");
            Map<String, Heat.Part> parts = Heat.read(sample);
            if (one.isNull("parts")) assertNull("geval " + i, parts);
            else for (Heat.Part p : parts.values()) {
                JSONArray want = one.getJSONObject("parts").getJSONArray(p.id);
                String at = "geval " + i + " " + p.id;
                assertEquals(at, want.getDouble(0), p.temp, 1e-9);
                assertEquals(at, want.getBoolean(1), p.measured);
                assertEquals(at, want.getDouble(2), p.level, 1e-9);
                assertEquals(at, rgb(want.getJSONArray(3)), p.color());
            }
            for (boolean en : new boolean[]{false, true}) for (String id : Info.ALL) {
                JSONArray want = one.getJSONObject(en ? "infoEn" : "info").getJSONArray(id);
                Info got = Info.of(id, parts, sample, one.optDouble("peak"), en);
                String at = "geval " + i + " " + id + (en ? " Engels" : "");
                assertEquals(at, want.getString(0), got.value);
                assertEquals(at, want.getString(1), got.label);
                assertEquals(at, want.isNull(2) ? 0 : rgb(want.getJSONArray(2)), got.color);
            }
            JSONObject numbers = one.getJSONObject("number");
            for (String id : Info.TRACKS) {
                Double got = Info.number(id, parts, sample);
                if (numbers.isNull(id)) assertNull("geval " + i + " " + id, got);
                else assertEquals("geval " + i + " " + id, numbers.getDouble(id), got, 1e-9);
            }
            assertEquals(Info.TRACKS.size(), numbers.length());
            assertEquals(Info.ALL.size(), one.getJSONObject("info").length());
            assertEquals(one.getString("tip"), Info.tip(sample, false));
            assertEquals(one.getString("tipEn"), Info.tip(sample, true));
        }
    }
}
