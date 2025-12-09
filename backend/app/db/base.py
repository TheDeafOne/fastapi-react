from sqlalchemy.orm import declarative_base

Base = declarative_base()

# Import models so Alembic and metadata.create_all see them.
# pylint/ruff may complain about unused imports; they are intentional.
try:
    from app.models.todo import Todo  # noqa: F401
except Exception:  # pragma: no cover - during early app init
    Todo = None

__all__ = ["Base"]
