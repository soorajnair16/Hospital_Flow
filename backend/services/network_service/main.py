from fastapi import FastAPI

from services.shared.demo_state import shared_state

app = FastAPI(
    title="Network Service",
    version="0.1.0",
    description="Maps VLANs, bandwidth anomalies, and exposed network surfaces.",
)


@app.get("/health")
async def health() -> dict[str, str]:
    return {"status": "ok"}


@app.get("/topology")
async def topology():
    snapshot = await shared_state.snapshot()
    return snapshot.network


@app.get("/rogue-devices")
async def rogue_devices():
    snapshot = await shared_state.snapshot()
    return [
        insight
        for insight in snapshot.network
        if insight.rogue_devices_detected > 0
    ]


if __name__ == "__main__":
    import uvicorn

    uvicorn.run("services.network_service.main:app", host="0.0.0.0", port=8005, reload=True)

