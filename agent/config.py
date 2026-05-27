from __future__ import annotations

import json
import os
from dataclasses import dataclass
from pathlib import Path
from typing import Any

from dotenv import load_dotenv

load_dotenv()


@dataclass
class AgentConfig:
    agent_id: str
    asset_id: str
    backend_url: str
    interval_seconds: int
    operating_mode: str
    firmware_version: str
    patch_status: str
    metadata: dict[str, Any]


def load_agent_config() -> AgentConfig:
    profile_path = Path(
        os.getenv("DEVICE_PROFILE_PATH", "device_profile.example.json")
    ).resolve()
    profile_data = json.loads(profile_path.read_text(encoding="utf-8"))

    return AgentConfig(
        agent_id=profile_data["agent_id"],
        asset_id=profile_data["asset_id"],
        backend_url=os.getenv(
            "BACKEND_URL", "http://127.0.0.1:8000/api/demo/telemetry"
        ),
        interval_seconds=int(os.getenv("AGENT_INTERVAL_SECONDS", "15")),
        operating_mode=os.getenv("AGENT_OPERATING_MODE", "normal").lower(),
        firmware_version=profile_data.get("firmware_version", "unknown"),
        patch_status=profile_data.get("patch_status", "unknown"),
        metadata=profile_data.get("metadata", {}),
    )

