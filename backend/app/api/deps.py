from collections.abc import Generator

from ..db.session import SessionLocal


def get_db() -> Generator:
    """Yield a SQLAlchemy session and ensure closure after request."""
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()
