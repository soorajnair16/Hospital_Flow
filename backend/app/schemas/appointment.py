from datetime import datetime
from pydantic import BaseModel
from typing import Optional


class AppointmentBase(BaseModel):
    department_name: str
    scheduled_at: datetime
    instructions: Optional[str] = None


class AppointmentCreate(AppointmentBase):
    pass


class AppointmentUpdate(BaseModel):
    scheduled_at: Optional[datetime] = None
    instructions: Optional[str] = None
    status: Optional[str] = None


class AppointmentResponse(BaseModel):
    id: str
    department_id: Optional[str]
    scheduled_at: datetime
    status: str
    token: str
    instructions: Optional[str]

    class Config:
        orm_mode = True
