import type { QueueStatus } from "@/lib/appTypes";

interface QueueCardProps {
  status: QueueStatus;
}

export function QueueCard({ status }: QueueCardProps) {
  const waitMinutes = Math.ceil(status.average_wait_seconds / 60);
  return (
    <article className="rounded-3xl border border-white/10 bg-white/5 p-6 shadow-panel transition hover:-translate-y-1 hover:bg-white/10">
      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="text-sm uppercase tracking-[0.3em] text-ice">{status.department_name}</p>
          <h3 className="mt-3 text-2xl font-semibold text-white">Token {status.current_token}</h3>
        </div>
        <div className="rounded-3xl bg-mint/10 px-4 py-2 text-sm font-semibold text-mint">+{status.priority_buffer}</div>
      </div>
      <div className="mt-6 grid gap-3 sm:grid-cols-2">
        <div className="rounded-3xl bg-black/50 p-4">
          <p className="text-xs uppercase tracking-[0.3em] text-slate-400">Waiting</p>
          <p className="mt-2 text-lg font-semibold text-white">{status.queued_count} in queue</p>
        </div>
        <div className="rounded-3xl bg-black/50 p-4">
          <p className="text-xs uppercase tracking-[0.3em] text-slate-400">ETA</p>
          <p className="mt-2 text-lg font-semibold text-white">{waitMinutes} min</p>
        </div>
      </div>
    </article>
  );
}
