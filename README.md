# AI-Powered Smart Hospital Flow & Booking System

This repository contains a production-style hospital operational flow and booking platform with intelligent queue management, crowd monitoring, admin analytics, and a dedicated AI microservice.

## System Overview

The platform is built to manage hospital operations, appointment bookings, token queues, occupancy forecasting, and admin insights. It is intentionally not focused on medical diagnosis, treatment, or clinical decision support.

## Workspace Layout

```text
.
|-- agent/                # existing telemetry agent prototype
|-- backend/              # FastAPI operational API and queue engine
|-- ai-service/           # dedicated AI prediction microservice
|-- edge-ai/              # placeholder NVIDIA Edge AI integration
|-- simulation/           # hospital digital twin simulation placeholders
|-- frontend/             # Next.js App Router dashboard UI
|-- docker-compose.yml
|-- .env.example
`-- README.md
```

## Backend Features

- JWT authentication with role-based access for patient, receptionist, and admin
- Appointment booking, rescheduling, cancellation, token generation, QR-enabled flow
- Live queue status and prediction endpoints
- Async FastAPI endpoints with PostgreSQL / SQLAlchemy
- WebSocket endpoint for queue and occupancy updates
- Admin dashboard analytics and crowd metrics

## Frontend Features

- Dark, futuristic dashboard UI built with Next.js, Tailwind, Recharts, and Framer Motion
- Public pages for marketing, login, and registration
- Patient views for dashboard, booking, appointments, and live status
- Admin views for queue control, analytics, and crowd monitoring
- Reusable components, protected client routes, and API service layer

## AI Service

- Separate AI microservice with endpoints:
  - `POST /predict/wait-time`
  - `POST /predict/crowd`
  - `POST /predict/no-show`
- Dummy ML-based forecasts for wait time, crowd density, and no-show risk

## Edge AI & Simulation Placeholders

- `edge-ai/api.py` provides mocked NVIDIA Jetson Orin / DeepStream / TensorRT status feeds
- `simulation/simulation.py` generates a digital twin-style patient flow forecast

## Local Development

### Prerequisites

- Docker and Docker Compose
- Node.js 20+ for local frontend development
- Python 3.12+ for backend development outside Docker

### Launch with Docker Compose

```powershell
docker compose up --build
```

This starts the following services:

- `frontend` on `http://localhost:3000`
- `backend` on `http://localhost:8000`
- `ai-service` on `http://localhost:8100`
- `postgres` on `5432`
- `redis` on `6379`

### Frontend Local Setup

```powershell
cd frontend
npm install
Copy-Item .env.local.example .env.local
npm run dev
```

### Backend Local Setup

```powershell
cd backend
python -m venv .venv
.venv\Scripts\Activate.ps1
pip install -r requirements.txt
uvicorn app.main:app --host 0.0.0.0 --port 8000 --reload
```

### AI Service Local Setup

```powershell
cd ai-service
python -m venv .venv
.venv\Scripts\Activate.ps1
pip install -r requirements.txt
uvicorn main:app --host 0.0.0.0 --port 8100 --reload
```

## Core API Endpoints

### Auth
- `POST /auth/register`
- `POST /auth/login`
- `POST /auth/refresh`
- `GET /auth/me`

### Appointments
- `POST /appointments`
- `GET /appointments/me`
- `PATCH /appointments/{id}`
- `DELETE /appointments/{id}`

### Queues
- `GET /queues/live`
- `GET /queues/predict`

### Analytics
- `GET /analytics/dashboard`
- `GET /analytics/crowd`

### Crowd Monitoring
- `GET /crowd/metrics`

### WebSocket
- `ws://localhost:8000/ws/queues`

## Notes

- The current AI microservice uses deterministic placeholder models for rapid development.
- The edge AI module is a mock integration layer for Jetson and DeepStream placeholders.
- This scaffold is built for hospital flow optimization and admin usage, not clinical diagnosis.
