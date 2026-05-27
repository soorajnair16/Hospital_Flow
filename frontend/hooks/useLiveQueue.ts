"use client";

import { useEffect, useState } from "react";
import api from "@/lib/api";
import type { LiveQueueResponse, DashboardSummary } from "@/lib/appTypes";

export function useLiveQueue() {
  const [queueData, setQueueData] = useState<LiveQueueResponse | null>(null);
  const [analytics, setAnalytics] = useState<DashboardSummary | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      try {
        const [queueRes, analyticsRes] = await Promise.all([
          api.get("/queues/live"),
          api.get("/analytics/dashboard"),
        ]);
        setQueueData(queueRes.data);
        setAnalytics(analyticsRes.data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, []);

  return { queueData, analytics, loading };
}
