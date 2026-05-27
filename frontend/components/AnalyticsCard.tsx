interface AnalyticsCardProps {
  title: string;
  value: string | number;
  subtitle: string;
}

export function AnalyticsCard({ title, value, subtitle }: AnalyticsCardProps) {
  return (
    <div className="rounded-3xl border border-white/10 bg-white/5 p-6 shadow-panel">
      <p className="text-sm uppercase tracking-[0.3em] text-ice">{title}</p>
      <p className="mt-4 text-4xl font-semibold text-white">{value}</p>
      <p className="mt-3 text-sm text-slate-400">{subtitle}</p>
    </div>
  );
}
