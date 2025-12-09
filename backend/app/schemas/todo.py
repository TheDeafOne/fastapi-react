from datetime import datetime

from pydantic import BaseModel, Field


class TodoBase(BaseModel):
    title: str = Field(..., max_length=255)


class TodoCreate(TodoBase):
    completed: bool = False


class TodoUpdate(BaseModel):
    title: str | None = Field(None, max_length=255)
    completed: bool | None = None


class TodoRead(TodoBase):
    id: int
    completed: bool
    created_at: datetime
    updated_at: datetime | None

    class Config:
        from_attributes = True
