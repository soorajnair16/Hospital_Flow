"use client";

import { LiveQueuePanel } from "@/components/LiveQueuePanel";
import { AnalyticsCard } from "@/components/AnalyticsCard";
import { WaitTimeWidget } from "@/components/WaitTimeWidget";
import { OccupancyHeatmap } from "@/components/OccupancyHeatmap";
import { CrowdAlertBanner } from "@/components/CrowdAlertBanner";
import { ProtectedLayout } from "@/components/ProtectedLayout";
import { useEffect, useState } from "react";
import api from "@/lib/api";
import { useLiveQueue } from "@/hooks/useLiveQueue";

export default function DashboardPage() {
  const { queueData, analytics, loading } = useLiveQueue();
  const [crowdAlerts, setCrowdAlerts] = useState<string[]>([]);

  useEffect(() => {
    async function loadCrowd() {
      try {
        const response = await api.get("/crowd/metrics");
        setCrowdAlerts(response.data.congestion_alerts ?? []);
      } catch {
        setCrowdAlerts([]);
      }
    }
    loadCrowd();
  }, []);

  return (
    <ProtectedLayout>
      <main className="min-h-screen px-4 py-10 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl space-y-8">
          <section className="grid gap-6 xl:grid-cols-[1.4fr_0.6fr]">
            <div className="rounded-[32px] border border-white/10 bg-white/5 p-8 shadow-panel">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <p className="text-sm uppercase tracking-[0.3em] text-ice">Patient operations</p>
                  <h1 className="mt-3 text-3xl font-semibold text-white">Live queue and wait analysis</h1>
                </div>
                <p className="max-w-md text-sm text-slate-400">Monitor hospital flow with queue-level insights and occupancy forecasts across departments.</p>
              </div>
              <div className="mt-8 grid gap-6 sm:grid-cols-3">
                <AnalyticsCard title="Total patients" value={analytics?.total_patients ?? "—"} subtitle="Active platform users" />
                <AnalyticsCard title="Open appointments" value={analytics?.active_appointments ?? "—"} subtitle="Scheduled bookings" />
                <AnalyticsCard title="Wait average" value={`${analytics?.average_wait ?? "—"} min`} subtitle="Across departments" />
              </div>
            </div>
            <div className="grid gap-6">
              <WaitTimeWidget averageWait={analytics?.average_wait ?? 0} queueCount={analytics?.department_load.reduce((sum, item) => sum + item.active_queue, 0) ?? 0} />
              <OccupancyHeatmap occupancy={Math.min(85, analytics?.occupancy_rate ?? 70)} />
            </div>
          </section>
          <CrowdAlertBanner alerts={crowdAlerts} />
          <LiveQueuePanel data={queueData} />
        </div>
      </main>
    </ProtectedLayout>
  );
}
