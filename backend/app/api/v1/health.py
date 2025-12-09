from fastapi import APIRouter

router = APIRouter()


@router.get("", summary="Health check", tags=["health"])
def read_health() -> dict[str, str]:
    """Return a lightweight health payload for uptime checks."""
    return {"status": "ok"}
