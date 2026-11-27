---
name: token-killer-cli
description: >-
  Use this skill to drastically reduce LLM token consumption (60%-90%) when running terminal commands,
  git operations, package installs, builds, directory listings, and test suites (inspired by RTK /
  Rust Token Killer). Includes cross-platform PowerShell (tk.ps1) and Bash (tk.sh) compressors with
  cumulative token-savings telemetry (tk stats / tk gain).
---

# Token Killer CLI (`token-killer-cli` — Cross-Platform RTK Engine)

Inspired by **RTK (Rust Token Killer)**, this skill cuts terminal output token consumption by **60%–90%** across Windows PowerShell (`tk.ps1`) and macOS/Linux Bash (`tk.sh`) with **zero Rust compilation required**.

## Why This Matters ("The Re-Read Tax")
Every verbose terminal output (a recursive directory listing that leaks `node_modules`, a 500-line `npm install` or `git diff`, or 200 passing test logs) remains in the conversation history and is **re-sent on every subsequent turn**. Compressing command output at the source saves massive context budget and keeps the agent fast and accurate.

---

## 1. Built-In CLI Proxy Scripts (`tk.ps1` & `tk.sh`)

This skill ships with two zero-dependency executable scripts inside `./scripts/`:
- **Windows PowerShell**: [scripts/tk.ps1](./scripts/tk.ps1)
- **macOS / Linux Bash**: [scripts/tk.sh](./scripts/tk.sh)

### Supported Modes

| Mode | Example Command | What It Does |
| :--- | :--- | :--- |
| **`tree`** | `tk.ps1 tree .` | Prints a compact, token-friendly workspace summary (auto-blocking `node_modules`, `.git`, `.next`, `dist`, `vendor`, `.wrangler`, `__pycache__`) with file counts and sizes. |
| **`git`** | `tk.ps1 git` | Runs `git status -sb`, `git log -n 5 --oneline --decorate`, and `git diff --stat` in a single compact block. |
| **`test`** | `tk.ps1 test "npm.cmd test"` | Runs a test suite, strips spinners/ANSI, summarizes total PASS count, and outputs full stack traces **ONLY for failed tests**. |
| **`run`** | `tk.ps1 run "npm.cmd run build"` | Executes any build/install/lint command, strips ANSI & duplicate blank lines, extracts error/warning diagnostics, and truncates verbose middle noise. |
| **`stats`** / **`gain`** | `tk.ps1 stats` | Displays cumulative token savings (`~/.gemini/tk-stats.json`): total commands compressed, raw vs. compressed tokens, and average percentage saved. |

### Quick Usage (Windows PowerShell)
```powershell
# Inspect workspace structure cleanly
powershell -ExecutionPolicy Bypass -File "$HOME\.gemini\config\plugins\farrel-dev-kit\skills\token-killer-cli\scripts\tk.ps1" tree .

# Run a build or test with automatic compression & token tracking
powershell -ExecutionPolicy Bypass -File "$HOME\.gemini\config\plugins\farrel-dev-kit\skills\token-killer-cli\scripts\tk.ps1" run "npm.cmd run build"

# Check how many tokens you've saved so far
powershell -ExecutionPolicy Bypass -File "$HOME\.gemini\config\plugins\farrel-dev-kit\skills\token-killer-cli\scripts\tk.ps1" stats
```

---

## 2. Direct Command Auto-Rewrite Cheatsheet

Even when calling raw shell commands directly, always apply these token-saving rewrites:

| Task | ❌ Verbose (Never Run) | ✅ Token-Killer Rewrite (Saves 70%–90%) |
| :--- | :--- | :--- |
| **Git Status** | `git status` | `git status -sb` |
| **Git Diff** | `git diff` | `git diff --stat` then `git diff -U2 -- <file>` |
| **Git Log** | `git log` | `git log -n 5 --oneline --decorate` |
| **NPM Install (Windows)** | `npm install` | `npm.cmd install --no-fund --no-audit --loglevel=error` |
| **Pytest** | `pytest -vv` | `pytest -q --tb=short --no-header` |
| **Vitest / Jest** | `npx vitest run` | `npx vitest run --reporter=dot` |
| **File Search** | Unfiltered recursive grep | Exclude `node_modules`, `.git`, `.next`, `dist`, `package-lock.json`, `*.jsonl` and cap output (`Select-Object -First 30` or `head -n 30`) |

---

## 3. File Reading & Batching Guardrails
1. **Never `read_file` on Lockfiles or Large Datasets**: Never read `package-lock.json`, `composer.lock`, `pnpm-lock.yaml`, or multi-megabyte `.json`/`.csv` datasets directly into context. Use a one-line `node -e` or `python -c` command to inspect keys and counts.
2. **Batch Independent Checks**: Chain verification steps in one shell invocation (`node --check src/index.js ; git status -sb`) to avoid extra round-trip turns.
