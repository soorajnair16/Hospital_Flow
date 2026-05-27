export type DeviceStatus = "green" | "yellow" | "red" | "offline";
export type AssetCategory = "biomedical" | "it" | "network";
export type AlertSeverity = "info" | "warning" | "critical";

export interface AssetLocation {
  building: string;
  floor: string;
  zone: string;
  room: string;
  x: number;
  y: number;
}

export interface DeviceMetrics {
  cpu_usage: number;
  memory_usage: number;
  temperature_c: number;
  battery_percent: number | null;
  network_latency_ms: number;
  bandwidth_mbps: number;
  packet_loss_pct: number;
  suspicious_activity_score: number;
}

export interface DeviceRecord {
  asset_id: string;
  name: string;
  category: AssetCategory;
  device_type: string;
  manufacturer: string;
  model: string;
  ip_address: string;
  mac_address: string;
  vlan: string;
  firmware_version: string;
  patch_status: string;
  calibration_due_at: string | null;
  status: DeviceStatus;
  online: boolean;
  last_seen: string;
  failure_probability: number;
  metrics: DeviceMetrics;
  location: AssetLocation;
  tags: string[];
}

export interface AlertRecord {
  alert_id: string;
  asset_id: string;
  severity: AlertSeverity;
  title: string;
  summary: string;
  status: string;
  created_at: string;
  recommendation: string;
}

export interface HospitalZone {
  zone_id: string;
  label: string;
  floor: string;
  status: DeviceStatus;
  device_count: number;
  healthy_count: number;
  warning_count: number;
  critical_count: number;
}

export interface HospitalOverview {
  total_assets: number;
  online_assets: number;
  critical_assets: number;
  warning_assets: number;
  biomedical_assets: number;
  it_assets: number;
  network_assets: number;
  active_alerts: number;
  last_updated: string;
}

export interface NetworkInsight {
  segment: string;
  vlan: string;
  device_count: number;
  bandwidth_mbps: number;
  rogue_devices_detected: number;
  exposed_ports: number[];
  anomaly_summary: string;
}

export interface MaintenanceWindow {
  work_order_id: string;
  asset_id: string;
  device_name: string;
  owner_team: string;
  next_service_at: string;
  last_completed_at: string | null;
  status: string;
  notes: string;
}

export interface AnomalyInsight {
  asset_id: string;
  score: number;
  summary: string;
  recommended_action: string;
}

export interface DashboardSnapshot {
  overview: HospitalOverview;
  zones: HospitalZone[];
  devices: DeviceRecord[];
  alerts: AlertRecord[];
  maintenance: MaintenanceWindow[];
  anomalies: AnomalyInsight[];
  network: NetworkInsight[];
  generated_at: string;
}

