from fastapi import FastAPI, Header, HTTPException

from services.shared.models import LoginRequest, LoginResponse

app = FastAPI(
    title="Auth Service",
    version="0.1.0",
    description="RBAC and authentication boilerplate for hospital operations users.",
)

DEMO_USERS = {
    "biomed": {"password": "hospital123", "role": "biomedical_engineer"},
    "soc": {"password": "hospital123", "role": "security_analyst"},
    "noc": {"password": "hospital123", "role": "operations_analyst"},
}


@app.get("/health")
async def health() -> dict[str, str]:
    return {"status": "ok"}


@app.post("/auth/login", response_model=LoginResponse)
async def login(payload: LoginRequest) -> LoginResponse:
    user = DEMO_USERS.get(payload.username)
    if user is None or user["password"] != payload.password:
        raise HTTPException(status_code=401, detail="Invalid credentials")

    return LoginResponse(
        access_token=f"demo-token-{payload.username}",
        role=user["role"],
        scopes=["devices:read", "alerts:read", "maintenance:write"],
    )


@app.get("/auth/me")
async def me(authorization: str | None = Header(default=None)) -> dict[str, str | list[str]]:
    if not authorization:
        raise HTTPException(status_code=401, detail="Authorization header missing")

    token = authorization.replace("Bearer ", "")
    username = token.replace("demo-token-", "")
    user = DEMO_USERS.get(username)
    if user is None:
        raise HTTPException(status_code=401, detail="Invalid token")

    return {
        "username": username,
        "role": user["role"],
        "scopes": ["devices:read", "alerts:read", "maintenance:write"],
    }


if __name__ == "__main__":
    import uvicorn

    uvicorn.run("services.auth_service.main:app", host="0.0.0.0", port=8001, reload=True)

