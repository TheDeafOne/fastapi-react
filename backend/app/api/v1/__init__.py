from fastapi import APIRouter

from .health import router as health_router
from .todos import router as todo_router

router = APIRouter()
router.include_router(health_router, prefix="/health", tags=["health"])
router.include_router(todo_router)

__all__ = ["router"]
