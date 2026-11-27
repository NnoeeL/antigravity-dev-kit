<div align="center">

<img src="./assets/logo.svg" alt="Antigravity Dev Kit Logo" width="120" height="120" />

# ⚡ Antigravity Dev Kit (`farrel-dev-kit` v2.0)

> **All-in-One Open-Source Plugin & 8 Engineering Skills for Google Antigravity, Gemini Desktop & AI Coding Agents**  
> *60%–90% Terminal Token Killer (RTK) • Ponytail Anti-Bloat Discipline • Project Doctor • Dual-AI Failover • Local MediaPipe MV3*

[![Antigravity Plugin](https://img.shields.io/badge/Antigravity-Plugin%20v2.0.0-38bdf8?style=for-the-badge&logo=google&logoColor=white)](customization://farrel-dev-kit)
[![Skills Bundled](https://img.shields.io/badge/Bundled%20Skills-8%20Modules-34d399?style=for-the-badge)](#%EF%B8%8F-the-8-bundled-skills--executable-tools)
[![Token Savings](https://img.shields.io/badge/Token%20Killer-60%25--90%25%20Saved-a78bfa?style=for-the-badge)](#1-%EF%B8%8F-token-killer-cli--6090-terminal-token-compressor-rtk-style)
[![Cross Platform](https://img.shields.io/badge/Platform-Windows%20%7C%20macOS%20%7C%20Linux-0078D6?style=for-the-badge&logo=windows&logoColor=white)](#-1-click-installation)
[![Author](https://img.shields.io/badge/Author-Muhammad%20Farrel%20(@NnoeeL)-f43f5e?style=for-the-badge&logo=github)](https://github.com/NnoeeL)
[![License: MIT](https://img.shields.io/badge/License-MIT-f59e0b?style=for-the-badge)](./LICENSE)

<br />

[**🚀 1-Click Install**](#-1-click-installation) •
[**📊 Before vs. After**](#-before-vs-after-using-this-plugin) •
[**🧠 Architecture**](#-architecture--how-it-works) •
[**🛠️ 8 Skills & CLI Tools**](#%EF%B8%8F-the-8-bundled-skills--executable-tools) •
[**👨‍💻 Author**](#-author--contributing)

</div>

---

## 🌟 Why `antigravity-dev-kit`?

During extended AI pair-programming sessions in **Google Antigravity**, **Gemini Desktop**, **Claude Code**, or **Cursor**, developers repeatedly hit **5 costly bottlenecks**:

1. 💸 **Context Window Bloat ("The Re-Read Tax")**: Unfiltered terminal output (`git diff`, `npm install`, recursive directory scans leaking `node_modules/`, or hundreds of passing test lines) stays in conversation history and burns thousands of tokens on every turn.
2. 🤯 **Over-Engineering & Blind Guessing**: Given a short or casual prompt (*"fix this"*, *"what's missing?"*), default agents often rewrite code blindly or introduce multi-layer wrapper abstractions instead of minimal, standard-library solutions.
3. 🪟 **Windows PowerShell & Cloud-Sync Traps**: `npm` fails due to PowerShell `ExecutionPolicy` blocking `npm.ps1`, cloud sync creates duplicate conflict files (`*-Legion.*`, `* (1).*`) that accidentally get deployed, or local Python files like `math.py` shadow built-in standard library modules.
4. 🔄 **Single-Provider AI Downtime**: Apps built against a single LLM endpoint break when hitting free-tier rate limits (`HTTP 429`) or latency spikes.
5. 📄 **Unverified PRDs & Generic READMEs**: Contradictions inside a `PRD.md` go unnoticed until mid-implementation, and project documentation lacks visual architecture diagrams and cross-platform setup guides.

**`antigravity-dev-kit` (`farrel-dev-kit` v2.0)** solves all five problems in a **single drop-in plugin bundle** featuring **Always-On Global Rules (`AGENTS.md`)**, **8 On-Demand Specialized Skills**, **3 Zero-Dependency CLI Tools**, and **3 Production Code Templates**.

---

## 📊 Before vs. After Using This Plugin

| Scenario | ❌ Default AI Agent (Without Plugin) | ✅ With `antigravity-dev-kit` v2.0 |
| :--- | :--- | :--- |
| **Terminal & Git Output** | Raw hundreds/thousands of lines flood the context window (*0% token compression*). | Automatically compressed via **`token-killer-cli` (`tk.ps1` / `tk.sh`)** — **saves 60%–90% tokens** with cumulative `tk stats` telemetry! |
| **Code Engineering Style** | Builds heavy wrapper classes & installs extra npm/pip packages for trivial tasks. | Enforces **`ponytail-senior-discipline` (*The Ladder & YAGNI*)** — minimal, clean solutions using built-in platform APIs first. |
| **Short / Casual Prompts** *(e.g., "fix this", "what should I add next?")* | Guesses blindly or dumps an overwhelming wall of text. | Runs **`project-doctor.mjs`**, inspects the *Active Document*, and groups findings into **3 Clean Actionable Categories**. |
| **UI Preview on Full-Stack Apps** *(Laravel + Inertia Vue/React)* | Forces full PHP, Composer, and MySQL setup just to inspect frontend screens. | Builds a **Standalone Vite UI-Only Preview Harness** powered by mock/dummy data with zero database setup required. |
| **`PRD.md` Execution** | Starts coding immediately even when the PRD has architectural contradictions. | Runs a **6-Point PRD Contradiction Audit** first (BYOK vs. Server endpoints, Guest vs. Auth, Edge vs. Native Node) and reports before touching code. |
| **AI & WhatsApp Bots** | Single AI provider (fragile under rate limits) & easily jailbroken off-topic. | **Dual-AI Auto-Failover (Groq ~0.4s Primary + Gemini Fallback)** + **2-Layer Topic Guardrails (0-Token Pre-Filter + Grounded Prompt)**. |

---

## ⚡ 1-Click Installation

You can install this bundle **Globally** (active across every project in Antigravity / Gemini Desktop) or **Per-Workspace** (`.agents/`).

### 🪟 Windows (PowerShell)
```powershell
git clone https://github.com/NnoeeL/antigravity-dev-kit.git
cd antigravity-dev-kit
powershell -ExecutionPolicy Bypass -File .\install.ps1
```

### 🍎 macOS / 🐧 Linux / Git Bash
```bash
git clone https://github.com/NnoeeL/antigravity-dev-kit.git
cd antigravity-dev-kit
chmod +x install.sh && ./install.sh
```

> 💡 **Want to install into a single project workspace (`.agents/`) instead?**  
> - Windows: `powershell -ExecutionPolicy Bypass -File .\install.ps1 -WorkspaceOnly`  
> - macOS/Linux: `./install.sh --workspace`  
>
> 🔗 Once installed in Antigravity, manage or toggle the plugin live at: **[farrel-dev-kit](customization://farrel-dev-kit)**.

---

## 🧠 Architecture & How It Works

```mermaid
flowchart TD
    U["💬 Developer Prompt\n(Short Vibe Prompt, Bug Report, or Full PRD)"] --> R["🛡️ Always-On Global Rules\n(rules/AGENTS.md)"]

    R -->|"1. Environment Guard"| W["🪟 Cross-Platform & Windows Guard\n• Auto npm.cmd on PowerShell\n• Cloud-Sync Conflict Detection\n• Python Stdlib Shadowing Check"]
    R -->|"2. Context Compression"| TK["✂️ Token Killer CLI Proxy\n• 60%-90% Terminal Token Reduction\n• Cumulative Token Gain Telemetry"]
    R -->|"3. Code Quality"| PT["🐴 Ponytail Senior Mindset\n• The Ladder & YAGNI Principle\n• Trace Real Execution Paths"]

    U -->|"Progressive Disclosure\n(Loaded On-Demand per Task)"| S["🧰 8 Specialized Skills + CLI Scripts & Templates"]

    S --> S1["1. token-killer-cli\n(tk.ps1 + tk.sh + tk stats)"]
    S --> S2["2. ponytail-senior-discipline\n(review / audit / debt)"]
    S --> S3["3. clarify-and-project-audit\n(project-doctor.mjs + UI Preview)"]
    S --> S4["4. prd-architect-and-execution\n(6-Point Contradiction Auditor)"]
    S --> S5["5. dual-ai-groq-gemini\n(Node.js & Python Failover SDKs)"]
    S --> S6["6. whatsapp-bot-umkm-guardrails\n(Baileys/Meta + 2-Layer Filter)"]
    S --> S7["7. local-vision-mediapipe-builder\n(MV3 IIFE + evaluate-knn-dataset.mjs)"]
    S --> S8["8. readme-showcase-generator\n(Dynamic Author Showcase Builder)"]
```

---

## 🛠️ The 8 Bundled Skills & Executable Tools

All skills use Antigravity's **Progressive Disclosure** — consuming zero context tokens at idle and loading their full instructions only when relevant to your task.

---

### 1. ✂️ `token-killer-cli` — 60%–90% Terminal Token Compressor (RTK-Style)
- **Skill Guide:** [`skills/token-killer-cli/SKILL.md`](./skills/token-killer-cli/SKILL.md)
- **CLI Executables:** [`scripts/tk.ps1`](./skills/token-killer-cli/scripts/tk.ps1) (Windows PowerShell) & [`scripts/tk.sh`](./skills/token-killer-cli/scripts/tk.sh) (macOS / Linux Bash)
- **Key Capabilities:**
  - Inspired by **RTK (Rust Token Killer)** with zero Rust compilation required.
  - Strips ANSI escape codes, collapses passing test output, blocks heavy directories (`node_modules`, `.git`, `.next`, `dist`, `vendor`, `.wrangler`), extracts compiler/runtime error lines, and tracks cumulative token savings.
- **Example Usage & Telemetry Output:**
  ```powershell
  # 1. Clean, token-efficient workspace directory summary
  powershell -ExecutionPolicy Bypass -File .\skills\token-killer-cli\scripts\tk.ps1 tree .

  # 2. Run any build or linter with automatic output compression
  powershell -ExecutionPolicy Bypass -File .\skills\token-killer-cli\scripts\tk.ps1 run "npm.cmd run build"

  # 3. Run test suites (collapses passing tests; prints full trace ONLY on failures)
  powershell -ExecutionPolicy Bypass -File .\skills\token-killer-cli\scripts\tk.ps1 test "npm.cmd test"

  # 4. Check cumulative token savings (similar to `rtk gain`)
  powershell -ExecutionPolicy Bypass -File .\skills\token-killer-cli\scripts\tk.ps1 stats
  ```
  ```text
  ==============================================
   ✂️  TOKEN KILLER (tk.ps1) EFFICIENCY GAIN
  ==============================================
   Commands Compressed : 12
   Raw Tokens          : ~18,420
   Compressed Tokens   : ~2,150
   Total Tokens Saved  : ~16,270 (88.3% reduction)
  ==============================================
  ```

---

### 2. 🐴 `ponytail-senior-discipline` — Lazy Senior Developer & Anti-Bloat
- **Skill Guide:** [`skills/ponytail-senior-discipline/SKILL.md`](./skills/ponytail-senior-discipline/SKILL.md)
- **Key Capabilities:**
  - Enforces **The Ladder & YAGNI** (*Config/CSS -> Standard Library -> Existing Repo Pattern*) so the agent stops at the simplest correct solution instead of over-engineering.
  - Provides **3 On-Demand Audit Modes**:
    - **`ponytail-review`**: Reviews current diffs/files like a senior engineer looking for `[BUG]`, `[SECURITY]`, `[BLOAT]`, and `[NIT]`.
    - **`ponytail-audit`**: Scans the codebase for *God files* (>800 lines), redundant dependencies in `package.json`, and missing error boundaries.
    - **`ponytail-debt`**: Harvests all `TODO`, `FIXME`, placeholder API keys, and mock UI buttons into an actionable **Technical Debt Ledger**.
- **Sample Trigger Prompt:**
  > *"Run ponytail-review and ponytail-debt on this repository to surface bugs, code bloat, and unfinished TODOs."*

---

### 3. 🩺 `clarify-and-project-audit` — Clarify-First & Automated Project Doctor
- **Skill Guide:** [`skills/clarify-and-project-audit/SKILL.md`](./skills/clarify-and-project-audit/SKILL.md)
- **Diagnostic Script:** [`scripts/project-doctor.mjs`](./skills/clarify-and-project-audit/scripts/project-doctor.mjs)
- **Key Capabilities:**
  - Translates short, open-ended prompts (in English or Indonesian: *"what should I add next?"*, *"fix this"*, *"how do I run this?"*, *"yang ini ada yang perlu ditambahin ga?"*) into a structured engineering diagnosis.
  - Runs **`node project-doctor.mjs .`** (zero dependencies) to automatically detect:
    1. Cloud-sync conflict duplicates (OneDrive `*-Legion`, `*-<Hostname>`, Google Drive `* (1).*`, Dropbox `*-conflict*`).
    2. Python standard library shadowing files (`math.py`, `random.py`, `json.py`, `datetime.py`).
    3. Accidentally hardcoded API keys (`gsk_`, `AIzaSy`, `EAA`, `sk-`).
    4. Missing `.env`, `node_modules/`, or `vendor/` setup steps.
  - Includes a **UI-Only Preview Mode** workflow that builds a standalone Vite preview harness using mock data when you want to preview a full-stack app's UI without installing MySQL or PHP.

---

### 4. 📋 `prd-architect-and-execution` — PRD Contradiction Auditor & Phased Builder
- **Skill Guide:** [`skills/prd-architect-and-execution/SKILL.md`](./skills/prd-architect-and-execution/SKILL.md)
- **Key Capabilities:**
  - **Pre-Code PRD Audit Mode**: Audits `PRD.md` against 6 common architectural contradictions (BYOK client-side keys vs. server endpoints, AI mode vs. Rule-Based offline fallback, multi-step wizard state flow, Guest export vs. Auth database requirements, and Cloudflare Pages Edge runtime vs. native Node modules) and **reports findings before modifying code**.
  - **PRD Drafting & Execution Modes**: Converts rough product ideas into structured, phased PRDs or executes complete PRDs with zero-dependency local PNG/SVG asset generators.

---

### 5. ⚡ `dual-ai-groq-gemini` — Multi-Provider AI (Groq Primary + Gemini Failover)
- **Skill Guide:** [`skills/dual-ai-groq-gemini/SKILL.md`](./skills/dual-ai-groq-gemini/SKILL.md)
- **Drop-In Code Templates:**
  - Node.js / ESM: [`templates/DualAIService.js`](./skills/dual-ai-groq-gemini/templates/DualAIService.js)
  - Python (`openai` SDK): [`templates/dual_ai.py`](./skills/dual-ai-groq-gemini/templates/dual_ai.py)
- **Key Capabilities:**
  - Routes requests to **Groq** (`llama-3.1-8b-instant` / `llama-3.3-70b-versatile`) for sub-second responses (~0.3–1s) and **automatically fails over to Google Gemini** (`gemini-2.5-flash`) via `withTimeout` (`Promise.race`) on rate limits, timeouts, or missing keys.
  - Includes universal OpenAI-compatible `.env` presets (Groq, Gemini, OpenRouter, local Ollama) plus **BYOK (`localStorage`) + Rule-Based/Demo offline fallback**.

---

### 6. 💬 `whatsapp-bot-umkm-guardrails` — WhatsApp CS Bot + 2-Layer Topic Guardrails
- **Skill Guide:** [`skills/whatsapp-bot-umkm-guardrails/SKILL.md`](./skills/whatsapp-bot-umkm-guardrails/SKILL.md)
- **Drop-In Code Template:** [`templates/guardrails-template.js`](./skills/whatsapp-bot-umkm-guardrails/templates/guardrails-template.js)
- **Key Capabilities:**
  - Production blueprint for business/store/SME WhatsApp Customer Service bots supporting both **`@whiskeysockets/baileys`** (lightweight QR WebSocket, no Chrome) and **Meta WhatsApp Cloud API (`v25.0` Express Webhook)**.
  - **Strict 2-Layer Topic Guardrails**:
    1. *Layer 1 (0-Token Pre-Filter)*: Instant `/menu` & `/reset` commands, per-user anti-spam cooldown, bilingual prompt-injection/jailbreak blocker, and off-topic regex blocker (homework, coding, recipes, politics) consuming **0 AI tokens**.
    2. *Layer 2 (Grounded System Prompt)*: Answers strictly from the business catalog, never hallucinates prices, and politely deflects out-of-scope inquiries.

---

### 7. 👁️ `local-vision-mediapipe-builder` — Local MediaPipe, Chrome MV3 & KNN Auditor
- **Skill Guide:** [`skills/local-vision-mediapipe-builder/SKILL.md`](./skills/local-vision-mediapipe-builder/SKILL.md)
- **Dataset Evaluator Script:** [`scripts/evaluate-knn-dataset.mjs`](./skills/local-vision-mediapipe-builder/scripts/evaluate-knn-dataset.mjs)
- **Key Capabilities:**
  - Playbook for 100% client-side, zero-server Computer Vision apps (Chrome Extension Manifest V3, Web Photobooth AR Face Canvas, and Python CustomTkinter Always-on-Top desktop apps).
  - Covers translation- & scale-invariant 21-point hand landmark normalization (63-D vector), sub-5ms distance-weighted KNN + `StabilityBuffer` frame consensus, Vite self-contained IIFE bundling + Shadow DOM isolation for Chrome MV3, and an automated **LOOCV dataset accuracy & confusion-pair evaluator (`evaluate-knn-dataset.mjs`)**.

---

### 8. 📖 `readme-showcase-generator` — Flagship Portfolio & Open-Source README Builder
- **Skill Guide:** [`skills/readme-showcase-generator/SKILL.md`](./skills/readme-showcase-generator/SKILL.md)
- **Key Capabilities:**
  - Generates showcase-grade `README.md` documentation with Hero Badges, Mermaid Architecture Diagrams, Tech Stack tables, annotated directory trees, Windows-friendly setup commands (`npm.cmd`), and **Dynamic Author Detection** (automatically reads `git config` / `package.json` so it works seamlessly for any developer).

---

## 📂 Repository Structure

```text
antigravity-dev-kit/
├── plugin.json                                           # Antigravity Plugin Manifest (v2.0.0)
├── install.ps1                                           # 1-Click Installer for Windows PowerShell
├── install.sh                                            # 1-Click Installer for macOS / Linux / Git Bash
├── .gitignore                                            # Git ignore rules
├── LICENSE                                               # MIT Open-Source License
├── README.md                                             # Master Showcase Documentation (this file)
├── assets/
│   └── logo.svg                                          # High-contrast vector plugin emblem
├── rules/
│   └── AGENTS.md                                         # Always-On Global Engineering & RTK/Ponytail Rules
└── skills/
    ├── clarify-and-project-audit/
    │   ├── SKILL.md                                      # Skill 1: Bilingual Clarify-First & UI-Preview
    │   └── scripts/
    │       └── project-doctor.mjs                        # Zero-dep repo health & conflict scanner
    ├── prd-architect-and-execution/
    │   └── SKILL.md                                      # Skill 2: 6-Point PRD Auditor & Phased Execution
    ├── dual-ai-groq-gemini/
    │   ├── SKILL.md                                      # Skill 3: Multi-Provider AI Failover architecture
    │   └── templates/
    │       ├── DualAIService.js                          # Drop-in Node.js Groq + Gemini failover class
    │       └── dual_ai.py                                # Drop-in Python OpenAI-compatible failover client
    ├── whatsapp-bot-umkm-guardrails/
    │   ├── SKILL.md                                      # Skill 4: Baileys & Meta Cloud API Bot blueprint
    │   └── templates/
    │       └── guardrails-template.js                    # Reusable 2-layer topic & anti-jailbreak filter
    ├── local-vision-mediapipe-builder/
    │   ├── SKILL.md                                      # Skill 5: Local MediaPipe, AR Canvas & Chrome MV3
    │   └── scripts/
    │       └── evaluate-knn-dataset.mjs                  # Standalone LOOCV accuracy & dataset health auditor
    ├── token-killer-cli/
    │   ├── SKILL.md                                      # Skill 6: 60%-90% Terminal Token Compression guide
    │   └── scripts/
    │       ├── tk.ps1                                    # PowerShell compressor + token gain telemetry
    │       └── tk.sh                                     # Bash compressor for macOS / Linux
    ├── ponytail-senior-discipline/
    │   └── SKILL.md                                      # Skill 7: The Ladder, YAGNI & Senior Code Review
    └── readme-showcase-generator/
        └── SKILL.md                                      # Skill 8: Showcase README builder with dynamic author
```

---

## 👨‍💻 Author & Contributing

Created and maintained by **Muhammad Farrel (Noel)**  
*Undergraduate Informatics Engineering Student — Universitas Siliwangi (UNSIL)*

- 🌐 **Portfolio Website:** [nnoel.my.id](https://nnoel.my.id/) • [nnoeel.github.io](https://nnoeel.github.io/)
- 💻 **GitHub:** [@NnoeeL](https://github.com/NnoeeL)
- 📸 **Instagram:** [@nnoelfr](https://www.instagram.com/nnoelfr/)
- 🎵 **TikTok:** [@nno3el](https://www.tiktok.com/@nno3el)

Contributions, issues, and feature requests are welcome! If this plugin saves you tokens and speeds up your workflow, please give this repository a **⭐ Star** on GitHub.

---

<div align="center">
  <sub>Released under the <a href="./LICENSE">MIT License</a> • © 2026 Muhammad Farrel (Noel)</sub>
</div>
