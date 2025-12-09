from sqlalchemy import create_engine
from sqlalchemy.engine.url import make_url, URL
from sqlalchemy.orm import sessionmaker

from ..core.config import settings


def _connect_args(url: URL) -> dict:
    # SQLite needs check_same_thread disabled for use across threads in FastAPI.
    return {"check_same_thread": False} if url.drivername.startswith("sqlite") else {}


def is_sqlite_url(db_url: str) -> bool:
    return make_url(db_url).drivername.startswith("sqlite")


_url = make_url(settings.database_url)
engine = create_engine(settings.database_url, future=True, connect_args=_connect_args(_url))
SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)

__all__ = ["engine", "SessionLocal", "is_sqlite_url"]
