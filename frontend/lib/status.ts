import { AlertSeverity, DeviceStatus } from "@/lib/types";

export const statusClasses: Record<DeviceStatus, string> = {
  green: "bg-mint/15 text-mint ring-1 ring-mint/35",
  yellow: "bg-amber/15 text-amber ring-1 ring-amber/35",
  red: "bg-coral/15 text-coral ring-1 ring-coral/35",
  offline: "bg-white/10 text-slate-200 ring-1 ring-white/15"
};

export const severityClasses: Record<AlertSeverity, string> = {
  info: "bg-ice/15 text-ice ring-1 ring-ice/30",
  warning: "bg-amber/15 text-amber ring-1 ring-amber/35",
  critical: "bg-coral/15 text-coral ring-1 ring-coral/35"
};

export function humanizeStatus(status: DeviceStatus): string {
  return status === "offline" ? "Offline" : status.charAt(0).toUpperCase() + status.slice(1);
}

