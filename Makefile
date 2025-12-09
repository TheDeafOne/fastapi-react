.PHONY: install backend-install frontend-install backend-dev frontend-dev clean

PYTHON ?= python3
BACKEND_DIR := backend
FRONTEND_DIR := frontend

install: backend-install frontend-install
	@echo "✓ Backend and frontend dependencies installed."

backend-install:
	@if command -v uv >/dev/null 2>&1; then \
		echo "Using uv for backend deps"; \
		uv venv; \
		. .venv/bin/activate; \
		uv pip install -e $(BACKEND_DIR)[dev]; \
	else \
		echo "Using pip for backend deps"; \
		$(PYTHON) -m venv .venv; \
		. .venv/bin/activate; \
		pip install -e $(BACKEND_DIR)[dev]; \
	fi

frontend-install:
	@echo "Installing frontend deps with npm"; \
	npm --prefix $(FRONTEND_DIR) install

# Convenience runners (optional)
backend-dev:
	@uvicorn app.main:app --app-dir $(BACKEND_DIR) --reload

frontend-dev:
	@npm --prefix $(FRONTEND_DIR) run dev -- --host --port 5173

clean:
	@rm -rf .venv $(FRONTEND_DIR)/node_modules $(FRONTEND_DIR)/dist $(FRONTEND_DIR)/.vite
