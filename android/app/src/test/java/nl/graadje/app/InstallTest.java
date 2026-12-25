package nl.graadje.app;

import static org.junit.Assert.assertEquals;

import android.content.Context;
import android.content.Intent;
import android.content.pm.PackageInstaller;

import org.junit.Before;
import org.junit.Test;
import org.junit.runner.RunWith;
import org.robolectric.RobolectricTestRunner;
import org.robolectric.RuntimeEnvironment;
import org.robolectric.Shadows;

@RunWith(RobolectricTestRunner.class)
public class InstallTest {
    private Context context;

    @Before
    public void setUp() {
        context = RuntimeEnvironment.getApplication();
        Install.watch = null;
        Install.set("");
    }

    private void answer(Intent intent) {
        new Install().onReceive(context, intent);
    }

    private static Intent status(int status) {
        return new Intent().putExtra(PackageInstaller.EXTRA_STATUS, status);
    }

    @Test
    public void androidVraagtHetJou() {
        Intent ask = new Intent("proef.BEVESTIG");
        answer(status(PackageInstaller.STATUS_PENDING_USER_ACTION).putExtra(Intent.EXTRA_INTENT, ask));
        assertEquals("proef.BEVESTIG", Shadows.shadowOf(RuntimeEnvironment.getApplication()).getNextStartedActivity().getAction());
    }

    @Test
    public void geweigerdOfMislukt() {
        answer(status(PackageInstaller.STATUS_FAILURE_ABORTED));
        assertEquals("gestopt", Install.state());
        answer(status(PackageInstaller.STATUS_FAILURE_BLOCKED));
        assertEquals("gestopt", Install.state());
        answer(status(PackageInstaller.STATUS_FAILURE_INVALID));
        assertEquals("fout", Install.state());
    }

    @Test
    public void oudePogingTeltNietMeer() {
        answer(status(PackageInstaller.STATUS_FAILURE_ABORTED).putExtra(PackageInstaller.EXTRA_SESSION_ID, 12345));
        assertEquals("", Install.state());
    }

    @Test
    public void zonderInternet() {
        Install.source = "http://127.0.0.1:1/Graadje.apk";
        try {
            Install.run(context);
            assertEquals("fout", Install.state());
        } finally {
            Install.source = Updates.APK;
        }
    }
}
