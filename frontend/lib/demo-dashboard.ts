import { DashboardSnapshot } from "@/lib/types";

export const demoDashboard: DashboardSnapshot = {
  overview: {
    total_assets: 11,
    online_assets: 10,
    critical_assets: 2,
    warning_assets: 2,
    biomedical_assets: 5,
    it_assets: 4,
    network_assets: 2,
    active_alerts: 6,
    last_updated: "2026-05-15T07:05:00Z"
  },
  zones: [
    {
      zone_id: "admin",
      label: "Admin",
      floor: "Floor 2",
      status: "offline",
      device_count: 2,
      healthy_count: 1,
      warning_count: 0,
      critical_count: 1
    },
    {
      zone_id: "dialysis",
      label: "Dialysis",
      floor: "Floor 2",
      status: "red",
      device_count: 1,
      healthy_count: 0,
      warning_count: 0,
      critical_count: 1
    },
    {
      zone_id: "emergency",
      label: "Emergency",
      floor: "Floor 1",
      status: "green",
      device_count: 1,
      healthy_count: 1,
      warning_count: 0,
      critical_count: 0
    },
    {
      zone_id: "icu",
      label: "ICU",
      floor: "Floor 3",
      status: "yellow",
      device_count: 2,
      healthy_count: 1,
      warning_count: 1,
      critical_count: 0
    },
    {
      zone_id: "radiology",
      label: "Radiology",
      floor: "Floor 2",
      status: "yellow",
      device_count: 2,
      healthy_count: 1,
      warning_count: 1,
      critical_count: 0
    },
    {
      zone_id: "core-network",
      label: "Core Network",
      floor: "Floor 0",
      status: "green",
      device_count: 2,
      healthy_count: 2,
      warning_count: 0,
      critical_count: 0
    }
  ],
  devices: [
    {
      asset_id: "bio-icu-vent-01",
      name: "ICU Ventilator 01",
      category: "biomedical",
      device_type: "Ventilator",
      manufacturer: "Drager",
      model: "Evita V600",
      ip_address: "10.20.10.21",
      mac_address: "00:1A:C2:7B:00:01",
      vlan: "VLAN-ICU-10",
      firmware_version: "4.1.2",
      patch_status: "validated",
      calibration_due_at: "2026-06-02T07:05:00Z",
      status: "green",
      online: true,
      last_seen: "2026-05-15T07:05:00Z",
      failure_probability: 0.18,
      metrics: {
        cpu_usage: 33,
        memory_usage: 41,
        temperature_c: 37.4,
        battery_percent: 96,
        network_latency_ms: 8,
        bandwidth_mbps: 4.5,
        packet_loss_pct: 0.1,
        suspicious_activity_score: 5
      },
      location: {
        building: "North Tower",
        floor: "Floor 3",
        zone: "ICU",
        room: "ICU-01",
        x: 18,
        y: 35
      },
      tags: ["critical-care", "ventilation"]
    },
    {
      asset_id: "bio-icu-monitor-02",
      name: "ICU Patient Monitor 02",
      category: "biomedical",
      device_type: "Patient Monitor",
      manufacturer: "Philips",
      model: "IntelliVue MX800",
      ip_address: "10.20.10.22",
      mac_address: "00:1A:C2:7B:00:02",
      vlan: "VLAN-ICU-10",
      firmware_version: "2.9.0",
      patch_status: "pending validation",
      calibration_due_at: "2026-05-19T07:05:00Z",
      status: "yellow",
      online: true,
      last_seen: "2026-05-15T07:05:00Z",
      failure_probability: 0.62,
      metrics: {
        cpu_usage: 48,
        memory_usage: 58,
        temperature_c: 39.1,
        battery_percent: 73,
        network_latency_ms: 18,
        bandwidth_mbps: 3.1,
        packet_loss_pct: 2.2,
        suspicious_activity_score: 18
      },
      location: {
        building: "North Tower",
        floor: "Floor 3",
        zone: "ICU",
        room: "ICU-02",
        x: 26,
        y: 42
      },
      tags: ["critical-care", "telemetry"]
    },
    {
      asset_id: "bio-dialysis-03",
      name: "Dialysis Machine 03",
      category: "biomedical",
      device_type: "Dialysis Machine",
      manufacturer: "Fresenius",
      model: "5008S",
      ip_address: "10.20.30.33",
      mac_address: "00:1A:C2:7B:00:33",
      vlan: "VLAN-DIALYSIS-30",
      firmware_version: "1.8.3",
      patch_status: "outdated",
      calibration_due_at: "2026-05-13T07:05:00Z",
      status: "red",
      online: true,
      last_seen: "2026-05-15T07:00:00Z",
      failure_probability: 0.87,
      metrics: {
        cpu_usage: 78,
        memory_usage: 81,
        temperature_c: 46,
        battery_percent: 51,
        network_latency_ms: 84,
        bandwidth_mbps: 0.9,
        packet_loss_pct: 7.5,
        suspicious_activity_score: 42
      },
      location: {
        building: "South Wing",
        floor: "Floor 2",
        zone: "Dialysis",
        room: "DIA-03",
        x: 78,
        y: 66
      },
      tags: ["renal", "service-due"]
    },
    {
      asset_id: "it-rad-pacs-01",
      name: "PACS Server 01",
      category: "it",
      device_type: "PACS Server",
      manufacturer: "Dell",
      model: "PowerEdge R760",
      ip_address: "10.30.10.10",
      mac_address: "00:1B:D3:8C:10:10",
      vlan: "VLAN-RAD-50",
      firmware_version: "2025.11",
      patch_status: "current",
      calibration_due_at: null,
      status: "green",
      online: true,
      last_seen: "2026-05-15T07:05:00Z",
      failure_probability: 0.21,
      metrics: {
        cpu_usage: 53,
        memory_usage: 67,
        temperature_c: 41.3,
        battery_percent: null,
        network_latency_ms: 6,
        bandwidth_mbps: 162,
        packet_loss_pct: 0,
        suspicious_activity_score: 9
      },
      location: {
        building: "Radiology Annex",
        floor: "Floor 2",
        zone: "Radiology",
        room: "PACS-RM",
        x: 48,
        y: 24
      },
      tags: ["imaging", "server"]
    },
    {
      asset_id: "it-rad-console-02",
      name: "CT Console 02",
      category: "it",
      device_type: "Radiology Workstation",
      manufacturer: "Siemens",
      model: "syngo.via",
      ip_address: "10.30.10.21",
      mac_address: "00:1B:D3:8C:10:21",
      vlan: "VLAN-RAD-50",
      firmware_version: "2025.4",
      patch_status: "pending reboot",
      calibration_due_at: null,
      status: "yellow",
      online: true,
      last_seen: "2026-05-15T07:05:00Z",
      failure_probability: 0.58,
      metrics: {
        cpu_usage: 69,
        memory_usage: 72,
        temperature_c: 43.2,
        battery_percent: null,
        network_latency_ms: 19,
        bandwidth_mbps: 74,
        packet_loss_pct: 1.7,
        suspicious_activity_score: 24
      },
      location: {
        building: "Radiology Annex",
        floor: "Floor 2",
        zone: "Radiology",
        room: "CT-CTRL-2",
        x: 41,
        y: 18
      },
      tags: ["radiology", "patch-pending"]
    },
    {
      asset_id: "it-admin-printer-02",
      name: "Ward Printer 02",
      category: "it",
      device_type: "Printer",
      manufacturer: "Brother",
      model: "HL-L6400DW",
      ip_address: "10.40.10.52",
      mac_address: "00:1B:D3:8C:40:52",
      vlan: "VLAN-ADMIN-60",
      firmware_version: "1.3.9",
      patch_status: "stale",
      calibration_due_at: null,
      status: "offline",
      online: false,
      last_seen: "2026-05-15T06:34:00Z",
      failure_probability: 0.64,
      metrics: {
        cpu_usage: 0,
        memory_usage: 0,
        temperature_c: 0,
        battery_percent: null,
        network_latency_ms: 0,
        bandwidth_mbps: 0,
        packet_loss_pct: 100,
        suspicious_activity_score: 2
      },
      location: {
        building: "North Tower",
        floor: "Floor 2",
        zone: "Admin",
        room: "WARD-2-PRN",
        x: 28,
        y: 8
      },
      tags: ["supporting-system", "offline"]
    },
    {
      asset_id: "net-core-switch-02",
      name: "Core Switch 02",
      category: "network",
      device_type: "Switch",
      manufacturer: "Cisco",
      model: "Catalyst 9500",
      ip_address: "10.50.0.2",
      mac_address: "00:2C:E4:9D:50:02",
      vlan: "CORE-NET",
      firmware_version: "17.12.4",
      patch_status: "current",
      calibration_due_at: null,
      status: "green",
      online: true,
      last_seen: "2026-05-15T07:05:00Z",
      failure_probability: 0.14,
      metrics: {
        cpu_usage: 36,
        memory_usage: 47,
        temperature_c: 40.8,
        battery_percent: null,
        network_latency_ms: 2,
        bandwidth_mbps: 410,
        packet_loss_pct: 0,
        suspicious_activity_score: 11
      },
      location: {
        building: "Data Center",
        floor: "Floor 0",
        zone: "Core Network",
        room: "NET-02",
        x: 85,
        y: 12
      },
      tags: ["network", "backbone"]
    },
    {
      asset_id: "net-edge-firewall-01",
      name: "Perimeter Firewall 01",
      category: "network",
      device_type: "Firewall",
      manufacturer: "Palo Alto",
      model: "PA-3410",
      ip_address: "10.50.0.10",
      mac_address: "00:2C:E4:9D:50:10",
      vlan: "CORE-NET",
      firmware_version: "11.2.1",
      patch_status: "current",
      calibration_due_at: null,
      status: "green",
      online: true,
      last_seen: "2026-05-15T07:05:00Z",
      failure_probability: 0.19,
      metrics: {
        cpu_usage: 51,
        memory_usage: 62,
        temperature_c: 42.1,
        battery_percent: null,
        network_latency_ms: 3,
        bandwidth_mbps: 225,
        packet_loss_pct: 0.1,
        suspicious_activity_score: 17
      },
      location: {
        building: "Data Center",
        floor: "Floor 0",
        zone: "Core Network",
        room: "FW-01",
        x: 91,
        y: 19
      },
      tags: ["security", "egress"]
    }
  ],
  alerts: [
    {
      alert_id: "ALERT-bio-dialysis-03-status",
      asset_id: "bio-dialysis-03",
      severity: "critical",
      title: "Red asset detected",
      summary: "Dialysis Machine 03 is red in Dialysis.",
      status: "open",
      created_at: "2026-05-15T07:05:00Z",
      recommendation: "Dispatch biomedical or IT support immediately."
    },
    {
      alert_id: "ALERT-bio-dialysis-03-predictive",
      asset_id: "bio-dialysis-03",
      severity: "critical",
      title: "High failure probability",
      summary: "Dialysis Machine 03 shows a predicted failure probability of 87%.",
      status: "open",
      created_at: "2026-05-15T07:05:00Z",
      recommendation: "Prioritize maintenance and review telemetry trend."
    },
    {
      alert_id: "ALERT-it-admin-printer-02-status",
      asset_id: "it-admin-printer-02",
      severity: "critical",
      title: "Offline asset detected",
      summary: "Ward Printer 02 has not checked in for more than 30 minutes.",
      status: "open",
      created_at: "2026-05-15T07:05:00Z",
      recommendation: "Verify power, network link, and clinical dependency."
    },
    {
      alert_id: "ALERT-bio-icu-monitor-02-warning",
      asset_id: "bio-icu-monitor-02",
      severity: "warning",
      title: "Elevated device risk",
      summary: "ICU Patient Monitor 02 is degraded with rising latency or maintenance risk.",
      status: "open",
      created_at: "2026-05-15T07:05:00Z",
      recommendation: "Monitor closely and prepare planned intervention."
    },
    {
      alert_id: "ALERT-it-rad-console-02-warning",
      asset_id: "it-rad-console-02",
      severity: "warning",
      title: "Elevated device risk",
      summary: "CT Console 02 is degraded with rising latency or maintenance risk.",
      status: "open",
      created_at: "2026-05-15T07:05:00Z",
      recommendation: "Monitor closely and prepare planned intervention."
    },
    {
      alert_id: "ALERT-bio-dialysis-03-cyber",
      asset_id: "bio-dialysis-03",
      severity: "warning",
      title: "Suspicious endpoint behavior",
      summary: "Dialysis Machine 03 has elevated cyber anomaly indicators.",
      status: "open",
      created_at: "2026-05-15T07:05:00Z",
      recommendation: "Review process activity, USB events, and SMB traffic."
    }
  ],
  maintenance: [
    {
      work_order_id: "WO-24001",
      asset_id: "bio-icu-monitor-02",
      device_name: "ICU Patient Monitor 02",
      owner_team: "Biomedical Engineering",
      next_service_at: "2026-05-19T07:05:00Z",
      last_completed_at: "2025-11-24T07:05:00Z",
      status: "scheduled",
      notes: "Calibration due soon and network jitter elevated."
    },
    {
      work_order_id: "WO-24002",
      asset_id: "bio-dialysis-03",
      device_name: "Dialysis Machine 03",
      owner_team: "Biomedical Engineering",
      next_service_at: "2026-05-15T13:05:00Z",
      last_completed_at: "2025-10-29T07:05:00Z",
      status: "urgent",
      notes: "Immediate inspection recommended due to elevated temperature and expired calibration."
    }
  ],
  anomalies: [
    {
      asset_id: "bio-dialysis-03",
      score: 87,
      summary: "Predictive maintenance model flags imminent service risk.",
      recommended_action: "Schedule high-priority preventive maintenance."
    },
    {
      asset_id: "it-rad-console-02",
      score: 58,
      summary: "Elevated telemetry deviation detected.",
      recommended_action: "Review device telemetry and recent network behavior."
    },
    {
      asset_id: "bio-icu-monitor-02",
      score: 62,
      summary: "Elevated telemetry deviation detected.",
      recommended_action: "Review device telemetry and recent network behavior."
    }
  ],
  network: [
    {
      segment: "Radiology",
      vlan: "VLAN-RAD-50",
      device_count: 2,
      bandwidth_mbps: 236,
      rogue_devices_detected: 0,
      exposed_ports: [104, 11112],
      anomaly_summary: "High throughput observed, consistent with imaging or backbone traffic."
    },
    {
      segment: "Core Network",
      vlan: "CORE-NET",
      device_count: 2,
      bandwidth_mbps: 635,
      rogue_devices_detected: 0,
      exposed_ports: [22, 443],
      anomaly_summary: "High throughput observed, consistent with imaging or backbone traffic."
    },
    {
      segment: "Dialysis",
      vlan: "VLAN-DIALYSIS-30",
      device_count: 1,
      bandwidth_mbps: 0.9,
      rogue_devices_detected: 1,
      exposed_ports: [],
      anomaly_summary: "Potential rogue or compromised endpoint requires review."
    }
  ],
  generated_at: "2026-05-15T07:05:00Z"
};

