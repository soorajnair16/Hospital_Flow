from __future__ import annotations

import asyncio
from contextlib import asynccontextmanager, suppress

from fastapi import FastAPI, WebSocket, WebSocketDisconnect
from fastapi.middleware.cors import CORSMiddleware

from services.shared.demo_state import shared_state
from services.shared.models import MaintenanceLogEntry, TelemetryPayload


class ConnectionManager:
    def __init__(self) -> None:
        self._connections: set[WebSocket] = set()

    async def connect(self, websocket: WebSocket) -> None:
        await websocket.accept()
        self._connections.add(websocket)

    def disconnect(self, websocket: WebSocket) -> None:
        self._connections.discard(websocket)

    async def broadcast_dashboard(self) -> None:
        snapshot = await shared_state.snapshot()
        payload = snapshot.model_dump(mode="json")
        stale_connections: list[WebSocket] = []

        for connection in self._connections:
            try:
                await connection.send_json(payload)
            except Exception:
                stale_connections.append(connection)

        for connection in stale_connections:
            self.disconnect(connection)


manager = ConnectionManager()


async def simulation_loop() -> None:
    while True:
        await asyncio.sleep(5)
        await shared_state.simulate_tick()
        await manager.broadcast_dashboard()


@asynccontextmanager
async def lifespan(_: FastAPI):
    task = asyncio.create_task(simulation_loop())
    yield
    task.cancel()
    with suppress(asyncio.CancelledError):
        await task


app = FastAPI(
    title="Hospital Visibility Gateway",
    version="0.1.0",
    lifespan=lifespan,
    description="Aggregated API and WebSocket stream for hospital operations visibility.",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/")
async def root() -> dict[str, str]:
    return {
        "service": "gateway",
        "message": "Operational Visibility + Cybersecurity API Gateway",
    }


@app.get("/health")
async def health() -> dict[str, str]:
    return {"status": "ok"}


@app.get("/api/dashboard")
async def dashboard():
    return await shared_state.snapshot()


@app.get("/api/overview")
async def overview():
    snapshot = await shared_state.snapshot()
    return snapshot.overview


@app.get("/api/devices")
async def devices():
    snapshot = await shared_state.snapshot()
    return snapshot.devices


@app.get("/api/alerts")
async def alerts():
    snapshot = await shared_state.snapshot()
    return snapshot.alerts


@app.get("/api/network")
async def network():
    snapshot = await shared_state.snapshot()
    return snapshot.network


@app.get("/api/maintenance")
async def maintenance():
    snapshot = await shared_state.snapshot()
    return snapshot.maintenance


@app.get("/api/anomalies")
async def anomalies():
    snapshot = await shared_state.snapshot()
    return snapshot.anomalies


@app.post("/api/demo/telemetry")
async def ingest_demo_telemetry(payload: TelemetryPayload):
    result = await shared_state.ingest_telemetry(payload)
    await manager.broadcast_dashboard()
    return result


@app.post("/api/maintenance/logs")
async def add_maintenance_log(entry: MaintenanceLogEntry):
    return await shared_state.add_maintenance_log(entry)


@app.websocket("/ws/live")
async def live_dashboard(websocket: WebSocket) -> None:
    await manager.connect(websocket)
    await websocket.send_json((await shared_state.snapshot()).model_dump(mode="json"))
    try:
        while True:
            await websocket.receive_text()
    except WebSocketDisconnect:
        manager.disconnect(websocket)
    except Exception:
        manager.disconnect(websocket)


if __name__ == "__main__":
    import uvicorn

    uvicorn.run("services.gateway.main:app", host="0.0.0.0", port=8000, reload=True)

