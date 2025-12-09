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

## Conventions

- API routes are prefixed with `/api` and versioned (`/v1`).
- Centralized auth helpers live in `backend/app/core/security.py`.
- Shared axios client at `frontend/src/lib/api-client.ts`.
- Add domain-specific features under `frontend/src/features/` and `backend/app/services/`.
