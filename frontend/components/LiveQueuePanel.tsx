import { QueueCard } from "@/components/QueueCard";
import type { LiveQueueResponse } from "@/lib/appTypes";

interface LiveQueuePanelProps {
  data: LiveQueueResponse | null;
}

export function LiveQueuePanel({ data }: LiveQueuePanelProps) {
  if (!data) {
    return (
      <div className="rounded-3xl border border-white/10 bg-white/5 p-8 shadow-panel text-slate-300">
        Live queue data is loading or unavailable.
      </div>
    );
  }

  return (
    <section className="space-y-6">
      <div className="flex items-center justify-between gap-4 rounded-3xl border border-white/10 bg-white/5 p-6 shadow-panel">
        <div>
          <p className="text-sm uppercase tracking-[0.3em] text-ice">Live queue panel</p>
          <h2 className="mt-2 text-2xl font-semibold text-white">Operational token flow</h2>
        </div>
        <p className="text-sm text-slate-400">Last update: real-time websocket feed</p>
      </div>
      <div className="grid gap-5 lg:grid-cols-3">
        {data.queues.map((queue) => (
          <QueueCard key={queue.department_id} status={queue} />
        ))}
      </div>
      <div className="rounded-3xl border border-white/10 bg-black/50 p-6 text-sm text-slate-300">
        {data.alerts.length ? data.alerts.map((alert) => <p key={alert}>• {alert}</p>) : <p>No active queue alerts.</p>}
      </div>
    </section>
  );
}
