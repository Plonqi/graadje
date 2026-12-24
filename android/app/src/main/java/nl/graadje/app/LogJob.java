package nl.graadje.app;

import android.app.job.JobInfo;
import android.app.job.JobParameters;
import android.app.job.JobScheduler;
import android.app.job.JobService;
import android.content.ComponentName;
import android.content.Context;

/** Meet elk kwartier, ook als de app dicht is. Android bepaalt het precieze moment. */
public final class LogJob extends JobService {
    private static final int ID = 1;
    private static final long EVERY = 15 * 60 * 1000L;

    static void schedule(Context c) {
        JobScheduler jobs = c.getSystemService(JobScheduler.class);
        if (jobs.getPendingJob(ID) != null) return;
        jobs.schedule(new JobInfo.Builder(ID, new ComponentName(c, LogJob.class)).setPeriodic(EVERY).setPersisted(true).build());
    }

    @Override
    public boolean onStartJob(JobParameters params) {
        Monitor.measureSoon(this, () -> jobFinished(params, false));
        return true;
    }

    @Override
    public boolean onStopJob(JobParameters params) {
        return false;
    }
}
