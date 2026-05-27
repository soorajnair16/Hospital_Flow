interface CrowdAlertBannerProps {
  alerts: string[];
}

export function CrowdAlertBanner({ alerts }: CrowdAlertBannerProps) {
  if (!alerts.length) {
    return (
      <div className="rounded-3xl border border-white/10 bg-white/5 p-6 text-sm text-slate-300 shadow-panel">
        All crowd metrics are within expected thresholds.
      </div>
    );
  }

  return (
    <div className="rounded-3xl border border-amber/20 bg-amber/10 p-6 text-sm text-amber-50 shadow-panel">
      <p className="font-semibold text-white">Operational alerts</p>
      <ul className="mt-3 space-y-2">
        {alerts.map((alert) => (
          <li key={alert}>• {alert}</li>
        ))}
      </ul>
    </div>
  );
}
