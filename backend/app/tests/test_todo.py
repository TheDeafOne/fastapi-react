from fastapi.testclient import TestClient
from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker

from app.api.deps import get_db
from app.db.base import Base
from app.main import app
from app.models.todo import Todo


SQLALCHEMY_DATABASE_URL = "sqlite:///:memory:"
engine = create_engine(SQLALCHEMY_DATABASE_URL, connect_args={"check_same_thread": False})
TestingSessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)
Base.metadata.create_all(bind=engine)


def override_get_db():
    db = TestingSessionLocal()
    try:
        yield db
    finally:
        db.close()


app.dependency_overrides[get_db] = override_get_db
client = TestClient(app)


def test_create_and_list_todo():
    # create
    resp = client.post("/api/v1/todos", json={"title": "first todo"})
    assert resp.status_code == 201
    data = resp.json()
    assert data["title"] == "first todo"
    assert data["completed"] is False

    # list
    resp = client.get("/api/v1/todos")
    assert resp.status_code == 200
    todos = resp.json()
    assert len(todos) == 1
    assert todos[0]["title"] == "first todo"


def test_toggle_and_delete_todo():
    resp = client.post("/api/v1/todos", json={"title": "to toggle"})
    todo_id = resp.json()["id"]

    resp = client.patch(f"/api/v1/todos/{todo_id}", json={"completed": True})
    assert resp.status_code == 200
    assert resp.json()["completed"] is True

    resp = client.delete(f"/api/v1/todos/{todo_id}")
    assert resp.status_code == 204

    resp = client.get("/api/v1/todos")
    assert resp.status_code == 200
    assert resp.json() == []
