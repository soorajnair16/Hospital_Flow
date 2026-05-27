interface WaitTimeWidgetProps {
  averageWait: number;
  queueCount: number;
}

export function WaitTimeWidget({ averageWait, queueCount }: WaitTimeWidgetProps) {
  return (
    <div className="rounded-3xl border border-white/10 bg-white/5 p-6 shadow-panel">
      <p className="text-sm uppercase tracking-[0.3em] text-ice">Real-time wait prediction</p>
      <div className="mt-4 flex items-end gap-4">
        <div>
          <p className="text-5xl font-semibold text-white">{averageWait}m</p>
          <p className="text-sm text-slate-400">Average department wait</p>
        </div>
        <div className="rounded-3xl bg-mint/10 px-4 py-3 text-sm font-semibold text-mint">{queueCount} queued</div>
      </div>
    </div>
  );
}
