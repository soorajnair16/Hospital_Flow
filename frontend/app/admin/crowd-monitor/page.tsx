"use client";

import { useEffect, useState } from "react";
import api from "@/lib/api";
import { Sidebar } from "@/components/Sidebar";
import { ProtectedLayout } from "@/components/ProtectedLayout";
import { CrowdAlertBanner } from "@/components/CrowdAlertBanner";

interface CrowdMetrics {
  current_occupancy: number;
  congestion_alerts: string[];
  trends: Array<{ timestamp: string; occupancy: number; density: number }>;
}

export default function AdminCrowdMonitorPage() {
  const [metrics, setMetrics] = useState<CrowdMetrics | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      try {
        const response = await api.get("/crowd/metrics");
        setMetrics(response.data);
      } catch {
        setMetrics(null);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, []);

  return (
    <ProtectedLayout>
      <div className="min-h-screen bg-canvas">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 px-4 py-10 lg:grid-cols-[280px_1fr] lg:px-6">
          <Sidebar />
          <section className="space-y-6">
            <div className="rounded-[32px] border border-white/10 bg-white/5 p-8 shadow-panel">
              <p className="text-sm uppercase tracking-[0.3em] text-ice">Crowd monitor</p>
              <h1 className="mt-3 text-3xl font-semibold text-white">Occupancy and congestion control</h1>
              <p className="mt-4 text-sm text-slate-400">Analyze people density, occupancy spikes and digital twin readiness for the hospital floor plan.</p>
            </div>
            {loading ? (
              <div className="rounded-[32px] border border-white/10 bg-white/5 p-8 shadow-panel text-slate-300">Loading crowd analytics…</div>
            ) : metrics ? (
              <div className="space-y-6">
                <div className="grid gap-6 lg:grid-cols-3">
                  <div className="rounded-3xl border border-white/10 bg-black/50 p-6 shadow-panel">
                    <p className="text-sm uppercase tracking-[0.3em] text-ice">Current occupancy</p>
                    <p className="mt-4 text-4xl font-semibold text-white">{metrics.current_occupancy}%</p>
                  </div>
                  <div className="rounded-3xl border border-white/10 bg-black/50 p-6 shadow-panel">
                    <p className="text-sm uppercase tracking-[0.3em] text-ice">Trend points</p>
                    <p className="mt-4 text-4xl font-semibold text-white">{metrics.trends.length}</p>
                  </div>
                  <div className="rounded-3xl border border-white/10 bg-black/50 p-6 shadow-panel">
                    <p className="text-sm uppercase tracking-[0.3em] text-ice">Alerts</p>
                    <p className="mt-4 text-4xl font-semibold text-white">{metrics.congestion_alerts.length}</p>
                  </div>
                </div>
                <CrowdAlertBanner alerts={metrics.congestion_alerts} />
                <div className="rounded-3xl border border-white/10 bg-white/5 p-6 shadow-panel">
                  <h2 className="text-xl font-semibold text-white">Trend history</h2>
                  <div className="mt-5 space-y-4">
                    {metrics.trends.map((trend) => (
                      <div key={trend.timestamp} className="rounded-3xl border border-white/10 bg-black/50 p-4 text-sm text-slate-300">
                        <p className="font-medium text-white">{new Date(trend.timestamp).toLocaleString()}</p>
                        <p>Occupancy: {trend.occupancy}%</p>
                        <p>Density: {trend.density.toFixed(2)}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              <div className="rounded-[32px] border border-white/10 bg-white/5 p-8 shadow-panel text-slate-300">Unable to load crowd metrics.</div>
            )}
          </section>
        </div>
      </div>
    </ProtectedLayout>
  );
}
