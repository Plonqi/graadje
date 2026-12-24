package nl.graadje.app;

import android.app.job.JobInfo;
import android.app.job.JobParameters;
import android.app.job.JobScheduler;
import android.app.job.JobService;
import android.content.ComponentName;
import android.content.Context;

/**
 * Meet elke 5 minuten of elke minuut, ook als de app dicht is. Android herhaalt een taak hooguit elk kwartier; daarom plant
 * elke meting zelf de volgende. De kwartiertaak blijft als vangnet en zet een gestopte reeks weer aan.
 * Android bepaalt het precieze moment en stelt metingen uit als de telefoon lang stilligt.
 */
public final class LogJob extends JobService {
    /** De reeks wisselt tussen twee nummers: een taak die bezig is stopt als je hem opnieuw plant. */
    static final int NET = 1, EVEN = 2, ODD = 3;
    private static final long MINUTE = 60_000;

    private static long gap(Context c) {
        return Prefs.live(c) ? MINUTE : 5 * MINUTE;
    }

    /** Zet het meten aan, of uit als er niets te meten valt. */
    static void schedule(Context c) {
        JobScheduler jobs = c.getSystemService(JobScheduler.class);
        if (!Monitor.needed(c)) {
            for (int id : new int[]{NET, EVEN, ODD}) jobs.cancel(id);
            return;
        }
        if (jobs.getPendingJob(NET) == null) jobs.schedule(job(c, NET).setPeriodic(15 * MINUTE).build());
        JobInfo waiting = jobs.getPendingJob(EVEN) != null ? jobs.getPendingJob(EVEN) : jobs.getPendingJob(ODD);
        if (waiting != null && waiting.getMinLatencyMillis() == gap(c)) return;
        for (int id : new int[]{EVEN, ODD}) jobs.cancel(id); // je koos een ander tempo
        next(c, ODD);
    }

    /** Plant de meting na deze. */
    static void next(Context c, int now) {
        c.getSystemService(JobScheduler.class).schedule(job(c, now == EVEN ? ODD : EVEN).setMinimumLatency(gap(c)).setOverrideDeadline(gap(c) + MINUTE / 2).build());
    }

    private static JobInfo.Builder job(Context c, int id) {
        return new JobInfo.Builder(id, new ComponentName(c, LogJob.class)).setPersisted(true);
    }

    @Override
    public boolean onStartJob(JobParameters params) {
        if (!Monitor.needed(this)) return false;
        if (params.getJobId() == NET) schedule(this);
        else next(this, params.getJobId());
        Monitor.measureSoon(this, () -> jobFinished(params, false));
        return true;
    }

    @Override
    public boolean onStopJob(JobParameters params) {
        return false;
    }
}
