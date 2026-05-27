from fastapi import FastAPI

from services.shared.demo_state import shared_state
from services.shared.models import TelemetryPayload

app = FastAPI(
    title="Telemetry Service",
    version="0.1.0",
    description="Receives endpoint telemetry and maintains near-real-time asset status.",
)


@app.get("/health")
async def health() -> dict[str, str]:
    return {"status": "ok"}


@app.get("/devices")
async def devices():
    snapshot = await shared_state.snapshot()
    return snapshot.devices


@app.get("/summary")
async def summary():
    snapshot = await shared_state.snapshot()
    return snapshot.overview


@app.post("/telemetry")
async def ingest(payload: TelemetryPayload):
    return await shared_state.ingest_telemetry(payload)


if __name__ == "__main__":
    import uvicorn

    uvicorn.run(
        "services.telemetry_service.main:app",
        host="0.0.0.0",
        port=8002,
        reload=True,
    )

