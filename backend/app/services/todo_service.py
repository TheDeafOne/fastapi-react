from sqlalchemy import delete, select
from sqlalchemy.orm import Session

from app.models.todo import Todo
from app.schemas.todo import TodoCreate, TodoUpdate


def list_todos(db: Session) -> list[Todo]:
    return db.scalars(select(Todo).order_by(Todo.created_at.desc())).all()


def create_todo(db: Session, payload: TodoCreate) -> Todo:
    todo = Todo(title=payload.title, completed=payload.completed)
    db.add(todo)
    db.commit()
    db.refresh(todo)
    return todo


def update_todo(db: Session, todo_id: int, payload: TodoUpdate) -> Todo | None:
    db_todo = db.get(Todo, todo_id)
    if not db_todo:
        return None
    if payload.title is not None:
        db_todo.title = payload.title
    if payload.completed is not None:
        db_todo.completed = payload.completed
    db.commit()
    db.refresh(db_todo)
    return db_todo


def delete_todo(db: Session, todo_id: int) -> bool:
    result = db.execute(delete(Todo).where(Todo.id == todo_id))
    if result.rowcount and result.rowcount > 0:
        db.commit()
        return True
    db.rollback()
    return False
