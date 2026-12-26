package nl.graadje.app;

import static org.junit.Assert.assertEquals;
import static org.junit.Assert.assertFalse;
import static org.junit.Assert.assertTrue;

import android.content.Context;
import android.net.ConnectivityManager;
import android.net.NetworkCapabilities;

import org.json.JSONArray;
import org.json.JSONObject;
import org.junit.Before;
import org.junit.Test;
import org.junit.runner.RunWith;
import org.robolectric.RobolectricTestRunner;
import org.robolectric.RuntimeEnvironment;
import org.robolectric.Shadows;
import org.robolectric.shadows.ShadowNetworkCapabilities;

import java.io.BufferedReader;
import java.io.InputStreamReader;
import java.net.InetAddress;
import java.net.ServerSocket;
import java.net.Socket;
import java.nio.charset.StandardCharsets;
import java.nio.file.Files;
import java.nio.file.Paths;

/** Praat met een nagemaakte GitHub op deze computer. */
@RunWith(RobolectricTestRunner.class)
public class UpdateTest {
    private Context context;
    private final StringBuffer asked = new StringBuffer();

    @Before
    public void setUp() {
        context = RuntimeEnvironment.getApplication();
    }

    private JSONObject look(int code, String body) throws Exception {
        try (ServerSocket server = new ServerSocket(0, 1, InetAddress.getLoopbackAddress())) {
            Updates.source = "http://127.0.0.1:" + server.getLocalPort() + "/versie.json";
            Thread t = new Thread(() -> {
                try (Socket s = server.accept()) {
                    BufferedReader in = new BufferedReader(new InputStreamReader(s.getInputStream()));
                    for (String line; (line = in.readLine()) != null && !line.isEmpty(); ) asked.append(line).append('\n');
                    byte[] b = body.getBytes(StandardCharsets.UTF_8);
                    s.getOutputStream().write(("HTTP/1.1 " + code + " X\r\nContent-Length: " + b.length + "\r\nConnection: close\r\n\r\n").getBytes(StandardCharsets.UTF_8));
                    s.getOutputStream().write(b);
                } catch (java.io.IOException e) {
                    throw new IllegalStateException(e);
                }
            });
            t.start();
            Updates.check(context);
            t.join(5000);
        }
        return Updates.json(context);
    }

    private static String online(String version) throws Exception {
        return new JSONObject().put("versie", version).put("code", 99).put("nieuw", new JSONArray().put("Iets moois").put("Nog iets")).toString();
    }

    @Test
    public void nieuwereVersie() throws Exception {
        JSONObject u = look(200, online("99.1"));
        assertTrue(u.getBoolean("ready"));
        assertEquals("99.1", u.getString("latest"));
        assertEquals("- Iets moois\n- Nog iets", u.getString("notes"));
        assertTrue("niets over het toestel", asked.toString().contains("User-Agent: Graadje\n"));

        for (int code : new int[]{404, 500}) {
            u = look(code, "stuk");
            assertEquals("fout", u.getString("state"));
            assertTrue("wat we wisten blijft staan", u.getBoolean("ready"));
        }
        assertTrue(look(200, "geen json").getBoolean("ready"));
    }

    @Test
    public void uitlegInJeEigenTaal() throws Exception {
        Lang.choose(context, "en");
        assertEquals("zonder Engelse tekst het Nederlands", "- Iets moois\n- Nog iets", look(200, online("99.1")).getString("notes"));
        String both = new JSONObject(online("99.1")).put("new", new JSONArray().put("Something nice")).toString();
        assertEquals("- Something nice", look(200, both).getString("notes"));
        Lang.choose(context, "nl");
        assertEquals("- Iets moois\n- Nog iets", Updates.json(context).getString("notes"));
    }

    @Test
    public void nietsNieuws() throws Exception {
        JSONObject u = look(200, online(Updates.current(context)));
        assertFalse(u.getBoolean("ready"));
        assertEquals("goed", u.getString("state"));
        assertEquals("fout", look(200, online("proef")).getString("state"));
        assertEquals("fout", look(200, "{}").getString("state"));
    }

    /** Het bestand dat straks echt online staat, moet de app kunnen lezen. */
    @Test
    public void echteBestand() throws Exception {
        String file = new String(Files.readAllBytes(Paths.get("../../uitgave/versie.json")), StandardCharsets.UTF_8);
        JSONObject u = look(200, file);
        assertEquals("goed", u.getString("state"));
        assertEquals(Updates.current(context), u.getString("latest"));
        assertFalse("deze versie is zelf de nieuwste", u.getBoolean("ready"));
        assertTrue(u.getString("notes").startsWith("- "));
    }

    /** Wie van 1.6 komt, heeft nog een adres en een melding van de releases bewaard. */
    @Test
    public void naBijwerkenVanaf16() throws Exception {
        Prefs.of(context).edit().putString("update.latest", Updates.current(context)).putString("update.url", "https://github.com/Plonqi/graadje/releases")
                .putString("update.state", "leeg").putLong("update.at", 1).commit();
        assertFalse(Updates.json(context).getBoolean("ready"));
        assertTrue(look(200, online("99.1")).getBoolean("ready"));
    }

    @Test
    public void nummersVergelijken() {
        assertTrue(Updates.newer("1.10", "1.9"));
        assertTrue(Updates.newer("1.5.1", "1.5"));
        assertTrue(Updates.newer("2", "1.99.9"));
        assertFalse(Updates.newer("1.5.0", "1.5"));
        assertFalse(Updates.newer("1.4.9", "1.5"));
    }

    @Test
    public void eenKeerPerDagEnAlleenOpWifi() {
        ConnectivityManager net = context.getSystemService(ConnectivityManager.class);
        NetworkCapabilities now = ShadowNetworkCapabilities.newInstance();
        Shadows.shadowOf(now).addCapability(NetworkCapabilities.NET_CAPABILITY_INTERNET);
        Shadows.shadowOf(now).removeCapability(NetworkCapabilities.NET_CAPABILITY_NOT_METERED);
        Shadows.shadowOf(net).setNetworkCapabilities(net.getActiveNetwork(), now);
        assertFalse("mobiel internet", Updates.due(context));
        Shadows.shadowOf(now).addCapability(NetworkCapabilities.NET_CAPABILITY_NOT_METERED);
        Shadows.shadowOf(net).setNetworkCapabilities(net.getActiveNetwork(), now);
        assertTrue("wifi", Updates.due(context));
        Prefs.of(context).edit().putBoolean("update.auto", false).commit();
        assertFalse("uitgezet", Updates.due(context));
        Prefs.of(context).edit().putBoolean("update.auto", true).putLong("update.at", System.currentTimeMillis() - 60_000).commit();
        assertFalse("vandaag al gekeken", Updates.due(context));
    }
}
