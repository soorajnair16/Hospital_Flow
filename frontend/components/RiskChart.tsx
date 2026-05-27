"use client";

import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis
} from "recharts";

import { DeviceRecord } from "@/lib/types";

export function RiskChart({ devices }: { devices: DeviceRecord[] }) {
  const chartData = [...devices]
    .sort((left, right) => right.failure_probability - left.failure_probability)
    .slice(0, 6)
    .map(device => ({
      name: device.name.replace(/(Machine|Monitor|Console|Server|Switch|Firewall)/g, "").trim(),
      risk: Math.round(device.failure_probability * 100),
      cyber: Math.round(device.metrics.suspicious_activity_score)
    }));

  return (
    <section className="panel p-6">
      <p className="text-sm uppercase tracking-[0.24em] text-ice/80">
        AI Analytics
      </p>
      <h2 className="section-title mt-2 text-2xl font-semibold text-white">
        Failure and cyber risk
      </h2>
      <p className="mt-2 max-w-2xl text-sm text-slate-300">
        Devices with the highest combined predictive maintenance and endpoint anomaly
        pressure.
      </p>

      <div className="mt-6 h-[320px]">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={chartData}>
            <CartesianGrid stroke="rgba(255,255,255,0.08)" vertical={false} />
            <XAxis dataKey="name" stroke="#96a9b5" tickLine={false} axisLine={false} />
            <YAxis stroke="#96a9b5" tickLine={false} axisLine={false} />
            <Tooltip
              contentStyle={{
                backgroundColor: "#0d1a24",
                border: "1px solid rgba(255,255,255,0.12)",
                borderRadius: "16px"
              }}
            />
            <Bar dataKey="risk" fill="#39d6ab" radius={[8, 8, 0, 0]} />
            <Bar dataKey="cyber" fill="#f5b84f" radius={[8, 8, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </section>
  );
}

