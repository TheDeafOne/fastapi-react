.PHONY: install backend-install frontend-install backend-dev frontend-dev clean

PYTHON ?= python3
BACKEND_DIR := backend
FRONTEND_DIR := frontend
VENV_DIR := .venv
VENV_BIN := $(VENV_DIR)/bin

install: backend-install frontend-install
	@echo "✓ Backend and frontend dependencies installed."

backend-install:
	@# Create venv only if missing, then install with uv if present, else pip.
	@if [ ! -d $(VENV_DIR) ]; then \
		if command -v uv >/dev/null 2>&1; then \
			echo "Creating venv with uv"; \
			uv venv; \
		else \
			echo "Creating venv with $(PYTHON) -m venv"; \
			$(PYTHON) -m venv $(VENV_DIR); \
		fi; \
	else \
		echo "Reusing existing virtualenv $(VENV_DIR)"; \
	fi; \
	if command -v uv >/dev/null 2>&1; then \
		echo "Installing backend deps with uv"; \
		. $(VENV_BIN)/activate && uv pip install -e $(BACKEND_DIR)[dev]; \
	else \
		echo "Installing backend deps with pip"; \
		. $(VENV_BIN)/activate && pip install -e $(BACKEND_DIR)[dev]; \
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
