"use client";

import { useEffect, useState } from "react";
import api from "@/lib/api";
import { Sidebar } from "@/components/Sidebar";
import { ProtectedLayout } from "@/components/ProtectedLayout";
import { DashboardSummary } from "@/lib/appTypes";
import { ChartPanel } from "@/components/ChartPanel";

export default function AdminAnalyticsPage() {
  const [analytics, setAnalytics] = useState<DashboardSummary | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      try {
        const response = await api.get("/analytics/dashboard");
        setAnalytics(response.data);
      } catch {
        setAnalytics(null);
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
              <p className="text-sm uppercase tracking-[0.3em] text-ice">Analytics studio</p>
              <h1 className="mt-3 text-3xl font-semibold text-white">Department load and crowd trends</h1>
              <p className="mt-4 text-sm text-slate-400">Access consolidated analytics for occupancy, waiting times, and operational load.</p>
            </div>
            <div className="grid gap-6 lg:grid-cols-2">
              <div className="rounded-3xl border border-white/10 bg-black/50 p-6 shadow-panel text-slate-300">
                <p className="text-sm uppercase tracking-[0.3em] text-ice">Average wait</p>
                <p className="mt-3 text-4xl font-semibold text-white">{analytics?.average_wait ?? "—"} min</p>
                <p className="mt-2 text-sm text-slate-400">Across active departments.</p>
              </div>
              <div className="rounded-3xl border border-white/10 bg-black/50 p-6 shadow-panel text-slate-300">
                <p className="text-sm uppercase tracking-[0.3em] text-ice">Occupancy rate</p>
                <p className="mt-3 text-4xl font-semibold text-white">{analytics?.occupancy_rate ?? "—"}%</p>
                <p className="mt-2 text-sm text-slate-400">Hospital-wide capacity estimate.</p>
              </div>
            </div>
            <ChartPanel
              title="Department load"
              data={
                analytics?.department_load.map((item) => ({
                  name: item.department_name,
                  value: item.active_queue,
                })) ?? []
              }
            />
          </section>
        </div>
      </div>
    </ProtectedLayout>
  );
}
