interface OccupancyHeatmapProps {
  occupancy: number;
}

export function OccupancyHeatmap({ occupancy }: OccupancyHeatmapProps) {
  const fill = `${occupancy}%`;
  return (
    <div className="rounded-3xl border border-white/10 bg-white/5 p-6 shadow-panel">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm uppercase tracking-[0.3em] text-ice">Occupancy heatmap</p>
          <h3 className="mt-2 text-2xl font-semibold text-white">Department flow</h3>
        </div>
        <span className="rounded-full bg-canvas px-3 py-2 text-xs text-slate-400">Live</span>
      </div>
      <div className="mt-6 h-40 rounded-[28px] bg-gradient-to-b from-mint/20 to-transparent p-4">
        <div className="relative h-full rounded-[24px] bg-slate-950/20 p-6">
          <div className="absolute inset-x-10 bottom-8 rounded-full bg-mint/80 p-4 text-center text-3xl font-semibold text-white">
            {fill}
          </div>
        </div>
      </div>
      <div className="mt-4 text-sm text-slate-400">Current occupancy rate across monitored departments, updated every 30 seconds.</div>
    </div>
  );
}
