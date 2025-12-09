# FastAPI + React + shadcn Template

A lightweight monorepo scaffold for building a FastAPI backend with a React/TypeScript frontend (Vite + shadcn + Tailwind).

## Layout

- `backend/` — FastAPI app, settings, DB session, and versioned API router.
- `frontend/` — Vite/React/TS app with shadcn-ready structure.
- `infra/` — Dockerfiles and docker-compose for local orchestration.
- `scripts/` — helper scripts and one-liners.
- `.env.example` — copy to `.env` and fill in secrets/URLs.

## Quickstart

```bash
# Backend (choose pip or uv)
# Using pip
python -m venv .venv && source .venv/bin/activate
pip install -e backend[dev]
uvicorn app.main:app --reload --app-dir backend

# Using uv (https://github.com/astral-sh/uv)
uv venv
source .venv/bin/activate
uv pip install -e backend[dev]
uvicorn app.main:app --reload --app-dir backend

# Frontend
cd frontend
npm install
npm run dev
```

Backend API will be available at `http://localhost:8000/api/v1/health`.

## Demo: full-stack Todo

- Backend routes (SQLite-backed by default):
  - `GET /api/v1/todos` — list
  - `POST /api/v1/todos` — create (`{ "title": "..." }`)
  - `PATCH /api/v1/todos/{id}` — update/toggle (`{ "completed": true }`)
  - `DELETE /api/v1/todos/{id}` — remove
- Frontend: open `http://localhost:5173` and use the Todo card; it exercises create/list/update/delete end to end.

## Conventions

- API routes are prefixed with `/api` and versioned (`/v1`).
- Centralized auth helpers live in `backend/app/core/security.py`.
- Shared axios client at `frontend/src/lib/api-client.ts`.
- Add domain-specific features under `frontend/src/features/` and `backend/app/services/`.

## Database (default SQLite, swap anytime)

- Default config uses SQLite: `DATABASE_URL=sqlite:///./app.db` (in repo root). Tables are auto-created on startup.
- To switch databases, set `DATABASE_URL` to your driver URL in `.env`, e.g.:
  - PostgreSQL: `postgresql+psycopg://user:password@localhost:5432/app`
  - MySQL/MariaDB: `mysql+mysqlconnector://user:password@localhost:3306/app`
- Install a compatible driver for your DB:
  - Postgres: `pip install "psycopg[binary]"` or `uv pip install "psycopg[binary]"`.
  - MySQL/MariaDB: `pip install mysqlclient` or `pip install mysql-connector-python`.
- Alembic is configured via `backend/alembic.ini`; update `sqlalchemy.url` to match `DATABASE_URL` before running migrations.
