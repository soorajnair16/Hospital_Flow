from __future__ import annotations

import platform
import random
import socket
from typing import Any

import psutil

from config import AgentConfig


def estimate_temperature(cpu_usage: float, memory_usage: float) -> float:
    baseline = 30.0 + (cpu_usage * 0.12) + (memory_usage * 0.05)
    return round(min(58.0, baseline + random.uniform(-1.2, 3.4)), 1)


def collect_metrics(config: AgentConfig) -> dict[str, float | None]:
    cpu_usage = psutil.cpu_percent(interval=0.6)
    memory_usage = psutil.virtual_memory().percent
    battery = psutil.sensors_battery()

    latency_ms = random.uniform(4, 14)
    bandwidth_mbps = random.uniform(4, 22)
    packet_loss_pct = random.uniform(0, 0.5)
    suspicious_score = random.uniform(2, 8)

    if config.operating_mode == "degraded":
        latency_ms = random.uniform(18, 45)
        packet_loss_pct = random.uniform(1.5, 4.5)
        suspicious_score = random.uniform(12, 28)
    elif config.operating_mode == "threat":
        latency_ms = random.uniform(22, 55)
        packet_loss_pct = random.uniform(1.0, 5.8)
        suspicious_score = random.uniform(28, 55)

    return {
        "cpu_usage": round(cpu_usage, 1),
        "memory_usage": round(memory_usage, 1),
        "temperature_c": estimate_temperature(cpu_usage, memory_usage),
        "battery_percent": round(battery.percent, 1) if battery else None,
        "network_latency_ms": round(latency_ms, 1),
        "bandwidth_mbps": round(bandwidth_mbps, 1),
        "packet_loss_pct": round(packet_loss_pct, 2),
        "suspicious_activity_score": round(suspicious_score, 1),
    }


def infer_failure_probability(metrics: dict[str, float | None]) -> float:
    risk = (
        (float(metrics["cpu_usage"]) / 100) * 0.2
        + (float(metrics["memory_usage"]) / 100) * 0.15
        + (float(metrics["network_latency_ms"]) / 100) * 0.2
        + (float(metrics["packet_loss_pct"]) / 10) * 0.2
        + (float(metrics["suspicious_activity_score"]) / 100) * 0.25
    )
    return round(min(0.95, max(0.08, risk)), 2)


def infer_status(metrics: dict[str, float | None], failure_probability: float) -> str:
    if (
        failure_probability >= 0.8
        or float(metrics["packet_loss_pct"]) >= 5
        or float(metrics["temperature_c"]) >= 45
    ):
        return "red"

    if (
        failure_probability >= 0.5
        or float(metrics["packet_loss_pct"]) >= 1.5
        or float(metrics["suspicious_activity_score"]) >= 20
    ):
        return "yellow"

    return "green"


def suspicious_processes(config: AgentConfig) -> list[str]:
    if config.operating_mode != "threat":
        return []

    return [
        "unsigned_usb_payload.exe",
        "cipher.exe /w:C",
        "vssadmin delete shadows",
    ]


def usb_insertions(config: AgentConfig) -> int:
    if config.operating_mode == "threat":
        return random.choice([1, 1, 2])
    if config.operating_mode == "degraded":
        return random.choice([0, 0, 1])
    return 0


def build_payload(config: AgentConfig) -> dict[str, Any]:
    metrics = collect_metrics(config)
    failure_probability = infer_failure_probability(metrics)
    status = infer_status(metrics, failure_probability)

    metadata = {
        **config.metadata,
        "hostname": socket.gethostname(),
        "platform": platform.platform(),
        "os_family": platform.system(),
    }

    return {
        "agent_id": config.agent_id,
        "asset_id": config.asset_id,
        "status": status,
        "online": True,
        "firmware_version": config.firmware_version,
        "patch_status": config.patch_status,
        "predicted_failure_probability": failure_probability,
        "metrics": metrics,
        "usb_insertions": usb_insertions(config),
        "smb_anomaly": config.operating_mode == "threat",
        "suspicious_processes": suspicious_processes(config),
        "metadata": metadata,
    }

