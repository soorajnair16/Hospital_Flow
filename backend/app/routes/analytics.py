from fastapi import APIRouter, Depends
from sqlalchemy.ext.asyncio import AsyncSession
from app.database.session import get_db
from app.services.analytics import get_dashboard_summary, get_crowd_trends
from app.middleware.auth import get_current_user, has_role
from app.models.user import User

router = APIRouter()


@router.get("/dashboard")
async def dashboard(db: AsyncSession = Depends(get_db), current_user: User = Depends(has_role("admin"))):
    return await get_dashboard_summary(db)


@router.get("/crowd")
async def crowd_summary(db: AsyncSession = Depends(get_db), current_user: User = Depends(get_current_user)):
    return await get_crowd_trends(db)
