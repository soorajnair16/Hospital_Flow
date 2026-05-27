from datetime import datetime
from pydantic import BaseModel
from typing import List, Optional


class DepartmentLoad(BaseModel):
    department_name: str
    active_queue: int
    occupancy: int
    wait_minutes: int


class DashboardSummary(BaseModel):
    total_patients: int
    active_appointments: int
    average_wait: int
    occupancy_rate: float
    department_load: List[DepartmentLoad]


class CrowdPoint(BaseModel):
    timestamp: datetime
    occupancy: int
    density: float


class CrowdAnalyticsResponse(BaseModel):
    current_occupancy: int
    congestion_alerts: List[str]
    trends: List[CrowdPoint]
