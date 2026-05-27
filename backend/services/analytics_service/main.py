from fastapi import FastAPI

from services.shared.demo_state import shared_state

app = FastAPI(
    title="AI Analytics Service",
    version="0.1.0",
    description="Provides predictive maintenance and anomaly intelligence.",
)


@app.get("/health")
async def health() -> dict[str, str]:
    return {"status": "ok"}


@app.get("/anomalies")
async def anomalies():
    snapshot = await shared_state.snapshot()
    return snapshot.anomalies


@app.get("/maintenance-risk")
async def maintenance_risk():
    snapshot = await shared_state.snapshot()
    return [
        {
            "asset_id": device.asset_id,
            "name": device.name,
            "failure_probability": device.failure_probability,
            "status": device.status,
        }
        for device in snapshot.devices
        if device.failure_probability >= 0.5
    ]


if __name__ == "__main__":
    import uvicorn

    uvicorn.run(
        "services.analytics_service.main:app",
        host="0.0.0.0",
        port=8004,
        reload=True,
    )

