from sqlalchemy import select, func
from sqlalchemy.ext.asyncio import AsyncSession
from app.models.department import Department
from app.models.queue import Queue
from app.models.appointment import Appointment
from app.models.crowd_log import CrowdLog
from app.models.user import User
from app.schemas.analytics import DashboardSummary, DepartmentLoad, CrowdAnalyticsResponse, CrowdPoint


async def get_dashboard_summary(db: AsyncSession) -> DashboardSummary:
    total_patients = await db.scalar(select(func.count(User.id)))
    active_appointments = await db.scalar(select(func.count(Appointment.id)).where(Appointment.status == "scheduled"))
    average_wait = await db.scalar(select(func.avg(Queue.average_wait_seconds))) or 0
    occupancy_count = await db.scalar(select(func.avg(CrowdLog.occupancy))) or 0

    departments = await db.execute(select(Department, Queue).join(Queue, Department.id == Queue.department_id, isouter=True))
    department_load = []
    for department, queue in departments.all():
        department_load.append(
            DepartmentLoad(
                department_name=department.name,
                active_queue=queue.queued_count if queue else 0,
                occupancy=int(occupancy_count),
                wait_minutes=int((queue.average_wait_seconds if queue else 0) / 60),
            )
        )

    return DashboardSummary(
        total_patients=int(total_patients or 0),
        active_appointments=int(active_appointments or 0),
        average_wait=int((average_wait or 0) / 60),
        occupancy_rate=round(min((occupancy_count or 0) / 100.0, 1.0), 2),
        department_load=department_load,
    )


async def get_crowd_trends(db: AsyncSession) -> CrowdAnalyticsResponse:
    recent = await db.scalars(select(CrowdLog).order_by(CrowdLog.recorded_at.desc()).limit(12))
    trend_points = [
        CrowdPoint(timestamp=entry.recorded_at, occupancy=entry.occupancy, density=entry.density)
        for entry in recent.all()[::-1]
    ]
    current_occupancy = trend_points[-1].occupancy if trend_points else 0
    alerts = []
    if current_occupancy > 80:
        alerts.append("High occupancy detected — operational control advised.")
    if any(point.density > 0.7 for point in trend_points):
        alerts.append("Queue density is elevated in one or more zones.")

    return CrowdAnalyticsResponse(
        current_occupancy=current_occupancy,
        congestion_alerts=alerts,
        trends=trend_points,
    )
