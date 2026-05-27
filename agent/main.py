from __future__ import annotations

import logging
import time

import requests

from collectors import build_payload
from config import load_agent_config

logging.basicConfig(
    level=logging.INFO,
    format="%(asctime)s | %(levelname)s | %(message)s",
)


def run() -> None:
    config = load_agent_config()
    logging.info(
        "Starting agent %s for asset %s in %s mode",
        config.agent_id,
        config.asset_id,
        config.operating_mode,
    )

    while True:
        payload = build_payload(config)

        try:
            response = requests.post(config.backend_url, json=payload, timeout=10)
            response.raise_for_status()
            body = response.json()
            logging.info(
                "Telemetry accepted for %s | status=%s | alerts=%s",
                body["asset_id"],
                body["current_status"],
                body["active_alerts"],
            )
        except requests.RequestException as exc:
            logging.error("Unable to submit telemetry: %s", exc)

        time.sleep(config.interval_seconds)


if __name__ == "__main__":
    run()
