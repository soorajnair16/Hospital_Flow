from datetime import datetime
from pydantic import BaseModel
from typing import List, Optional


class QueueStatus(BaseModel):
    department_id: str
    department_name: str
    current_token: int
    queued_count: int
    average_wait_seconds: int
    priority_buffer: int
    updated_at: datetime


class QueuePrediction(BaseModel):
    department: str
    queue_size: int
    hour: int
    predicted_wait: int


class LiveQueueResponse(BaseModel):
    queues: List[QueueStatus]
    alerts: Optional[List[str]] = []
