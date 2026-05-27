from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession
from app.models.crowd_log import CrowdLog
from app.schemas.analytics import CrowdAnalyticsResponse, CrowdPoint


async def log_crowd_activity(db: AsyncSession, occupancy: int, density: float) -> CrowdLog:
    log = CrowdLog(occupancy=occupancy, density=density)
    db.add(log)
    await db.commit()
    await db.refresh(log)
    return log


async def get_crowd_metrics(db: AsyncSession) -> CrowdAnalyticsResponse:
    recent = await db.scalars(select(CrowdLog).order_by(CrowdLog.recorded_at.desc()).limit(10))
    entries = recent.all()[::-1]
    trends = [CrowdPoint(timestamp=entry.recorded_at, occupancy=entry.occupancy, density=entry.density) for entry in entries]
    alerts = []
    if trends and trends[-1].occupancy > 75:
        alerts.append("Occupancy is above optimal threshold.")
    if trends and trends[-1].density > 0.65:
        alerts.append("Congestion alert: queue density is high.")
    return CrowdAnalyticsResponse(current_occupancy=trends[-1].occupancy if trends else 0, congestion_alerts=alerts, trends=trends)
