from __future__ import annotations

import asyncio
import random
from collections import defaultdict
from copy import deepcopy
from datetime import UTC, datetime, timedelta

from services.shared.models import (
    AlertRecord,
    AlertSeverity,
    AnomalyInsight,
    AssetCategory,
    AssetLocation,
    DashboardSnapshot,
    DeviceMetrics,
    DeviceRecord,
    DeviceStatus,
    HospitalOverview,
    HospitalZone,
    MaintenanceLogEntry,
    MaintenanceWindow,
    NetworkInsight,
    TelemetryIngestResponse,
    TelemetryPayload,
)


def utcnow() -> datetime:
    return datetime.now(UTC)


def status_rank(status: DeviceStatus) -> int:
    return {
        DeviceStatus.GREEN: 0,
        DeviceStatus.YELLOW: 1,
        DeviceStatus.RED: 2,
        DeviceStatus.OFFLINE: 3,
    }[status]


def parse_category(value: str | AssetCategory | None) -> AssetCategory:
    if isinstance(value, AssetCategory):
        return value

    try:
        return AssetCategory((value or AssetCategory.IT.value).lower())
    except ValueError:
        return AssetCategory.IT


def derive_status(
    reported_status: DeviceStatus,
    online: bool,
    failure_probability: float,
    metrics: DeviceMetrics,
) -> DeviceStatus:
    if not online:
        derived = DeviceStatus.OFFLINE
    elif (
        failure_probability >= 0.82
        or metrics.packet_loss_pct >= 6
        or metrics.temperature_c >= 45
    ):
        derived = DeviceStatus.RED
    elif (
        failure_probability >= 0.5
        or metrics.packet_loss_pct >= 1.5
        or metrics.suspicious_activity_score >= 20
    ):
        derived = DeviceStatus.YELLOW
    else:
        derived = DeviceStatus.GREEN

    return max((reported_status, derived), key=status_rank)


class DemoHospitalState:
    def __init__(self) -> None:
        self._lock = asyncio.Lock()
        self._devices = {device.asset_id: device for device in self._seed_devices()}
        self._maintenance = self._seed_maintenance()
        self._maintenance_logs: list[MaintenanceLogEntry] = []

    def _seed_devices(self) -> list[DeviceRecord]:
        now = utcnow()
        return [
            DeviceRecord(
                asset_id="bio-icu-vent-01",
                name="ICU Ventilator 01",
                category=AssetCategory.BIOMEDICAL,
                device_type="Ventilator",
                manufacturer="Drager",
                model="Evita V600",
                ip_address="10.20.10.21",
                mac_address="00:1A:C2:7B:00:01",
                vlan="VLAN-ICU-10",
                firmware_version="4.1.2",
                patch_status="validated",
                calibration_due_at=now + timedelta(days=18),
                status=DeviceStatus.GREEN,
                last_seen=now,
                failure_probability=0.18,
                metrics=DeviceMetrics(
                    cpu_usage=33,
                    memory_usage=41,
                    temperature_c=37.4,
                    battery_percent=96,
                    network_latency_ms=8,
                    bandwidth_mbps=4.5,
                    packet_loss_pct=0.1,
                    suspicious_activity_score=5,
                ),
                location=AssetLocation(
                    building="North Tower",
                    floor="Floor 3",
                    zone="ICU",
                    room="ICU-01",
                    x=18,
                    y=35,
                ),
                tags=["critical-care", "ventilation"],
            ),
            DeviceRecord(
                asset_id="bio-icu-monitor-02",
                name="ICU Patient Monitor 02",
                category=AssetCategory.BIOMEDICAL,
                device_type="Patient Monitor",
                manufacturer="Philips",
                model="IntelliVue MX800",
                ip_address="10.20.10.22",
                mac_address="00:1A:C2:7B:00:02",
                vlan="VLAN-ICU-10",
                firmware_version="2.9.0",
                patch_status="pending validation",
                calibration_due_at=now + timedelta(days=4),
                status=DeviceStatus.YELLOW,
                last_seen=now,
                failure_probability=0.62,
                metrics=DeviceMetrics(
                    cpu_usage=48,
                    memory_usage=58,
                    temperature_c=39.1,
                    battery_percent=73,
                    network_latency_ms=18,
                    bandwidth_mbps=3.1,
                    packet_loss_pct=2.2,
                    suspicious_activity_score=18,
                ),
                location=AssetLocation(
                    building="North Tower",
                    floor="Floor 3",
                    zone="ICU",
                    room="ICU-02",
                    x=26,
                    y=42,
                ),
                tags=["critical-care", "telemetry"],
            ),
            DeviceRecord(
                asset_id="bio-er-pump-12",
                name="ER Infusion Pump 12",
                category=AssetCategory.BIOMEDICAL,
                device_type="Infusion Pump",
                manufacturer="Baxter",
                model="Sigma Spectrum",
                ip_address="10.20.20.12",
                mac_address="00:1A:C2:7B:00:12",
                vlan="VLAN-ER-20",
                firmware_version="3.7.5",
                patch_status="validated",
                calibration_due_at=now + timedelta(days=26),
                status=DeviceStatus.GREEN,
                last_seen=now,
                failure_probability=0.15,
                metrics=DeviceMetrics(
                    cpu_usage=27,
                    memory_usage=31,
                    temperature_c=34.7,
                    battery_percent=88,
                    network_latency_ms=11,
                    bandwidth_mbps=1.2,
                    packet_loss_pct=0.0,
                    suspicious_activity_score=4,
                ),
                location=AssetLocation(
                    building="North Tower",
                    floor="Floor 1",
                    zone="Emergency",
                    room="ER-Bay-4",
                    x=15,
                    y=72,
                ),
                tags=["emergency", "infusion"],
            ),
            DeviceRecord(
                asset_id="bio-dialysis-03",
                name="Dialysis Machine 03",
                category=AssetCategory.BIOMEDICAL,
                device_type="Dialysis Machine",
                manufacturer="Fresenius",
                model="5008S",
                ip_address="10.20.30.33",
                mac_address="00:1A:C2:7B:00:33",
                vlan="VLAN-DIALYSIS-30",
                firmware_version="1.8.3",
                patch_status="outdated",
                calibration_due_at=now - timedelta(days=2),
                status=DeviceStatus.RED,
                last_seen=now - timedelta(minutes=5),
                failure_probability=0.87,
                metrics=DeviceMetrics(
                    cpu_usage=78,
                    memory_usage=81,
                    temperature_c=46.0,
                    battery_percent=51,
                    network_latency_ms=84,
                    bandwidth_mbps=0.9,
                    packet_loss_pct=7.5,
                    suspicious_activity_score=42,
                ),
                location=AssetLocation(
                    building="South Wing",
                    floor="Floor 2",
                    zone="Dialysis",
                    room="DIA-03",
                    x=78,
                    y=66,
                ),
                tags=["renal", "service-due"],
            ),
            DeviceRecord(
                asset_id="bio-lab-ecg-04",
                name="Cardiac ECG Workstation",
                category=AssetCategory.BIOMEDICAL,
                device_type="ECG Machine",
                manufacturer="GE Healthcare",
                model="MAC 5500",
                ip_address="10.20.40.44",
                mac_address="00:1A:C2:7B:00:44",
                vlan="VLAN-LAB-40",
                firmware_version="5.0.1",
                patch_status="validated",
                calibration_due_at=now + timedelta(days=11),
                status=DeviceStatus.GREEN,
                last_seen=now,
                failure_probability=0.24,
                metrics=DeviceMetrics(
                    cpu_usage=22,
                    memory_usage=29,
                    temperature_c=33.2,
                    battery_percent=None,
                    network_latency_ms=10,
                    bandwidth_mbps=2.0,
                    packet_loss_pct=0.3,
                    suspicious_activity_score=3,
                ),
                location=AssetLocation(
                    building="South Wing",
                    floor="Floor 1",
                    zone="Laboratory",
                    room="LAB-CARD-1",
                    x=63,
                    y=38,
                ),
                tags=["diagnostics"],
            ),
            DeviceRecord(
                asset_id="it-rad-pacs-01",
                name="PACS Server 01",
                category=AssetCategory.IT,
                device_type="PACS Server",
                manufacturer="Dell",
                model="PowerEdge R760",
                ip_address="10.30.10.10",
                mac_address="00:1B:D3:8C:10:10",
                vlan="VLAN-RAD-50",
                firmware_version="2025.11",
                patch_status="current",
                calibration_due_at=None,
                status=DeviceStatus.GREEN,
                last_seen=now,
                failure_probability=0.21,
                metrics=DeviceMetrics(
                    cpu_usage=53,
                    memory_usage=67,
                    temperature_c=41.3,
                    battery_percent=None,
                    network_latency_ms=6,
                    bandwidth_mbps=162.0,
                    packet_loss_pct=0.0,
                    suspicious_activity_score=9,
                ),
                location=AssetLocation(
                    building="Radiology Annex",
                    floor="Floor 2",
                    zone="Radiology",
                    room="PACS-RM",
                    x=48,
                    y=24,
                ),
                tags=["imaging", "server"],
            ),
            DeviceRecord(
                asset_id="it-rad-console-02",
                name="CT Console 02",
                category=AssetCategory.IT,
                device_type="Radiology Workstation",
                manufacturer="Siemens",
                model="syngo.via",
                ip_address="10.30.10.21",
                mac_address="00:1B:D3:8C:10:21",
                vlan="VLAN-RAD-50",
                firmware_version="2025.4",
                patch_status="pending reboot",
                calibration_due_at=None,
                status=DeviceStatus.YELLOW,
                last_seen=now,
                failure_probability=0.58,
                metrics=DeviceMetrics(
                    cpu_usage=69,
                    memory_usage=72,
                    temperature_c=43.2,
                    battery_percent=None,
                    network_latency_ms=19,
                    bandwidth_mbps=74.0,
                    packet_loss_pct=1.7,
                    suspicious_activity_score=24,
                ),
                location=AssetLocation(
                    building="Radiology Annex",
                    floor="Floor 2",
                    zone="Radiology",
                    room="CT-CTRL-2",
                    x=41,
                    y=18,
                ),
                tags=["radiology", "patch-pending"],
            ),
            DeviceRecord(
                asset_id="it-admin-nurse-04",
                name="Nurse Station PC 04",
                category=AssetCategory.IT,
                device_type="Workstation",
                manufacturer="HP",
                model="EliteDesk 800",
                ip_address="10.40.10.44",
                mac_address="00:1B:D3:8C:40:44",
                vlan="VLAN-ADMIN-60",
                firmware_version="Win11-24H2",
                patch_status="current",
                calibration_due_at=None,
                status=DeviceStatus.GREEN,
                last_seen=now,
                failure_probability=0.11,
                metrics=DeviceMetrics(
                    cpu_usage=31,
                    memory_usage=45,
                    temperature_c=36.4,
                    battery_percent=None,
                    network_latency_ms=7,
                    bandwidth_mbps=8.8,
                    packet_loss_pct=0.2,
                    suspicious_activity_score=6,
                ),
                location=AssetLocation(
                    building="North Tower",
                    floor="Floor 2",
                    zone="Admin",
                    room="NS-04",
                    x=22,
                    y=12,
                ),
                tags=["clinical-it"],
            ),
            DeviceRecord(
                asset_id="it-admin-printer-02",
                name="Ward Printer 02",
                category=AssetCategory.IT,
                device_type="Printer",
                manufacturer="Brother",
                model="HL-L6400DW",
                ip_address="10.40.10.52",
                mac_address="00:1B:D3:8C:40:52",
                vlan="VLAN-ADMIN-60",
                firmware_version="1.3.9",
                patch_status="stale",
                calibration_due_at=None,
                status=DeviceStatus.OFFLINE,
                online=False,
                last_seen=now - timedelta(minutes=31),
                failure_probability=0.64,
                metrics=DeviceMetrics(
                    cpu_usage=0,
                    memory_usage=0,
                    temperature_c=0,
                    battery_percent=None,
                    network_latency_ms=0,
                    bandwidth_mbps=0,
                    packet_loss_pct=100,
                    suspicious_activity_score=2,
                ),
                location=AssetLocation(
                    building="North Tower",
                    floor="Floor 2",
                    zone="Admin",
                    room="WARD-2-PRN",
                    x=28,
                    y=8,
                ),
                tags=["supporting-system", "offline"],
            ),
            DeviceRecord(
                asset_id="net-core-switch-02",
                name="Core Switch 02",
                category=AssetCategory.NETWORK,
                device_type="Switch",
                manufacturer="Cisco",
                model="Catalyst 9500",
                ip_address="10.50.0.2",
                mac_address="00:2C:E4:9D:50:02",
                vlan="CORE-NET",
                firmware_version="17.12.4",
                patch_status="current",
                calibration_due_at=None,
                status=DeviceStatus.GREEN,
                last_seen=now,
                failure_probability=0.14,
                metrics=DeviceMetrics(
                    cpu_usage=36,
                    memory_usage=47,
                    temperature_c=40.8,
                    battery_percent=None,
                    network_latency_ms=2,
                    bandwidth_mbps=410.0,
                    packet_loss_pct=0.0,
                    suspicious_activity_score=11,
                ),
                location=AssetLocation(
                    building="Data Center",
                    floor="Floor 0",
                    zone="Core Network",
                    room="NET-02",
                    x=85,
                    y=12,
                ),
                tags=["network", "backbone"],
            ),
            DeviceRecord(
                asset_id="net-edge-firewall-01",
                name="Perimeter Firewall 01",
                category=AssetCategory.NETWORK,
                device_type="Firewall",
                manufacturer="Palo Alto",
                model="PA-3410",
                ip_address="10.50.0.10",
                mac_address="00:2C:E4:9D:50:10",
                vlan="CORE-NET",
                firmware_version="11.2.1",
                patch_status="current",
                calibration_due_at=None,
                status=DeviceStatus.GREEN,
                last_seen=now,
                failure_probability=0.19,
                metrics=DeviceMetrics(
                    cpu_usage=51,
                    memory_usage=62,
                    temperature_c=42.1,
                    battery_percent=None,
                    network_latency_ms=3,
                    bandwidth_mbps=225.0,
                    packet_loss_pct=0.1,
                    suspicious_activity_score=17,
                ),
                location=AssetLocation(
                    building="Data Center",
                    floor="Floor 0",
                    zone="Core Network",
                    room="FW-01",
                    x=91,
                    y=19,
                ),
                tags=["security", "egress"],
            ),
        ]

    def _seed_maintenance(self) -> list[MaintenanceWindow]:
        now = utcnow()
        return [
            MaintenanceWindow(
                work_order_id="WO-24001",
                asset_id="bio-icu-monitor-02",
                device_name="ICU Patient Monitor 02",
                owner_team="Biomedical Engineering",
                next_service_at=now + timedelta(days=4),
                last_completed_at=now - timedelta(days=172),
                status="scheduled",
                notes="Calibration due soon and network jitter elevated.",
            ),
            MaintenanceWindow(
                work_order_id="WO-24002",
                asset_id="bio-dialysis-03",
                device_name="Dialysis Machine 03",
                owner_team="Biomedical Engineering",
                next_service_at=now + timedelta(hours=6),
                last_completed_at=now - timedelta(days=198),
                status="urgent",
                notes="Immediate inspection recommended due to elevated temperature and expired calibration.",
            ),
            MaintenanceWindow(
                work_order_id="WO-24003",
                asset_id="it-rad-console-02",
                device_name="CT Console 02",
                owner_team="Clinical IT",
                next_service_at=now + timedelta(days=1),
                last_completed_at=now - timedelta(days=30),
                status="planned",
                notes="Patch pending reboot outside radiology operating hours.",
            ),
        ]

    def _build_alerts(self, devices: list[DeviceRecord]) -> list[AlertRecord]:
        alerts: list[AlertRecord] = []
        now = utcnow()

        for device in devices:
            if device.status in {DeviceStatus.RED, DeviceStatus.OFFLINE}:
                severity = AlertSeverity.CRITICAL
                summary = (
                    f"{device.name} is {device.status.value} in {device.location.zone}."
                )
                recommendation = "Dispatch biomedical or IT support immediately."
                if device.status == DeviceStatus.OFFLINE:
                    summary = (
                        f"{device.name} has not checked in for more than 30 minutes."
                    )
                    recommendation = "Verify power, network link, and clinical dependency."

                alerts.append(
                    AlertRecord(
                        alert_id=f"ALERT-{device.asset_id}-status",
                        asset_id=device.asset_id,
                        severity=severity,
                        title=f"{device.status.value.title()} asset detected",
                        summary=summary,
                        created_at=now,
                        recommendation=recommendation,
                    )
                )

            elif device.status == DeviceStatus.YELLOW:
                alerts.append(
                    AlertRecord(
                        alert_id=f"ALERT-{device.asset_id}-warning",
                        asset_id=device.asset_id,
                        severity=AlertSeverity.WARNING,
                        title="Elevated device risk",
                        summary=(
                            f"{device.name} is degraded with rising latency or maintenance risk."
                        ),
                        created_at=now,
                        recommendation="Monitor closely and prepare planned intervention.",
                    )
                )

            if device.failure_probability >= 0.75:
                alerts.append(
                    AlertRecord(
                        alert_id=f"ALERT-{device.asset_id}-predictive",
                        asset_id=device.asset_id,
                        severity=AlertSeverity.CRITICAL,
                        title="High failure probability",
                        summary=(
                            f"{device.name} shows a predicted failure probability of "
                            f"{device.failure_probability:.0%}."
                        ),
                        created_at=now,
                        recommendation="Prioritize maintenance and review telemetry trend.",
                    )
                )

            if device.metrics.suspicious_activity_score >= 30:
                alerts.append(
                    AlertRecord(
                        alert_id=f"ALERT-{device.asset_id}-cyber",
                        asset_id=device.asset_id,
                        severity=AlertSeverity.WARNING,
                        title="Suspicious endpoint behavior",
                        summary=(
                            f"{device.name} has elevated cyber anomaly indicators."
                        ),
                        created_at=now,
                        recommendation="Review process activity, USB events, and SMB traffic.",
                    )
                )

        return sorted(
            alerts,
            key=lambda alert: {
                AlertSeverity.CRITICAL: 0,
                AlertSeverity.WARNING: 1,
                AlertSeverity.INFO: 2,
            }[alert.severity],
        )

    def _build_zones(self, devices: list[DeviceRecord]) -> list[HospitalZone]:
        grouped: dict[str, list[DeviceRecord]] = defaultdict(list)
        for device in devices:
            grouped[device.location.zone].append(device)

        zones: list[HospitalZone] = []
        for zone_name, zone_devices in grouped.items():
            dominant_status = max(
                (device.status for device in zone_devices),
                key=status_rank,
            )
            zones.append(
                HospitalZone(
                    zone_id=zone_name.lower().replace(" ", "-"),
                    label=zone_name,
                    floor=zone_devices[0].location.floor,
                    status=dominant_status,
                    device_count=len(zone_devices),
                    healthy_count=sum(
                        1 for device in zone_devices if device.status == DeviceStatus.GREEN
                    ),
                    warning_count=sum(
                        1 for device in zone_devices if device.status == DeviceStatus.YELLOW
                    ),
                    critical_count=sum(
                        1
                        for device in zone_devices
                        if device.status in {DeviceStatus.RED, DeviceStatus.OFFLINE}
                    ),
                )
            )

        return sorted(zones, key=lambda zone: zone.label)

    def _build_overview(
        self,
        devices: list[DeviceRecord],
        alerts: list[AlertRecord],
    ) -> HospitalOverview:
        return HospitalOverview(
            total_assets=len(devices),
            online_assets=sum(1 for device in devices if device.online),
            critical_assets=sum(
                1
                for device in devices
                if device.status in {DeviceStatus.RED, DeviceStatus.OFFLINE}
            ),
            warning_assets=sum(
                1 for device in devices if device.status == DeviceStatus.YELLOW
            ),
            biomedical_assets=sum(
                1 for device in devices if device.category == AssetCategory.BIOMEDICAL
            ),
            it_assets=sum(
                1 for device in devices if device.category == AssetCategory.IT
            ),
            network_assets=sum(
                1 for device in devices if device.category == AssetCategory.NETWORK
            ),
            active_alerts=len(alerts),
            last_updated=utcnow(),
        )

    def _build_anomalies(self, devices: list[DeviceRecord]) -> list[AnomalyInsight]:
        anomalies: list[AnomalyInsight] = []
        for device in devices:
            raw_score = max(
                device.failure_probability * 100,
                device.metrics.suspicious_activity_score,
                device.metrics.packet_loss_pct * 8,
            )
            score = min(100.0, raw_score)
            if score < 30:
                continue

            summary = "Elevated telemetry deviation detected."
            recommended_action = "Review device telemetry and recent network behavior."

            if device.metrics.suspicious_activity_score >= 30:
                summary = "Cyber anomaly indicators exceed baseline for this asset."
                recommended_action = "Inspect process activity and removable media events."
            elif device.failure_probability >= 0.75:
                summary = "Predictive maintenance model flags imminent service risk."
                recommended_action = "Schedule high-priority preventive maintenance."

            anomalies.append(
                AnomalyInsight(
                    asset_id=device.asset_id,
                    score=round(score, 1),
                    summary=summary,
                    recommended_action=recommended_action,
                )
            )

        return sorted(anomalies, key=lambda item: item.score, reverse=True)

    def _build_network(self, devices: list[DeviceRecord]) -> list[NetworkInsight]:
        grouped: dict[str, list[DeviceRecord]] = defaultdict(list)
        for device in devices:
            grouped[device.vlan].append(device)

        insights: list[NetworkInsight] = []
        for vlan, vlan_devices in grouped.items():
            total_bandwidth = sum(device.metrics.bandwidth_mbps for device in vlan_devices)
            rogue_devices = 1 if any(
                device.metrics.suspicious_activity_score >= 35 for device in vlan_devices
            ) else 0
            exposed_ports: list[int] = []
            if vlan == "VLAN-RAD-50":
                exposed_ports = [104, 11112]
            elif vlan == "CORE-NET":
                exposed_ports = [22, 443]

            if rogue_devices:
                anomaly_summary = "Potential rogue or compromised endpoint requires review."
            elif total_bandwidth > 150:
                anomaly_summary = "High throughput observed, consistent with imaging or backbone traffic."
            else:
                anomaly_summary = "Network conditions within expected operating thresholds."

            insights.append(
                NetworkInsight(
                    segment=vlan_devices[0].location.zone,
                    vlan=vlan,
                    device_count=len(vlan_devices),
                    bandwidth_mbps=round(total_bandwidth, 1),
                    rogue_devices_detected=rogue_devices,
                    exposed_ports=exposed_ports,
                    anomaly_summary=anomaly_summary,
                )
            )

        return sorted(insights, key=lambda item: item.vlan)

    async def snapshot(self) -> DashboardSnapshot:
        async with self._lock:
            devices = [deepcopy(device) for device in self._devices.values()]
            alerts = self._build_alerts(devices)
            return DashboardSnapshot(
                overview=self._build_overview(devices, alerts),
                zones=self._build_zones(devices),
                devices=sorted(devices, key=lambda device: device.name),
                alerts=alerts,
                maintenance=deepcopy(self._maintenance),
                anomalies=self._build_anomalies(devices),
                network=self._build_network(devices),
                generated_at=utcnow(),
            )

    async def ingest_telemetry(self, payload: TelemetryPayload) -> TelemetryIngestResponse:
        async with self._lock:
            now = utcnow()
            device = self._devices.get(payload.asset_id)

            if device is None:
                device = DeviceRecord(
                    asset_id=payload.asset_id,
                    name=payload.metadata.get("name", payload.asset_id),
                    category=parse_category(payload.metadata.get("category")),
                    device_type=payload.metadata.get("device_type", "Discovered Asset"),
                    manufacturer=payload.metadata.get("manufacturer", "Unknown"),
                    model=payload.metadata.get("model", "Unknown"),
                    ip_address=payload.metadata.get("ip_address", "0.0.0.0"),
                    mac_address=payload.metadata.get("mac_address", "00:00:00:00:00:00"),
                    vlan=payload.metadata.get("vlan", "UNCLASSIFIED"),
                    firmware_version=payload.firmware_version or "unknown",
                    patch_status=payload.patch_status or "unknown",
                    calibration_due_at=None,
                    status=payload.status,
                    online=payload.online,
                    last_seen=now,
                    failure_probability=payload.predicted_failure_probability or 0.2,
                    metrics=payload.metrics,
                    location=AssetLocation(
                        building=payload.metadata.get("building", "Unknown"),
                        floor=payload.metadata.get("floor", "Unknown"),
                        zone=payload.metadata.get("zone", "Unknown"),
                        room=payload.metadata.get("room", "Unknown"),
                        x=int(payload.metadata.get("x", 50)),
                        y=int(payload.metadata.get("y", 50)),
                    ),
                    tags=payload.metadata.get("tags", []),
                )
                self._devices[payload.asset_id] = device
            else:
                device.online = payload.online
                device.last_seen = now
                device.metrics = payload.metrics
                if payload.firmware_version:
                    device.firmware_version = payload.firmware_version
                if payload.patch_status:
                    device.patch_status = payload.patch_status
                if payload.predicted_failure_probability is not None:
                    device.failure_probability = payload.predicted_failure_probability

            if payload.usb_insertions:
                device.metrics.suspicious_activity_score = min(
                    100,
                    device.metrics.suspicious_activity_score + payload.usb_insertions * 8,
                )
            if payload.smb_anomaly:
                device.metrics.suspicious_activity_score = min(
                    100,
                    device.metrics.suspicious_activity_score + 15,
                )
            if payload.suspicious_processes:
                device.metrics.suspicious_activity_score = min(
                    100,
                    device.metrics.suspicious_activity_score + 12,
                )

            device.status = derive_status(
                payload.status,
                device.online,
                device.failure_probability,
                device.metrics,
            )

            alerts = self._build_alerts(list(self._devices.values()))
            return TelemetryIngestResponse(
                accepted=True,
                updated_at=now,
                asset_id=device.asset_id,
                current_status=device.status,
                active_alerts=len(alerts),
            )

    async def simulate_tick(self) -> DashboardSnapshot:
        async with self._lock:
            sampled = random.sample(
                list(self._devices.values()),
                k=min(3, len(self._devices)),
            )

            for device in sampled:
                device.last_seen = utcnow()

                drift = random.uniform(-0.08, 0.12)
                device.failure_probability = min(
                    1.0,
                    max(0.05, device.failure_probability + drift),
                )

                device.metrics.network_latency_ms = max(
                    1.0,
                    device.metrics.network_latency_ms + random.uniform(-2.5, 6.0),
                )
                device.metrics.packet_loss_pct = max(
                    0.0,
                    min(100.0, device.metrics.packet_loss_pct + random.uniform(-1.0, 3.0)),
                )
                device.metrics.temperature_c = max(
                    25.0,
                    min(60.0, device.metrics.temperature_c + random.uniform(-1.0, 2.0)),
                )
                device.metrics.suspicious_activity_score = max(
                    0.0,
                    min(
                        100.0,
                        device.metrics.suspicious_activity_score + random.uniform(-3.0, 6.0),
                    ),
                )

                if (
                    device.failure_probability >= 0.82
                    or device.metrics.packet_loss_pct >= 6
                    or device.metrics.temperature_c >= 45
                ):
                    device.status = DeviceStatus.RED
                    device.online = True
                elif (
                    device.failure_probability >= 0.5
                    or device.metrics.packet_loss_pct >= 1.5
                    or device.metrics.suspicious_activity_score >= 20
                ):
                    device.status = DeviceStatus.YELLOW
                    device.online = True
                else:
                    device.status = DeviceStatus.GREEN
                    device.online = True

            idle_device = random.choice(list(self._devices.values()))
            if random.random() > 0.85 and idle_device.category == AssetCategory.IT:
                idle_device.status = DeviceStatus.OFFLINE
                idle_device.online = False
                idle_device.last_seen = utcnow() - timedelta(minutes=35)

            devices = [deepcopy(device) for device in self._devices.values()]
            alerts = self._build_alerts(devices)
            return DashboardSnapshot(
                overview=self._build_overview(devices, alerts),
                zones=self._build_zones(devices),
                devices=sorted(devices, key=lambda device: device.name),
                alerts=alerts,
                maintenance=deepcopy(self._maintenance),
                anomalies=self._build_anomalies(devices),
                network=self._build_network(devices),
                generated_at=utcnow(),
            )

    async def add_maintenance_log(self, entry: MaintenanceLogEntry) -> MaintenanceLogEntry:
        async with self._lock:
            self._maintenance_logs.append(entry)
            for work_order in self._maintenance:
                if work_order.asset_id == entry.asset_id:
                    work_order.last_completed_at = entry.completed_at
                    work_order.status = "completed"
                    work_order.notes = entry.notes
            return entry

    async def maintenance_windows(self) -> list[MaintenanceWindow]:
        async with self._lock:
            return deepcopy(self._maintenance)


shared_state = DemoHospitalState()
