<div align="center">

<img src="./assets/logo.svg" alt="Antigravity Dev Kit Logo" width="100" height="100" />

# Antigravity Dev Kit (`farrel-dev-kit` v2.0)

**Open-source plugin and engineering skills for Google Antigravity, Gemini Desktop, and AI coding agents.**  
Terminal Token Killer (RTK) • Ponytail Anti-Bloat Discipline • Project Doctor • Dual-AI Failover • Local MediaPipe MV3

[![Antigravity Plugin](https://img.shields.io/badge/Antigravity-Plugin%20v2.0.0-38bdf8?style=flat-square&logo=google&logoColor=white)](customization://farrel-dev-kit)
[![Bundled Skills](https://img.shields.io/badge/Skills-8%20Modules-34d399?style=flat-square)](#bundled-skills-and-cli-tools)
[![Token Reduction](https://img.shields.io/badge/Token%20Savings-60%25--90%25-a78bfa?style=flat-square)](#1-token-killer-cli)
[![Platform](https://img.shields.io/badge/Platform-Windows%20%7C%20macOS%20%7C%20Linux-0078D6?style=flat-square)](#installation)
[![Author](https://img.shields.io/badge/Author-Muhammad%20Farrel%20(@NnoeeL)-334155?style=flat-square&logo=github)](https://github.com/NnoeeL)
[![License: MIT](https://img.shields.io/badge/License-MIT-f59e0b?style=flat-square)](./LICENSE)

<br />

[Installation](#installation) •
[Why This Exists](#why-this-exists) •
[Before vs. After](#before-vs-after) •
[Architecture](#architecture) •
[Skills & CLI Tools](#bundled-skills-and-cli-tools) •
[Author](#author)

</div>

---

## Why This Exists

Long AI pair-programming sessions in Google Antigravity, Gemini Desktop, Claude Code, or Cursor consistently run into five engineering bottlenecks:

1. **Context Window Bloat ("The Re-Read Tax")**: Unfiltered terminal output (`git diff`, `npm install`, recursive directory scans leaking `node_modules/`, or hundreds of passing test lines) remains in the transcript and is re-sent on every subsequent turn.
2. **Over-Engineering & Blind Guessing**: Given a brief prompt (*"fix this"*, *"what's missing?"*), default agents often rewrite code blindly or add multi-layer wrapper abstractions instead of minimal, standard-library solutions.
3. **Windows PowerShell & Cloud-Sync Traps**: `npm` fails when PowerShell `ExecutionPolicy` blocks `npm.ps1`, cloud sync generates duplicate conflict files (`*-Legion.*`, `* (1).*`) that get committed or deployed, or local Python files like `math.py` shadow built-in standard library modules.
4. **Single-Provider AI Downtime**: Applications wired to a single LLM endpoint fail when hitting rate limits (`HTTP 429`) or upstream latency spikes.
5. **Unverified PRDs**: Contradictions inside a `PRD.md` go unnoticed until mid-implementation.

`antigravity-dev-kit` (`farrel-dev-kit` v2.0) addresses these issues in a single package containing **Always-On Global Rules (`AGENTS.md`)**, **8 On-Demand Skills**, **3 Zero-Dependency CLI Scripts**, and **3 Production Code Templates**.

---

## Before vs. After

| Area | Default Agent Behavior | With `antigravity-dev-kit` v2.0 |
| :--- | :--- | :--- |
| **Terminal & Git Output** | Raw hundreds/thousands of lines flood the context window. | Compressed via `token-killer-cli` (`tk.ps1` / `tk.sh`) — 60%–90% fewer tokens with cumulative `tk stats` telemetry. |
| **Code Design** | Introduces unnecessary wrapper classes and extra dependencies. | Enforces `ponytail-senior-discipline` (*The Ladder & YAGNI*) — minimal solutions using built-in platform APIs first. |
| **Short / Ambiguous Prompts** | Guesses blindly or outputs an unstructured wall of text. | Runs `project-doctor.mjs`, inspects the active file/cursor, and organizes findings into 3 concise categories. |
| **Full-Stack UI Preview** *(Laravel + Inertia Vue/React)* | Requires full PHP, Composer, and MySQL setup just to inspect frontend screens. | Builds a standalone Vite UI preview harness powered by mock/dummy data with zero backend setup. |
| **`PRD.md` Review** | Starts coding even when the specification contradicts itself. | Audits 6 common architectural contradiction points first and reports findings before modifying code. |
| **AI & WhatsApp Bots** | Single AI provider (fragile under rate limits) and easily pushed off-topic. | Dual-AI failover (Groq primary + Gemini fallback) paired with 2-layer topic guardrails (0-token pre-filter + grounded prompt). |

---

## Installation

Install globally (active across all workspaces in Antigravity / Gemini Desktop) or locally per workspace (`.agents/`).

### Windows (PowerShell)
```powershell
git clone https://github.com/NnoeeL/antigravity-dev-kit.git
cd antigravity-dev-kit
powershell -ExecutionPolicy Bypass -File .\install.ps1
```

### macOS / Linux / Git Bash
```bash
git clone https://github.com/NnoeeL/antigravity-dev-kit.git
cd antigravity-dev-kit
chmod +x install.sh && ./install.sh
```

**Workspace-Only Installation (`.agents/`):**
- Windows: `powershell -ExecutionPolicy Bypass -File .\install.ps1 -WorkspaceOnly`
- macOS / Linux: `./install.sh --workspace`

Once installed in Antigravity, manage or toggle the plugin at: **[farrel-dev-kit](customization://farrel-dev-kit)**.

---

## Architecture

```mermaid
flowchart TD
    U["Developer Prompt\n(Short Prompt, Bug Report, or Full PRD)"] --> R["Always-On Global Rules\n(rules/AGENTS.md)"]

    R -->|"Environment Guard"| W["Cross-Platform & Windows Guard\n- Auto npm.cmd on PowerShell\n- Cloud-Sync Conflict Detection\n- Python Stdlib Shadowing Check"]
    R -->|"Context Compression"| TK["Token Killer CLI Proxy\n- 60%-90% Terminal Token Reduction\n- Cumulative Token Gain Telemetry"]
    R -->|"Code Discipline"| PT["Ponytail Senior Mindset\n- The Ladder & YAGNI Principle\n- Trace Real Execution Paths"]

    U -->|"Progressive Disclosure\n(Loaded On-Demand per Task)"| S["8 Specialized Skills + CLI Scripts & Templates"]

    S --> S1["1. token-killer-cli\n(tk.ps1 + tk.sh + tk stats)"]
    S --> S2["2. ponytail-senior-discipline\n(review / audit / debt)"]
    S --> S3["3. clarify-and-project-audit\n(project-doctor.mjs + UI Preview)"]
    S --> S4["4. prd-architect-and-execution\n(6-Point Contradiction Auditor)"]
    S --> S5["5. dual-ai-groq-gemini\n(Node.js & Python Failover SDKs)"]
    S --> S6["6. whatsapp-bot-umkm-guardrails\n(Baileys/Meta + 2-Layer Filter)"]
    S --> S7["7. local-vision-mediapipe-builder\n(MV3 IIFE + evaluate-knn-dataset.mjs)"]
    S --> S8["8. readme-showcase-generator\n(Clean Technical README Builder)"]
```

---

## Bundled Skills and CLI Tools

All skills use Antigravity's **Progressive Disclosure** — consuming zero context tokens at idle and loading full instructions only when relevant.

---

### 1. `token-killer-cli`
- **Skill Guide:** [`skills/token-killer-cli/SKILL.md`](./skills/token-killer-cli/SKILL.md)
- **CLI Executables:** [`scripts/tk.ps1`](./skills/token-killer-cli/scripts/tk.ps1) (PowerShell) & [`scripts/tk.sh`](./skills/token-killer-cli/scripts/tk.sh) (Bash)
- **Summary:**
  - Inspired by RTK (Rust Token Killer) with no Rust compilation required.
  - Strips ANSI codes, collapses passing test lines, excludes heavy directories (`node_modules`, `.git`, `.next`, `dist`, `vendor`, `.wrangler`), extracts compiler/runtime error lines, and tracks cumulative token savings.
- **Usage:**
  ```powershell
  # Clean workspace directory summary
  powershell -ExecutionPolicy Bypass -File .\skills\token-killer-cli\scripts\tk.ps1 tree .

  # Run any build or linter with output compression
  powershell -ExecutionPolicy Bypass -File .\skills\token-killer-cli\scripts\tk.ps1 run "npm.cmd run build"

  # Run test suites (collapses passing tests; prints full trace only on failures)
  powershell -ExecutionPolicy Bypass -File .\skills\token-killer-cli\scripts\tk.ps1 test "npm.cmd test"

  # View cumulative token savings
  powershell -ExecutionPolicy Bypass -File .\skills\token-killer-cli\scripts\tk.ps1 stats
  ```
  ```text
  ==============================================
   TOKEN KILLER (tk.ps1) EFFICIENCY GAIN
  ==============================================
   Commands Compressed : 12
   Raw Tokens          : ~18,420
   Compressed Tokens   : ~2,150
   Total Tokens Saved  : ~16,270 (88.3% reduction)
  ==============================================
  ```

---

### 2. `ponytail-senior-discipline`
- **Skill Guide:** [`skills/ponytail-senior-discipline/SKILL.md`](./skills/ponytail-senior-discipline/SKILL.md)
- **Summary:**
  - Enforces **The Ladder & YAGNI** (*Config/CSS -> Standard Library -> Existing Repo Pattern*) so the agent stops at the simplest working solution.
  - Includes three on-demand audit procedures:
    - `ponytail-review`: Evaluates diffs/files for `[BUG]`, `[SECURITY]`, `[BLOAT]`, and `[NIT]`.
    - `ponytail-audit`: Scans for oversized files (>800 lines), redundant dependencies, and missing error handling.
    - `ponytail-debt`: Collects `TODO`, `FIXME`, placeholder credentials, and unimplemented UI hooks into a Technical Debt Ledger.

---

### 3. `clarify-and-project-audit`
- **Skill Guide:** [`skills/clarify-and-project-audit/SKILL.md`](./skills/clarify-and-project-audit/SKILL.md)
- **Diagnostic Script:** [`scripts/project-doctor.mjs`](./skills/clarify-and-project-audit/scripts/project-doctor.mjs)
- **Summary:**
  - Turns short or open-ended prompts (*"what should I add next?"*, *"fix this"*, *"how do I run this?"*) into a structured diagnosis.
  - Runs `node project-doctor.mjs .` (zero dependencies) to detect:
    1. Cloud-sync conflict duplicates (OneDrive `*-Legion`, `*-<Hostname>`, Google Drive `* (1).*`, Dropbox `*-conflict*`).
    2. Python standard library shadowing files (`math.py`, `random.py`, `json.py`, `datetime.py`).
    3. Hardcoded API keys (`gsk_`, `AIzaSy`, `EAA`, `sk-`).
    4. Missing `.env`, `node_modules/`, or `vendor/` directories.
  - Includes a **UI-Only Preview Mode** procedure to preview full-stack frontend pages with mock data when no local database or PHP runtime is installed.

---

### 4. `prd-architect-and-execution`
- **Skill Guide:** [`skills/prd-architect-and-execution/SKILL.md`](./skills/prd-architect-and-execution/SKILL.md)
- **Summary:**
  - **Pre-Code PRD Audit Mode**: Checks `PRD.md` against 6 common architectural contradictions (BYOK client-side keys vs. server endpoints, AI mode vs. Rule-Based offline fallback, multi-step wizard state flow, Guest export vs. Auth database requirements, and Cloudflare Pages Edge runtime vs. native Node modules) and reports findings before editing code.
  - **PRD Drafting & Execution Modes**: Converts rough ideas into phased specifications or executes full PRDs with zero-dependency local PNG/SVG asset generators.

---

### 5. `dual-ai-groq-gemini`
- **Skill Guide:** [`skills/dual-ai-groq-gemini/SKILL.md`](./skills/dual-ai-groq-gemini/SKILL.md)
- **Code Templates:**
  - Node.js / ESM: [`templates/DualAIService.js`](./skills/dual-ai-groq-gemini/templates/DualAIService.js)
  - Python (`openai` SDK): [`templates/dual_ai.py`](./skills/dual-ai-groq-gemini/templates/dual_ai.py)
- **Summary:**
  - Routes requests to **Groq** (`llama-3.1-8b-instant` / `llama-3.3-70b-versatile`) for low latency (~0.3–1s) and automatically fails over to **Google Gemini** (`gemini-2.5-flash`) via `withTimeout` (`Promise.race`) on rate limits, timeouts, or missing keys.
  - Includes universal OpenAI-compatible `.env` presets (Groq, Gemini, OpenRouter, local Ollama) plus BYOK (`localStorage`) and deterministic offline fallback patterns.

---

### 6. `whatsapp-bot-umkm-guardrails`
- **Skill Guide:** [`skills/whatsapp-bot-umkm-guardrails/SKILL.md`](./skills/whatsapp-bot-umkm-guardrails/SKILL.md)
- **Code Template:** [`templates/guardrails-template.js`](./skills/whatsapp-bot-umkm-guardrails/templates/guardrails-template.js)
- **Summary:**
  - Blueprint for business/store WhatsApp Customer Service bots supporting both `@whiskeysockets/baileys` (QR WebSocket) and Meta WhatsApp Cloud API (`v25.0` Express Webhook).
  - **2-Layer Topic Guardrails**:
    1. *Layer 1 (0-Token Pre-Filter)*: Instant `/menu` and `/reset` commands, per-user anti-spam cooldown, bilingual prompt-injection/jailbreak blocker, and off-topic regex filter.
    2. *Layer 2 (Grounded System Prompt)*: Answers strictly from the configured catalog, never fabricates prices, and politely declines out-of-scope questions.

---

### 7. `local-vision-mediapipe-builder`
- **Skill Guide:** [`skills/local-vision-mediapipe-builder/SKILL.md`](./skills/local-vision-mediapipe-builder/SKILL.md)
- **Evaluator Script:** [`scripts/evaluate-knn-dataset.mjs`](./skills/local-vision-mediapipe-builder/scripts/evaluate-knn-dataset.mjs)
- **Summary:**
  - Playbook for 100% client-side Computer Vision applications (Chrome Extension Manifest V3, Web Photobooth AR Face Canvas, and Python CustomTkinter desktop apps).
  - Covers translation- and scale-invariant 21-point hand landmark normalization (63-D vector), sub-5ms distance-weighted KNN + `StabilityBuffer` frame consensus, Vite self-contained IIFE bundling + Shadow DOM isolation for Chrome MV3, and an automated LOOCV dataset accuracy & confusion-pair evaluator (`evaluate-knn-dataset.mjs`).

---

### 8. `readme-showcase-generator`
- **Skill Guide:** [`skills/readme-showcase-generator/SKILL.md`](./skills/readme-showcase-generator/SKILL.md)
- **Summary:**
  - Generates clean, human-crafted technical `README.md` files (zero emoji clutter / zero AI-slop formatting) complete with flat badges, Mermaid architecture diagrams, tech stack tables, annotated directory trees, Windows-friendly setup commands (`npm.cmd`), and dynamic author detection from `git config` / `package.json`.

---

## Repository Structure

```text
antigravity-dev-kit/
├── plugin.json                                           # Antigravity Plugin Manifest (v2.0.0)
├── install.ps1                                           # 1-Click Installer for Windows PowerShell
├── install.sh                                            # 1-Click Installer for macOS / Linux / Git Bash
├── .gitignore                                            # Git ignore rules
├── LICENSE                                               # MIT Open-Source License
├── README.md                                             # Documentation
├── assets/
│   └── logo.svg                                          # Vector plugin icon
├── rules/
│   └── AGENTS.md                                         # Always-On Global Engineering & RTK/Ponytail Rules
└── skills/
    ├── clarify-and-project-audit/
    │   ├── SKILL.md                                      # Bilingual Clarify-First & UI-Preview skill
    │   └── scripts/
    │       └── project-doctor.mjs                        # Zero-dep repo health & conflict scanner
    ├── prd-architect-and-execution/
    │   └── SKILL.md                                      # 6-Point PRD Auditor & Phased Execution
    ├── dual-ai-groq-gemini/
    │   ├── SKILL.md                                      # Multi-Provider AI Failover architecture
    │   └── templates/
    │       ├── DualAIService.js                          # Node.js Groq + Gemini failover class
    │       └── dual_ai.py                                # Python OpenAI-compatible failover client
    ├── whatsapp-bot-umkm-guardrails/
    │   ├── SKILL.md                                      # Baileys & Meta Cloud API Bot blueprint
    │   └── templates/
    │       └── guardrails-template.js                    # Reusable 2-layer topic & anti-jailbreak filter
    ├── local-vision-mediapipe-builder/
    │   ├── SKILL.md                                      # Local MediaPipe, AR Canvas & Chrome MV3
    │   └── scripts/
    │       └── evaluate-knn-dataset.mjs                  # Standalone LOOCV accuracy & dataset health auditor
    ├── token-killer-cli/
    │   ├── SKILL.md                                      # 60%-90% Terminal Token Compression guide
    │   └── scripts/
    │       ├── tk.ps1                                    # PowerShell compressor + token gain telemetry
    │       └── tk.sh                                     # Bash compressor for macOS / Linux
    ├── ponytail-senior-discipline/
    │   └── SKILL.md                                      # The Ladder, YAGNI & Senior Code Review
    └── readme-showcase-generator/
        └── SKILL.md                                      # Clean technical README builder
```

---

## Author

Created and maintained by **Muhammad Farrel (Noel)**  
Undergraduate Informatics Engineering — Universitas Siliwangi (UNSIL)

- Portfolio: [nnoel.my.id](https://nnoel.my.id/) • [nnoeel.github.io](https://nnoeel.github.io/)
- GitHub: [@NnoeeL](https://github.com/NnoeeL)
- Instagram: [@nnoelfr](https://www.instagram.com/nnoelfr/)
- TikTok: [@nno3el](https://www.tiktok.com/@nno3el)

---

## License

Released under the [MIT License](./LICENSE).
