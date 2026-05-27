import uuid
from datetime import datetime
from sqlalchemy import select, update
from sqlalchemy.ext.asyncio import AsyncSession
from app.models.appointment import Appointment
from app.models.department import Department
from app.models.queue import Queue
from app.schemas.appointment import AppointmentCreate, AppointmentUpdate


async def create_appointment(db: AsyncSession, user_id: str, payload: AppointmentCreate) -> Appointment:
    department = await db.scalar(select(Department).where(Department.name.ilike(f"%{payload.department_name}%")))
    if not department:
        raise ValueError("Department not found")

    queue = await db.scalar(select(Queue).where(Queue.department_id == department.id))
    if not queue:
        queue = Queue(department_id=department.id, queued_count=1)
        db.add(queue)
        await db.flush()
    else:
        queue.queued_count += 1
        await db.flush()

    token_value = f"T-{queue.current_token + queue.queued_count:03d}"
    appointment = Appointment(
        id=uuid.uuid4(),
        user_id=user_id,
        department_id=department.id,
        scheduled_at=payload.scheduled_at,
        status="scheduled",
        token=token_value,
        instructions=payload.instructions,
    )
    db.add(appointment)
    await db.commit()
    await db.refresh(appointment)
    return appointment


async def get_user_appointments(db: AsyncSession, user_id: str) -> list[Appointment]:
    result = await db.scalars(select(Appointment).where(Appointment.user_id == user_id).order_by(Appointment.scheduled_at.desc()))
    return result.all()


async def update_appointment(db: AsyncSession, appointment_id: str, user_id: str, payload: AppointmentUpdate) -> Appointment | None:
    appointment = await db.scalar(select(Appointment).where(Appointment.id == appointment_id, Appointment.user_id == user_id))
    if not appointment:
        return None

    if payload.scheduled_at:
        appointment.scheduled_at = payload.scheduled_at
    if payload.instructions is not None:
        appointment.instructions = payload.instructions
    if payload.status:
        appointment.status = payload.status

    await db.commit()
    await db.refresh(appointment)
    return appointment


async def cancel_appointment(db: AsyncSession, appointment_id: str, user_id: str) -> bool:
    appointment = await db.scalar(select(Appointment).where(Appointment.id == appointment_id, Appointment.user_id == user_id))
    if not appointment:
        return False
    appointment.status = "cancelled"
    await db.commit()
    return True
