"use client";

import { useEffect, useState } from "react";
import api from "@/lib/api";
import { Sidebar } from "@/components/Sidebar";
import { ProtectedLayout } from "@/components/ProtectedLayout";
import { QueueStatus } from "@/lib/appTypes";

export default function AdminQueuesPage() {
  const [queueData, setQueueData] = useState<QueueStatus[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      try {
        const response = await api.get("/queues/live");
        setQueueData(response.data.queues ?? []);
      } catch {
        setQueueData([]);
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
              <p className="text-sm uppercase tracking-[0.3em] text-ice">Live queue operations</p>
              <h1 className="mt-3 text-3xl font-semibold text-white">Queue control dashboard</h1>
              <p className="mt-4 text-sm text-slate-400">Visualize active tokens, current load and priority routing across hospital departments.</p>
            </div>
            {loading ? (
              <div className="rounded-[32px] border border-white/10 bg-white/5 p-8 shadow-panel text-slate-300">Fetching live queue data…</div>
            ) : (
              <div className="grid gap-6">
                {queueData.map((queue) => (
                  <div key={queue.department_id} className="rounded-3xl border border-white/10 bg-black/50 p-6 shadow-panel">
                    <div className="flex items-center justify-between gap-4">
                      <div>
                        <p className="text-sm uppercase tracking-[0.3em] text-ice">{queue.department_name}</p>
                        <p className="mt-2 text-2xl font-semibold text-white">Token {queue.current_token}</p>
                      </div>
                      <span className="rounded-full bg-mint/10 px-4 py-2 text-sm font-semibold text-mint">Queue {queue.queued_count}</span>
                    </div>
                    <div className="mt-5 grid gap-4 sm:grid-cols-3">
                      <div className="rounded-3xl bg-white/5 p-4 text-sm text-slate-300">
                        <p className="text-xs uppercase tracking-[0.3em] text-slate-500">Active wait</p>
                        <p className="mt-2 text-lg text-white">{Math.ceil(queue.average_wait_seconds / 60)} min</p>
                      </div>
                      <div className="rounded-3xl bg-white/5 p-4 text-sm text-slate-300">
                        <p className="text-xs uppercase tracking-[0.3em] text-slate-500">Priority boost</p>
                        <p className="mt-2 text-lg text-white">{queue.priority_buffer}</p>
                      </div>
                      <div className="rounded-3xl bg-white/5 p-4 text-sm text-slate-300">
                        <p className="text-xs uppercase tracking-[0.3em] text-slate-500">Updated</p>
                        <p className="mt-2 text-lg text-white">{new Date(queue.updated_at).toLocaleTimeString()}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>
        </div>
      </div>
    </ProtectedLayout>
  );
}
