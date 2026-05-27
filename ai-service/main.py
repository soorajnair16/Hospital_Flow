from fastapi import FastAPI
from pydantic import BaseModel

app = FastAPI(title="Hospital AI Prediction Service", version="0.1.0")


class WaitTimeRequest(BaseModel):
    department: str
    queue_size: int
    hour: int


class CrowdRequest(BaseModel):
    department: str
    current_occupancy: int
    hour: int


class NoShowRequest(BaseModel):
    department: str
    scheduled_hour: int
    patient_history: int


@app.post("/predict/wait-time")
async def predict_wait_time(payload: WaitTimeRequest):
    load_factor = min(payload.queue_size / 7.0, 2.5)
    base_wait = 12 if payload.department.lower() in ["radiology", "emergency"] else 8
    predicted_wait = int(base_wait * load_factor + abs(payload.hour - 13) * 1.2 + 3)
    return {"predicted_wait": predicted_wait}


@app.post("/predict/crowd")
async def predict_crowd(payload: CrowdRequest):
    trend = min(payload.current_occupancy * 0.12 + payload.hour * 0.4, 100)
    forecast = int(trend + (payload.current_occupancy / 10.0))
    return {"predicted_crowd": min(forecast, 100)}


@app.post("/predict/no-show")
async def predict_no_show(payload: NoShowRequest):
    score = min(15 + payload.scheduled_hour * 1.1 + payload.patient_history * 0.8, 80)
    likelihood = int(score)
    return {"no_show_probability": likelihood}
