from fastapi import FastAPI

from services.shared.demo_state import shared_state

app = FastAPI(
    title="Alert Service",
    version="0.1.0",
    description="Evaluates device and cyber alerts for operational triage.",
)


@app.get("/health")
async def health() -> dict[str, str]:
    return {"status": "ok"}


@app.get("/alerts")
async def alerts():
    snapshot = await shared_state.snapshot()
    return snapshot.alerts


if __name__ == "__main__":
    import uvicorn

    uvicorn.run("services.alert_service.main:app", host="0.0.0.0", port=8003, reload=True)

