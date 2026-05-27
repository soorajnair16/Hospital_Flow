from fastapi import FastAPI

from services.shared.demo_state import shared_state
from services.shared.models import MaintenanceLogEntry

app = FastAPI(
    title="Maintenance Service",
    version="0.1.0",
    description="Tracks service schedules, ownership, and maintenance logs.",
)


@app.get("/health")
async def health() -> dict[str, str]:
    return {"status": "ok"}


@app.get("/schedules")
async def schedules():
    return await shared_state.maintenance_windows()


@app.post("/logs")
async def log_maintenance(entry: MaintenanceLogEntry):
    return await shared_state.add_maintenance_log(entry)


if __name__ == "__main__":
    import uvicorn

    uvicorn.run(
        "services.maintenance_service.main:app",
        host="0.0.0.0",
        port=8006,
        reload=True,
    )
