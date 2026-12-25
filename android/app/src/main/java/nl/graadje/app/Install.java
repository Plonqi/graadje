package nl.graadje.app;

import android.app.PendingIntent;
import android.content.BroadcastReceiver;
import android.content.Context;
import android.content.Intent;
import android.content.pm.PackageInstaller;
import android.os.Build;

import java.io.IOException;
import java.io.InputStream;
import java.io.OutputStream;
import java.net.HttpURLConnection;
import java.net.URL;

/**
 * Haalt de nieuwe APK van het vaste adres in Updates en geeft hem aan Android. Android vraagt zelf of je wilt bijwerken,
 * en weigert een APK die niet met dezelfde sleutel is ondertekend als de app die er al staat.
 */
public final class Install extends BroadcastReceiver {
    private static final long MOST = 64L * 1024 * 1024;
    /** '' | 'toestemming' | 'laden' | 'wacht' | 'fout' | 'gestopt' */
    private static volatile String state = "";
    private static volatile int percent;
    private static volatile int current = -1;
    /** Zet het scherm dat meekijkt: het tekent de instellingen opnieuw. */
    static volatile Runnable watch;
    /** Alleen de tests veranderen dit. */
    static String source = Updates.APK;

    static String state() {
        return state;
    }

    static int percent() {
        return percent;
    }

    static void set(String next) {
        state = next;
        Runnable w = watch;
        if (w != null) w.run();
    }

    static void start(Context context) {
        Context c = context.getApplicationContext();
        synchronized (Install.class) {
            if ("laden".equals(state)) return;
            state = "laden";
            percent = 0;
        }
        set("laden");
        new Thread(() -> run(c), "graadje-install").start();
    }

    /** Niet op de hoofdthread. */
    static void run(Context c) {
        PackageInstaller installer = c.getPackageManager().getPackageInstaller();
        int id = -1;
        try {
            for (PackageInstaller.SessionInfo old : installer.getMySessions()) abandon(installer, old.getSessionId()); // een eerdere poging
            PackageInstaller.SessionParams params = new PackageInstaller.SessionParams(PackageInstaller.SessionParams.MODE_FULL_INSTALL);
            params.setAppPackageName(c.getPackageName());
            id = installer.createSession(params);
            current = id;
            try (PackageInstaller.Session session = installer.openSession(id)) {
                download(session);
                Intent back = new Intent(c, Install.class);
                int flags = PendingIntent.FLAG_UPDATE_CURRENT | (Build.VERSION.SDK_INT >= 31 ? PendingIntent.FLAG_MUTABLE : 0); // Android vult het antwoord in
                set("wacht");
                session.commit(PendingIntent.getBroadcast(c, id, back, flags).getIntentSender());
            }
        } catch (IOException | RuntimeException e) {
            if (id >= 0) abandon(installer, id);
            set("fout");
        }
    }

    private static void abandon(PackageInstaller installer, int id) {
        try {
            installer.abandonSession(id);
        } catch (RuntimeException e) {
            // Al weg
        }
    }

    private static void download(PackageInstaller.Session session) throws IOException {
        HttpURLConnection web = (HttpURLConnection) new URL(source).openConnection();
        try {
            web.setConnectTimeout(15_000);
            web.setReadTimeout(30_000);
            web.setRequestProperty("User-Agent", "Graadje");
            web.setRequestProperty("Accept-Encoding", "identity"); // anders weten we de lengte niet
            if (web.getResponseCode() != 200) throw new IOException("antwoord " + web.getResponseCode());
            long size = web.getContentLengthLong(), done = 0;
            if (size > MOST) throw new IOException("te groot");
            try (InputStream in = web.getInputStream(); OutputStream out = session.openWrite("graadje.apk", 0, size > 0 ? size : -1)) {
                byte[] part = new byte[65536];
                for (int n; (n = in.read(part)) > 0; ) {
                    out.write(part, 0, n);
                    done += n;
                    if (done > MOST) throw new IOException("te groot");
                    int now = size > 0 ? (int) (done * 100 / size) : 0;
                    if (now >= percent + 5) {
                        percent = now;
                        set("laden");
                    }
                }
                session.fsync(out);
            }
            if (size > 0 && done != size) throw new IOException("niet compleet");
        } finally {
            web.disconnect();
        }
    }

    /** Het antwoord van Android op de installatie. */
    @Override
    @SuppressWarnings("deprecation")
    public void onReceive(Context c, Intent intent) {
        // Een eerdere poging die we zelf hebben opgeruimd, telt niet meer
        if (intent.getIntExtra(PackageInstaller.EXTRA_SESSION_ID, current) != current) return;
        int status = intent.getIntExtra(PackageInstaller.EXTRA_STATUS, PackageInstaller.STATUS_FAILURE);
        if (status == PackageInstaller.STATUS_PENDING_USER_ACTION) {
            Intent ask = intent.getParcelableExtra(Intent.EXTRA_INTENT);
            if (ask == null) set("fout");
            else c.startActivity(ask.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK));
        } else if (status == PackageInstaller.STATUS_SUCCESS) {
            set("");
        } else {
            set(status == PackageInstaller.STATUS_FAILURE_ABORTED || status == PackageInstaller.STATUS_FAILURE_BLOCKED ? "gestopt" : "fout");
        }
    }
}
