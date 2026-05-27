"use client";

import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip } from "recharts";

interface ChartPanelProps {
  title: string;
  data: Array<{ name: string; value: number }>;
}

export function ChartPanel({ title, data }: ChartPanelProps) {
  return (
    <div className="rounded-3xl border border-white/10 bg-white/5 p-6 shadow-panel">
      <div className="flex items-center justify-between gap-3">
        <div>
          <p className="text-sm uppercase tracking-[0.3em] text-ice">{title}</p>
          <h3 className="mt-2 text-xl font-semibold text-white">Trends</h3>
        </div>
      </div>
      <div className="mt-6 h-64">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
            <defs>
              <linearGradient id="gradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#39d6ab" stopOpacity={0.45} />
                <stop offset="95%" stopColor="#39d6ab" stopOpacity={0.05} />
              </linearGradient>
            </defs>
            <XAxis dataKey="name" tick={{ fill: "#94a7b6" }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fill: "#94a7b6" }} axisLine={false} tickLine={false} />
            <Tooltip contentStyle={{ background: "#030b10", border: "1px solid rgba(255,255,255,0.08)" }} />
            <Area type="monotone" dataKey="value" stroke="#39d6ab" fill="url(#gradient)" strokeWidth={3} />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
