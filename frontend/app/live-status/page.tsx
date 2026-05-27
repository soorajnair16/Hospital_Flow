"use client";

import { useEffect, useState } from "react";
import api from "@/lib/api";
import { ProtectedLayout } from "@/components/ProtectedLayout";
import { QueueStatus } from "@/lib/appTypes";

export default function LiveStatusPage() {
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
      <main className="min-h-screen px-4 py-10 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-6xl space-y-6">
          <div className="rounded-[32px] border border-white/10 bg-white/5 p-8 shadow-panel">
            <h1 className="text-3xl font-semibold text-white">Live hospital status</h1>
            <p className="mt-2 text-sm text-slate-400">Track queue movement, token progression and department congestion in real time.</p>
          </div>
          {loading ? (
            <div className="rounded-[32px] border border-white/10 bg-white/5 p-8 shadow-panel text-slate-300">Loading live queue status…</div>
          ) : (
            <div className="grid gap-6 lg:grid-cols-2">
              {queueData.map((queue) => (
                <div key={queue.department_id} className="rounded-3xl border border-white/10 bg-black/50 p-6 shadow-panel">
                  <h2 className="text-xl font-semibold text-white">{queue.department_name}</h2>
                  <p className="mt-2 text-sm text-slate-400">Current token: {queue.current_token}</p>
                  <div className="mt-5 space-y-2 text-sm text-slate-300">
                    <p>Queued count: {queue.queued_count}</p>
                    <p>Average wait: {Math.ceil(queue.average_wait_seconds / 60)} min</p>
                    <p>Priority buffer: {queue.priority_buffer}</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </main>
    </ProtectedLayout>
  );
}
