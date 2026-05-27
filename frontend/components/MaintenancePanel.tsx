import { MaintenanceWindow } from "@/lib/types";

export function MaintenancePanel({
  maintenance
}: {
  maintenance: MaintenanceWindow[];
}) {
  return (
    <section className="panel p-6">
      <p className="text-sm uppercase tracking-[0.24em] text-mint/80">
        Maintenance
      </p>
      <h2 className="section-title mt-2 text-2xl font-semibold text-white">
        Service schedule
      </h2>

      <div className="mt-5 space-y-3">
        {maintenance.slice(0, 4).map(item => (
          <article
            key={item.work_order_id}
            className="rounded-[22px] border border-white/10 bg-slate-950/40 p-4"
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="font-medium text-white">{item.device_name}</p>
                <p className="text-sm text-slate-400">{item.owner_team}</p>
              </div>
              <span className="rounded-full bg-white/5 px-3 py-1 text-xs text-slate-200">
                {item.status}
              </span>
            </div>
            <p className="mt-3 text-sm text-slate-300">{item.notes}</p>
            <p className="mt-3 text-xs uppercase tracking-[0.18em] text-slate-500">
              Next service
            </p>
            <p className="mt-1 text-sm text-white">
              {new Date(item.next_service_at).toLocaleString()}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}

