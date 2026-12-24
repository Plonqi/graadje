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
            Updates.source = "http://127.0.0.1:" + server.getLocalPort() + "/latest";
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

    private static String release(String tag, String file) throws Exception {
        return new JSONObject().put("tag_name", tag).put("html_url", Updates.HOME + "releases/tag/" + tag).put("body", "## Nieuw\r\n\r\n- **Iets** moois")
                .put("assets", new JSONArray().put(new JSONObject().put("browser_download_url", Updates.HOME + "lijst.txt")).put(new JSONObject().put("browser_download_url", file))).toString();
    }

    @Test
    public void nieuwereVersie() throws Exception {
        String apk = Updates.HOME + "releases/download/v99.1/Graadje-99.1.apk";
        JSONObject u = look(200, release("v99.1", apk));
        assertTrue(u.getBoolean("ready"));
        assertEquals("99.1", u.getString("latest"));
        assertEquals("Nieuw\n- Iets moois", u.getString("notes"));
        assertEquals(apk, Updates.url(context));
        assertTrue("niets over het toestel", asked.toString().contains("User-Agent: Graadje\n"));

        u = look(500, "stuk");
        assertEquals("fout", u.getString("state"));
        assertTrue("wat we wisten blijft staan", u.getBoolean("ready"));
        assertTrue(look(200, "geen json").getBoolean("ready"));
    }

    @Test
    public void nietsNieuws() throws Exception {
        JSONObject u = look(200, release("v" + Updates.current(context), Updates.HOME + "a.apk"));
        assertFalse(u.getBoolean("ready"));
        assertEquals("goed", u.getString("state"));
        u = look(404, "{}");
        assertFalse(u.getBoolean("ready"));
        assertEquals("nog geen release", "leeg", u.getString("state"));
        assertEquals("fout", look(200, release("proef", Updates.HOME + "a.apk")).getString("state"));
    }

    @Test
    public void opentAlleenDeEigenPagina() throws Exception {
        look(200, release("v99.1", "https://ergens-anders.example/Graadje.apk"));
        assertEquals(Updates.HOME + "releases", Updates.url(context));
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
