from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy import select
from app.routes import auth, appointments, queues, analytics, crowd
from app.database.session import engine, Base, AsyncSessionLocal
from app.websocket.manager import ConnectionManager
from app.models.department import Department

app = FastAPI(
    title="Smart Hospital Flow API",
    description="Operational intelligence, booking and queue management for hospital flow.",
    version="0.1.0",
)

origins = [
    "http://localhost:3000",
    "http://127.0.0.1:3000",
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

manager = ConnectionManager()

@app.on_event("startup")
async def startup_event():
    async with engine.begin() as conn:
        await conn.run_sync(Base.metadata.create_all)

    async with AsyncSessionLocal() as session:
        existing = await session.scalar(select(Department).limit(1))
        if not existing:
            departments = [
                Department(name="General Medicine", description="Primary care and patient admission."),
                Department(name="Cardiology", description="Heart and vascular flow management."),
                Department(name="Radiology", description="Imaging and diagnostics queue."),
                Department(name="Emergency", description="Emergency room triage and intake."),
                Department(name="Pediatrics", description="Child patient flow and bookings."),
            ]
            session.add_all(departments)
            await session.commit()

app.include_router(auth.router, prefix="/auth", tags=["auth"])
app.include_router(appointments.router, prefix="/appointments", tags=["appointments"])
app.include_router(queues.router, prefix="/queues", tags=["queues"])
app.include_router(analytics.router, prefix="/analytics", tags=["analytics"])
app.include_router(crowd.router, prefix="/crowd", tags=["crowd"])
app.include_router(manager.router, prefix="/ws", tags=["websocket"])
