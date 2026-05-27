from fastapi import FastAPI
from pydantic import BaseModel

app = FastAPI(title="Edge AI Placeholder", version="0.1.0")


class OccupancyRequest(BaseModel):
    zone: str
    camera_id: str


@app.get("/status")
async def status():
    return {
        "platform": "NVIDIA Jetson Orin placeholder",
        "deepstream": "mock pipeline active",
        "tensorrt": "simulated inference ready",
    }


@app.post("/occupancy")
async def occupancy_overview(payload: OccupancyRequest):
    return {
        "zone": payload.zone,
        "camera_id": payload.camera_id,
        "people_count": 24,
        "occupancy_rate": 68,
        "queue_density": 0.58,
        "message": "Mocked occupancy data from placeholder edge pipeline.",
    }
