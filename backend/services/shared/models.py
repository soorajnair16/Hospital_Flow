from __future__ import annotations

from datetime import datetime
from enum import Enum
from typing import Any

from pydantic import BaseModel, Field


class DeviceStatus(str, Enum):
    GREEN = "green"
    YELLOW = "yellow"
    RED = "red"
    OFFLINE = "offline"


class AssetCategory(str, Enum):
    BIOMEDICAL = "biomedical"
    IT = "it"
    NETWORK = "network"


class AlertSeverity(str, Enum):
    INFO = "info"
    WARNING = "warning"
    CRITICAL = "critical"


class AssetLocation(BaseModel):
    building: str
    floor: str
    zone: str
    room: str
    x: int = Field(ge=0, le=100)
    y: int = Field(ge=0, le=100)


class DeviceMetrics(BaseModel):
    cpu_usage: float = Field(ge=0, le=100, default=0)
    memory_usage: float = Field(ge=0, le=100, default=0)
    temperature_c: float = Field(ge=0, le=100, default=0)
    battery_percent: float | None = Field(default=None, ge=0, le=100)
    network_latency_ms: float = Field(ge=0, default=0)
    bandwidth_mbps: float = Field(ge=0, default=0)
    packet_loss_pct: float = Field(ge=0, le=100, default=0)
    suspicious_activity_score: float = Field(ge=0, le=100, default=0)


class DeviceRecord(BaseModel):
    asset_id: str
    name: str
    category: AssetCategory
    device_type: str
    manufacturer: str
    model: str
    ip_address: str
    mac_address: str
    vlan: str
    firmware_version: str
    patch_status: str
    calibration_due_at: datetime | None = None
    status: DeviceStatus
    online: bool = True
    last_seen: datetime
    failure_probability: float = Field(ge=0, le=1, default=0)
    metrics: DeviceMetrics
    location: AssetLocation
    tags: list[str] = Field(default_factory=list)


class AlertRecord(BaseModel):
    alert_id: str
    asset_id: str
    severity: AlertSeverity
    title: str
    summary: str
    status: str = "open"
    created_at: datetime
    recommendation: str


class HospitalZone(BaseModel):
    zone_id: str
    label: str
    floor: str
    status: DeviceStatus
    device_count: int
    healthy_count: int
    warning_count: int
    critical_count: int


class HospitalOverview(BaseModel):
    total_assets: int
    online_assets: int
    critical_assets: int
    warning_assets: int
    biomedical_assets: int
    it_assets: int
    network_assets: int
    active_alerts: int
    last_updated: datetime


class NetworkInsight(BaseModel):
    segment: str
    vlan: str
    device_count: int
    bandwidth_mbps: float
    rogue_devices_detected: int
    exposed_ports: list[int] = Field(default_factory=list)
    anomaly_summary: str


class MaintenanceWindow(BaseModel):
    work_order_id: str
    asset_id: str
    device_name: str
    owner_team: str
    next_service_at: datetime
    last_completed_at: datetime | None = None
    status: str
    notes: str


class AnomalyInsight(BaseModel):
    asset_id: str
    score: float = Field(ge=0, le=100)
    summary: str
    recommended_action: str


class DashboardSnapshot(BaseModel):
    overview: HospitalOverview
    zones: list[HospitalZone]
    devices: list[DeviceRecord]
    alerts: list[AlertRecord]
    maintenance: list[MaintenanceWindow]
    anomalies: list[AnomalyInsight]
    network: list[NetworkInsight]
    generated_at: datetime


class LoginRequest(BaseModel):
    username: str
    password: str


class LoginResponse(BaseModel):
    access_token: str
    token_type: str = "bearer"
    role: str
    scopes: list[str]


class TelemetryPayload(BaseModel):
    agent_id: str
    asset_id: str
    status: DeviceStatus
    online: bool = True
    firmware_version: str | None = None
    patch_status: str | None = None
    predicted_failure_probability: float | None = Field(default=None, ge=0, le=1)
    metrics: DeviceMetrics
    usb_insertions: int = Field(default=0, ge=0)
    smb_anomaly: bool = False
    suspicious_processes: list[str] = Field(default_factory=list)
    metadata: dict[str, Any] = Field(default_factory=dict)


class TelemetryIngestResponse(BaseModel):
    accepted: bool
    updated_at: datetime
    asset_id: str
    current_status: DeviceStatus
    active_alerts: int


class MaintenanceLogEntry(BaseModel):
    asset_id: str
    engineer: str
    notes: str
    completed_at: datetime

