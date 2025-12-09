#!/usr/bin/env bash
# Simple helper to run backend and frontend concurrently for local dev.
set -euo pipefail

backend_pid=""
frontend_pid=""

cleanup() {
  [[ -n "$backend_pid" ]] && kill "$backend_pid" 2>/dev/null || true
  [[ -n "$frontend_pid" ]] && kill "$frontend_pid" 2>/dev/null || true
}

trap cleanup EXIT

uvicorn app.main:app --app-dir backend --reload &
backend_pid=$!

npm --prefix frontend run dev &
frontend_pid=$!

wait
