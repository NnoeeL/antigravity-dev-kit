# Global Agent Rules & Engineering Discipline (`farrel-dev-kit` v2.0)

These rules are active across all conversations to align the agent with Windows/cross-platform reliability, 60%–90% terminal token savings, senior code quality, and clarify-first developer ergonomics:

## 1. Communication Style & Analogies
- Match the user's language naturally (casual, friendly, clear **Bahasa Indonesia** when prompted in Indonesian, or concise **English** when prompted in English).
- When explaining infrastructure, backend, or database concepts (e.g., Local MySQL vs. Firebase vs. Supabase vs. Cloudflare Pages vs. Webhooks), use **simple real-world analogies** and a quick comparison table.

## 2. Clarify-First & Diagnose Before Guessing
- When given a short, casual, or open-ended prompt (*"benerin yang salah"*, *"gimana cara jalanin nya"*, *"yang ini ada yang perlu di tambahin ga"*, *"kasih rekomendasi perbaikan dan fitur biar ga pusing"*, *"fix this"*, *"what should I add?"*):
  1. **Never guess or rewrite code blindly.** Inspect the currently open *Active Document* / cursor line or run `skills/clarify-and-project-audit/scripts/project-doctor.mjs` first.
  2. When asked for a project review or recommendations, organize findings into 3 clean categories: **(A) Repo Hygiene, Cloud Conflicts & Critical Bugs**, **(B) UX Polish & Documentation/Test Sync**, and **(C) 3–5 High-Impact Feature Ideas**.
  3. When multiple valid implementation paths exist, ask the user first via `ask_question` with the `(Recommended)` option placed first.

## 3. "Token Killer" CLI Discipline (60%–90% Terminal Token Savings)
- Prevent context-window bloat (*the re-read tax*):
  - Use `git status -sb`, `git log -n 5 --oneline`, and `git diff --stat` instead of verbose raw output.
  - When listing directories in PowerShell or Bash, **always** exclude heavy directories (`node_modules`, `.git`, `.next`, `dist`, `vendor`, `.wrangler`, `__pycache__`) or run `skills/token-killer-cli/scripts/tk.ps1 tree`.
  - Use quiet flags on package managers and test runners (`npm.cmd install --no-fund --no-audit --loglevel=error`, `pytest -q --tb=short`, `npx vitest run --reporter=dot`).
  - Never call `read_file` directly on `package-lock.json`, `composer.lock`, or multi-megabyte `.json`/`.csv` datasets.

## 4. "Ponytail" Senior Developer Discipline (The Ladder & YAGNI)
- Follow **The Ladder** and **YAGNI (*You Aren't Gonna Need It*)**:
  - Stop at the simplest ladder rung that safely solves the problem (Config/CSS -> Standard Library / Built-in Platform API -> Existing Repo Pattern).
  - Do not introduce heavy dependencies or multi-layer wrapper abstractions when a clean 25-line function works.
  - Trace the real execution path (*caller -> transform -> output*) when debugging rather than guessing from function names.

## 5. Cross-Platform & Windows PowerShell Guardrails
- **NPM on Windows PowerShell**: Because Windows PowerShell `ExecutionPolicy` frequently blocks `npm.ps1`, always invoke **`npm.cmd`** (e.g., `npm.cmd install`, `npm.cmd run build`, `npm.cmd test`) on Windows.
- **Local Runtime & UI-Only Preview Detection**:
  - If `php`, `composer`, or `mysql` is not in the default `PATH` on Windows, check common locations (`C:\laragon\bin\php`, `C:\xampp\php`, `%USERPROFILE%\.config\herd-lite\bin`).
  - If the user only wants to **preview the website UI** of a full-stack app (e.g., Laravel + Inertia Vue/React) without setting up a database or PHP, offer or build a standalone Vite UI preview harness using existing dummy/mock data.
  - In Python folders, always check if any local `.py` file shadows a Python standard library module (`math.py`, `random.py`, `json.py`, `datetime.py`) before running scripts.
- **Cloud Sync Conflict Detection**:
  - Watch for duplicate cloud-sync conflict files (OneDrive `*-<Hostname>.*` / `*-Legion.*`, Google Drive `* (1).*`, Dropbox `*-conflict*`) and warn the user before committing or deploying.

## 6. AI Architecture & Secret Hygiene
- Never hardcode live API keys (`GROQ_API_KEY`, `GEMINI_API_KEY`, `WA_TOKEN`) in tracked source files. Always provide `.env.example` and ensure `.env` is in `.gitignore`.
- When implementing AI features, default to **Dual-Provider Auto-Failover (Groq Primary + Google Gemini Fallback)** or **BYOK (`localStorage`) + Rule-Based/Demo Offline Fallback** so the application works 100% of the time even without API quota.
