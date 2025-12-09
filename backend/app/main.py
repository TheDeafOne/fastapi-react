import asyncio
import sys

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from .api.router import api_router
from .core.config import settings
from .core.logging import configure_logging
from .db.base import Base
from .db.session import engine, is_sqlite_url

# Windows' default ProactorEventLoop can surface noisy CancelledError traces on shutdown.
if sys.platform.startswith("win"):
    asyncio.set_event_loop_policy(asyncio.WindowsSelectorEventLoopPolicy())


def create_application() -> FastAPI:
    configure_logging()
    app = FastAPI(title=settings.project_name, version="0.1.0")
    app.add_middleware(
        CORSMiddleware,
        allow_origins=settings.cors_origins,
        allow_credentials=True,
        allow_methods=["*"],
        allow_headers=["*"],
    )
    app.include_router(api_router, prefix=settings.api_prefix)

    if is_sqlite_url(settings.database_url):
        # For the default SQLite setup, eagerly create tables on startup.
        @app.on_event("startup")
        def _create_sqlite_tables() -> None:
            Base.metadata.create_all(bind=engine)

    return app


app = create_application()
