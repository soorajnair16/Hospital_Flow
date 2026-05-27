"use client";

import { useEffect, useState } from "react";

import { demoDashboard } from "@/lib/demo-dashboard";
import { DashboardSnapshot } from "@/lib/types";

const apiBaseUrl =
  process.env.NEXT_PUBLIC_API_BASE_URL ?? "http://127.0.0.1:8000";
const wsUrl = process.env.NEXT_PUBLIC_WS_URL ?? "ws://127.0.0.1:8000/ws/live";

type ConnectionState = "connecting" | "live" | "degraded";

export function useLiveDashboard() {
  const [snapshot, setSnapshot] = useState<DashboardSnapshot>(demoDashboard);
  const [connectionState, setConnectionState] =
    useState<ConnectionState>("connecting");
  const [lastMessageAt, setLastMessageAt] = useState<string>(
    demoDashboard.generated_at
  );

  useEffect(() => {
    const controller = new AbortController();

    async function loadInitialSnapshot() {
      try {
        const response = await fetch(`${apiBaseUrl}/api/dashboard`, {
          cache: "no-store",
          signal: controller.signal
        });

        if (!response.ok) {
          throw new Error("Unable to load dashboard snapshot");
        }

        const data = (await response.json()) as DashboardSnapshot;
        setSnapshot(data);
        setLastMessageAt(data.generated_at);
      } catch {
        setConnectionState("degraded");
      }
    }

    loadInitialSnapshot();
    return () => controller.abort();
  }, []);

  useEffect(() => {
    const socket = new WebSocket(wsUrl);

    socket.onopen = () => {
      setConnectionState("live");
    };

    socket.onmessage = event => {
      const data = JSON.parse(event.data) as DashboardSnapshot;
      setSnapshot(data);
      setLastMessageAt(data.generated_at);
      setConnectionState("live");
    };

    socket.onerror = () => {
      setConnectionState("degraded");
    };

    socket.onclose = () => {
      setConnectionState("degraded");
    };

    return () => {
      socket.close();
    };
  }, []);

  return {
    snapshot,
    connectionState,
    lastMessageAt
  };
}

