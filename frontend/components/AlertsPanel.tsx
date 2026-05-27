import { AlertRecord } from "@/lib/types";
import { severityClasses } from "@/lib/status";

export function AlertsPanel({ alerts }: { alerts: AlertRecord[] }) {
  return (
    <section className="panel p-6">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm uppercase tracking-[0.24em] text-amber/80">
            Alert Queue
          </p>
          <h2 className="section-title mt-2 text-2xl font-semibold text-white">
            Active incidents
          </h2>
        </div>
        <span className="rounded-full bg-white/5 px-3 py-1 text-sm text-slate-300">
          {alerts.length} open
        </span>
      </div>

      <div className="mt-5 space-y-3">
        {alerts.slice(0, 6).map(alert => (
          <article
            key={alert.alert_id}
            className="rounded-[22px] border border-white/10 bg-slate-950/40 p-4"
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <h3 className="font-medium text-white">{alert.title}</h3>
                <p className="mt-1 text-sm text-slate-300">{alert.summary}</p>
              </div>
              <span
                className={`rounded-full px-3 py-1 text-xs font-medium ${severityClasses[alert.severity]}`}
              >
                {alert.severity}
              </span>
            </div>
            <p className="mt-3 text-xs uppercase tracking-[0.18em] text-slate-500">
              Recommended action
            </p>
            <p className="mt-1 text-sm text-slate-300">{alert.recommendation}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

