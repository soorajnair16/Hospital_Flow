"use client";

import { ShieldAlert, Wifi, WifiOff } from "lucide-react";

import { useLiveDashboard } from "@/hooks/useLiveDashboard";
import { AlertsPanel } from "@/components/AlertsPanel";
import { DeviceStatusTable } from "@/components/DeviceStatusTable";
import { HospitalMap } from "@/components/HospitalMap";
import { MaintenancePanel } from "@/components/MaintenancePanel";
import { MetricCards } from "@/components/MetricCards";
import { RiskChart } from "@/components/RiskChart";

function connectionBadge(state: "connecting" | "live" | "degraded") {
  if (state === "live") {
    return {
      label: "WebSocket live",
      className: "bg-mint/15 text-mint ring-1 ring-mint/35",
      Icon: Wifi
    };
  }

  if (state === "degraded") {
    return {
      label: "Fallback data",
      className: "bg-amber/15 text-amber ring-1 ring-amber/35",
      Icon: WifiOff
    };
  }

  return {
    label: "Connecting",
    className: "bg-ice/15 text-ice ring-1 ring-ice/30",
    Icon: ShieldAlert
  };
}

export function DashboardShell() {
  const { snapshot, connectionState, lastMessageAt } = useLiveDashboard();
  const badge = connectionBadge(connectionState);
  const BadgeIcon = badge.Icon;

  return (
    <main className="min-h-screen">
      <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8 lg:py-10">
        <section className="panel overflow-hidden p-6 lg:p-8">
          <div className="grid gap-8 lg:grid-cols-[1.4fr_0.9fr]">
            <div>
              <p className="text-sm uppercase tracking-[0.32em] text-ice/80">
                Operational Visibility + Cybersecurity
              </p>
              <h1 className="section-title mt-3 max-w-3xl text-4xl font-semibold leading-tight text-white lg:text-5xl">
                One command center for biomedical uptime, hospital IT, and early
                cyber risk detection.
              </h1>
              <p className="text-balance mt-4 max-w-2xl text-base text-slate-300">
                Built for clinical engineering, SOC, and infrastructure teams that
                need shared awareness across ventilators, PACS, nurse stations,
                network segments, and maintenance events.
              </p>
            </div>

            <div className="rounded-[28px] border border-white/10 bg-slate-950/45 p-5">
              <div className="flex items-center justify-between">
                <p className="text-sm uppercase tracking-[0.24em] text-slate-400">
                  Mission status
                </p>
                <span
                  className={`inline-flex items-center gap-2 rounded-full px-3 py-1 text-sm ${badge.className}`}
                >
                  <BadgeIcon className="h-4 w-4" />
                  {badge.label}
                </span>
              </div>

              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                <div className="rounded-2xl bg-white/5 p-4">
                  <p className="text-sm text-slate-400">Biomedical / IT / Network</p>
                  <p className="mt-2 text-2xl font-semibold text-white">
                    {snapshot.overview.biomedical_assets} / {snapshot.overview.it_assets} /{" "}
                    {snapshot.overview.network_assets}
                  </p>
                </div>
                <div className="rounded-2xl bg-white/5 p-4">
                  <p className="text-sm text-slate-400">Last telemetry update</p>
                  <p className="mt-2 text-2xl font-semibold text-white">
                    {new Date(lastMessageAt).toLocaleTimeString()}
                  </p>
                </div>
              </div>

              <div className="mt-4 rounded-2xl bg-gradient-to-r from-mint/10 via-ice/10 to-transparent p-4 ring-1 ring-white/10">
                <p className="text-sm text-slate-300">
                  Phase 1 MVP is ready for live demos with real-time monitoring,
                  alerting, and a hospital map. The service boundaries are already
                  prepared for Phase 2 analytics and cybersecurity expansion.
                </p>
              </div>
            </div>
          </div>
        </section>

        <MetricCards overview={snapshot.overview} />

        <div className="mt-6 grid gap-6 xl:grid-cols-[1.45fr_0.95fr]">
          <HospitalMap zones={snapshot.zones} devices={snapshot.devices} />
          <div className="space-y-6">
            <AlertsPanel alerts={snapshot.alerts} />
            <MaintenancePanel maintenance={snapshot.maintenance} />
          </div>
        </div>

        <div className="mt-6 grid gap-6 xl:grid-cols-[1.15fr_0.85fr]">
          <RiskChart devices={snapshot.devices} />

          <section className="panel p-6">
            <p className="text-sm uppercase tracking-[0.24em] text-ice/80">
              Network + Cyber
            </p>
            <h2 className="section-title mt-2 text-2xl font-semibold text-white">
              Segments under watch
            </h2>

            <div className="mt-5 space-y-3">
              {snapshot.network.map(item => (
                <article
                  key={item.vlan}
                  className="rounded-[22px] border border-white/10 bg-slate-950/40 p-4"
                >
                  <div className="flex items-center justify-between gap-4">
                    <div>
                      <p className="font-medium text-white">{item.segment}</p>
                      <p className="text-sm text-slate-400">{item.vlan}</p>
                    </div>
                    <span className="rounded-full bg-white/5 px-3 py-1 text-sm text-slate-200">
                      {item.bandwidth_mbps} Mbps
                    </span>
                  </div>
                  <p className="mt-3 text-sm text-slate-300">{item.anomaly_summary}</p>
                  <div className="mt-3 flex flex-wrap gap-2 text-xs text-slate-300">
                    <span className="rounded-full bg-white/5 px-3 py-1">
                      {item.device_count} devices
                    </span>
                    <span className="rounded-full bg-white/5 px-3 py-1">
                      {item.rogue_devices_detected} rogue suspects
                    </span>
                    <span className="rounded-full bg-white/5 px-3 py-1">
                      Exposed ports:{" "}
                      {item.exposed_ports.length
                        ? item.exposed_ports.join(", ")
                        : "none"}
                    </span>
                  </div>
                </article>
              ))}
            </div>
          </section>
        </div>

        <div className="mt-6">
          <DeviceStatusTable devices={snapshot.devices} />
        </div>
      </div>
    </main>
  );
}
