from fastapi import APIRouter, Depends
from sqlalchemy.ext.asyncio import AsyncSession
from app.database.session import get_db
from app.services.crowd import get_crowd_metrics
from app.middleware.auth import get_current_user
from app.models.user import User

router = APIRouter()


@router.get("/metrics")
async def crowd_metrics(db: AsyncSession = Depends(get_db), current_user: User = Depends(get_current_user)):
    return await get_crowd_metrics(db)
