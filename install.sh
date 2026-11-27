#!/usr/bin/env bash
# 1-Click Installer for Farrel Dev Kit (farrel-dev-kit v2.0) — macOS / Linux / Git Bash
set -euo pipefail

SRC_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

if [[ "${1:-}" == "--workspace" ]]; then
  DEST_DIR="$(pwd)/.agents"
  echo "📦 Installing Farrel Dev Kit into workspace ($DEST_DIR)..."
  mkdir -p "$DEST_DIR"
  cp -R "$SRC_DIR/rules" "$SRC_DIR/skills" "$DEST_DIR/"
  echo "✅ Installed to workspace: $DEST_DIR"
  exit 0
fi

GLOBAL_DIR="$HOME/.gemini/config/plugins/farrel-dev-kit"
echo "🚀 Installing Farrel Dev Kit v2.0 to Antigravity Global Plugins..."
mkdir -p "$GLOBAL_DIR"

for item in plugin.json README.md LICENSE assets rules skills; do
  if [[ -e "$SRC_DIR/$item" ]]; then
    cp -R "$SRC_DIR/$item" "$GLOBAL_DIR/"
  fi
done

chmod +x "$GLOBAL_DIR/skills/token-killer-cli/scripts/tk.sh" 2>/dev/null || true

echo "✅ Successfully installed Farrel Dev Kit v2.0!"
echo "📍 Location : $GLOBAL_DIR"
echo "🔗 Open in Antigravity: customization://farrel-dev-kit"
