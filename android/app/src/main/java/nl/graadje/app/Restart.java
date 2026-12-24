package nl.graadje.app;

import android.content.BroadcastReceiver;
import android.content.Context;
import android.content.Intent;

/** Pakt het meten weer op nadat de telefoon is herstart of de app is bijgewerkt. */
public final class Restart extends BroadcastReceiver {
    @Override
    public void onReceive(Context context, Intent intent) {
        String why = intent.getAction();
        if (!Intent.ACTION_BOOT_COMPLETED.equals(why) && !Intent.ACTION_MY_PACKAGE_REPLACED.equals(why)) return;
        LogJob.schedule(context);
        LiveService.sync(context);
    }
}
