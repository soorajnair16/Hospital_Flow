from fastapi import APIRouter, Depends, Query
from sqlalchemy.ext.asyncio import AsyncSession
from app.database.session import get_db
from app.services.queue import get_live_queues, predict_wait_time
from app.schemas.queue import LiveQueueResponse, QueuePrediction
from app.middleware.auth import get_current_user
from app.models.user import User

router = APIRouter()


@router.get("/live", response_model=LiveQueueResponse)
async def live_queues(db: AsyncSession = Depends(get_db), current_user: User = Depends(get_current_user)):
    statuses = await get_live_queues(db)
    alerts = ["Priority queue active in surgery and radiology."]
    return LiveQueueResponse(queues=statuses, alerts=alerts)


@router.get("/predict", response_model=QueuePrediction)
async def predict_wait(
    department: str = Query(...),
    queue_size: int = Query(..., ge=0),
    hour: int = Query(..., ge=0, le=23),
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    predicted_wait = await predict_wait_time(db, department, queue_size, hour)
    return QueuePrediction(department=department, queue_size=queue_size, hour=hour, predicted_wait=predicted_wait)
