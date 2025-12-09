#!/usr/bin/env bash
set -euo pipefail

# Determine the project root as the directory where this script lives,
# so you can run it from subdirectories too.
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
PROJECT_ROOT="$SCRIPT_DIR"
CODEX_DIR="$PROJECT_ROOT/.codex"
GLOBAL_CODEX_DIR="$HOME/.codex"

echo "Using project root: $PROJECT_ROOT"
echo "Using CODEX_HOME:   $CODEX_DIR"

# 1. Ensure .codex directory exists
if [ ! -d "$CODEX_DIR" ]; then
  echo "Creating $CODEX_DIR ..."
  mkdir -p "$CODEX_DIR"
fi

# 2. Seed auth.json from global Codex config, if present and no local auth yet
if [ ! -f "$CODEX_DIR/auth.json" ]; then
  if [ -f "$GLOBAL_CODEX_DIR/auth.json" ]; then
    echo "Copying auth.json from $GLOBAL_CODEX_DIR to $CODEX_DIR ..."
    cp "$GLOBAL_CODEX_DIR/auth.json" "$CODEX_DIR/auth.json"
  else
    echo "Warning: No global auth.json found at $GLOBAL_CODEX_DIR."
    echo "Codex may prompt you to log in the first time."
  fi
fi

CONFIG_PATH="$CODEX_DIR/config.toml"

# 3. Create a starter config.toml if it doesn't exist
if [ ! -f "$CONFIG_PATH" ]; then
  echo "Creating starter config.toml at $CONFIG_PATH ..."
  cat > "$CONFIG_PATH" << 'EOF'
# Project-local Codex configuration

model = "gpt-5-codex"
approval_policy = "on-request"

# Example MCP servers. Customize/remove as needed.

[mcp_servers.context7]
command = "npx"
args = ["-y", "@upstash/context7-mcp"]

[mcp_servers.shadcn]
command = "npx"
args = ["shadcn@latest", "mcp"]

EOF
else
  echo "Using existing config.toml at $CONFIG_PATH"
fi

# 4. Point Codex to this project's .codex directory
export CODEX_HOME="$CODEX_DIR"

# 5. Run Codex with any arguments passed through
echo "Starting Codex with project-scoped MCP servers..."
exec codex "$@"
