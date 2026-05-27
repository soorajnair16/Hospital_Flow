import { Activity, AlertTriangle, HeartPulse, Shield } from "lucide-react";

import { HospitalOverview } from "@/lib/types";

const cards = [
  {
    key: "total_assets",
    label: "Observed assets",
    icon: Activity,
    accent: "text-ice"
  },
  {
    key: "online_assets",
    label: "Live endpoints",
    icon: HeartPulse,
    accent: "text-mint"
  },
  {
    key: "active_alerts",
    label: "Open alerts",
    icon: AlertTriangle,
    accent: "text-amber"
  },
  {
    key: "critical_assets",
    label: "Critical assets",
    icon: Shield,
    accent: "text-coral"
  }
] as const;

export function MetricCards({ overview }: { overview: HospitalOverview }) {
  const values = {
    total_assets: overview.total_assets,
    online_assets: overview.online_assets,
    active_alerts: overview.active_alerts,
    critical_assets: overview.critical_assets
  };

  return (
    <div className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
      {cards.map(card => {
        const Icon = card.icon;

        return (
          <div key={card.key} className="panel p-5">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-300">{card.label}</p>
                <p className="mt-2 text-4xl font-semibold text-white">
                  {values[card.key]}
                </p>
              </div>
              <div
                className={`rounded-2xl bg-white/5 p-3 ring-1 ring-white/10 ${card.accent}`}
              >
                <Icon className="h-5 w-5" />
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

