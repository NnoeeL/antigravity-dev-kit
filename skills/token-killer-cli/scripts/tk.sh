#!/usr/bin/env bash
# Token Killer (tk.sh) v2.0 - Cross-Platform RTK-Style CLI Output Compressor (macOS / Linux / Git Bash)
# Modes: tree | git | run | test

set -uo pipefail

MODE="${1:-tree}"
TARGET="${2:-.}"

strip_ansi() {
  sed -E 's/\x1b\[[0-9;]*[a-zA-Z]//g'
}

case "$MODE" in
  tree)
    echo "=== WORKSPACE TREE ($TARGET) ==="
    find "$TARGET" -maxdepth 2 \
      -not -path '*/node_modules*' \
      -not -path '*/.git*' \
      -not -path '*/.next*' \
      -not -path '*/dist*' \
      -not -path '*/build*' \
      -not -path '*/vendor*' \
      -not -path '*/__pycache__*' \
      -not -path '*/.wrangler*' \
      -not -path '*/.venv*' | head -n 60
    ;;
  git)
    echo "=== GIT STATUS (COMPACT) ==="
    git status -sb 2>&1 | head -n 40
    echo ""
    echo "=== RECENT COMMITS (TOP 5) ==="
    git log -n 5 --oneline --decorate 2>&1
    echo ""
    echo "=== DIFF STAT ==="
    git diff --stat 2>&1 | tail -n 25
    ;;
  run|test)
    RAW_OUT=$(eval "$TARGET" 2>&1 | strip_ansi)
    EXIT_CODE=$?
    TOTAL_LINES=$(printf "%s\n" "$RAW_OUT" | sed '/^[[:space:]]*$/d' | wc -l | tr -d ' ')
    echo "=== TK ${MODE^^}: $TARGET (exit: $EXIT_CODE, lines: $TOTAL_LINES) ==="
    if [ "$TOTAL_LINES" -le 40 ]; then
      printf "%s\n" "$RAW_OUT"
    else
      echo "--- HEAD (8 lines) ---"
      printf "%s\n" "$RAW_OUT" | head -n 8
      echo "--- DIAGNOSTICS / ERRORS ---"
      printf "%s\n" "$RAW_OUT" | grep -iE "(error|fail|failed|exception|fatal|warn)" | head -n 25 || true
      echo "--- TAIL (12 lines) ---"
      printf "%s\n" "$RAW_OUT" | tail -n 12
    fi
    exit $EXIT_CODE
    ;;
  *)
    echo "Usage: tk.sh [tree|git|run|test] [target/command]"
    exit 1
    ;;
esac
