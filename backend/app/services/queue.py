from datetime import datetime
from sqlalchemy import select, func
from sqlalchemy.ext.asyncio import AsyncSession
from app.models.queue import Queue
from app.models.department import Department
from app.schemas.queue import QueueStatus


async def get_live_queues(db: AsyncSession) -> list[QueueStatus]:
    query = select(Queue, Department).join(Department, Queue.department_id == Department.id)
    result = await db.execute(query)
    statuses = []
    for queue, department in result.all():
        statuses.append(
            QueueStatus(
                department_id=str(department.id),
                department_name=department.name,
                current_token=queue.current_token,
                queued_count=queue.queued_count,
                average_wait_seconds=queue.average_wait_seconds,
                priority_buffer=queue.priority_buffer,
                updated_at=queue.updated_at,
            )
        )
    return statuses


async def predict_wait_time(db: AsyncSession, department_name: str, queue_size: int, hour: int) -> int:
    department = await db.scalar(select(Department).where(Department.name == department_name))
    base = 20
    load_factor = min(queue_size / 10.0, 3.0)
    hour_factor = 1.0 + abs(hour - 13) / 12.0
    if department and department.name.lower() in ["emergency", "imaging"]:
        base = 30
    return int(base * load_factor * hour_factor + 5)
