# FastAPI + React/TS/Shadcn Project Template Structure

## Top-level Layout

    your-template/
    ├── backend/
    ├── frontend/
    ├── infra/
    ├── scripts/
    ├── .env.example
    ├── .gitignore
    ├── pyproject.toml
    ├── package.json
    └── README.md

## Backend Structure (FastAPI)

    backend/
    ├── app/
    │   ├── core/
    │   │   ├── config.py
    │   │   ├── security.py
    │   │   └── logging.py
    │   ├── db/
    │   │   ├── base.py
    │   │   ├── session.py
    │   │   └── migrations/
    │   ├── models/
    │   ├── schemas/
    │   ├── api/
    │   │   ├── deps.py
    │   │   ├── v1/
    │   │   └── router.py
    │   ├── services/
    │   ├── tests/
    │   └── main.py
    ├── alembic.ini
    ├── pyproject.toml
    └── uvicorn_config.py

## Frontend Structure (React + TS + shadcn)

    frontend/
    ├── src/
    │   ├── app/
    │   ├── components/
    │   │   └── ui/
    │   ├── features/
    │   ├── lib/
    │   ├── store/
    │   ├── styles/
    │   ├── main.tsx
    │   └── vite-env.d.ts
    ├── public/
    ├── index.html
    ├── package.json
    └── tailwind.config.cjs

## Shared Conventions

-   Env naming consistency
-   `/api` prefix for backend routes
-   Centralized auth logic in backend `core/security.py` and frontend
    `features/auth/`
-   axios client at `frontend/src/lib/api-client.ts`

## Recommended Tooling

### Backend

-   pytest
-   black, ruff, mypy

### Frontend

-   vitest
-   eslint, prettier, tsc

## Optional Docker Structure

    infra/
    ├── docker-compose.yml
    ├── backend.Dockerfile
    └── frontend.Dockerfile

## TL;DR Template Snapshot

    your-template/
    ├── backend/app/
    │   ├── core/
    │   ├── db/
    │   ├── models/
    │   ├── schemas/
    │   ├── services/
    │   ├── api/
    │   ├── tests/
    │   └── main.py
    └── frontend/src/
        ├── app/
        ├── components/ui/
        ├── features/
        ├── lib/
        ├── store/
        ├── styles/
        └── main.tsx
