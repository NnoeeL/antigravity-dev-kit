---
name: readme-showcase-generator
description: >-
  Use this skill whenever the user asks to create, upgrade, or polish a README.md ("buatin readme
  yang keren, bagus, dan lengkap" / "create an awesome README") so every project looks like a
  top-tier open-source showcase and portfolio piece. Automatically detects author metadata from
  git config or package.json.
---

# Ultimate README Showcase Generator (Public & Portfolio Edition)

This skill crafts **open-source showcase-grade `README.md` documentation** — visually structured, scannable in 10 seconds, complete with architecture diagrams, and friendly for both Windows and macOS/Linux users.

---

## Dynamic Author Detection (Works for Everyone!)

Before writing the Author / Developer footer of a `README.md`:
1. Check `package.json` (`author`, `repository`), `composer.json`, `pyproject.toml`, or run `git config user.name` and `git config remote.origin.url`.
2. If the project belongs to **Muhammad Farrel (Noel / `@NnoeeL`)**, include his portfolio signature (`nnoel.my.id`, `@NnoeeL`, `@nnoelfr`, `@nno3el`, *S1 Teknik Informatika — Universitas Siliwangi*).
3. If the project belongs to another developer who installed this plugin, automatically populate **their** Git/package author name, GitHub handle, and repository URL!

---

## 8 Required Sections of a Showcase `README.md`

### 1. Centered Hero Banner & Shields.io Badges
- Project icon/logo (if present in `assets/` or `public/`), bold title with relevant emoji, and a punchy 1-sentence value proposition in a blockquote.
- A clean row of **Shields.io Badges** (`style=for-the-badge` or `flat-square`) for the core stack (e.g., Node.js, TypeScript, React, Vue, Next.js, Laravel, Python, MediaPipe, Groq, Gemini, License).

### 2. Key Highlights (*Mengapa Proyek Ini? / Fitur Unggulan*)
- Group features by value rather than dumping a flat list. Highlight architectural wins (e.g., **⚡ Dual-AI Auto-Failover**, **🛡️ 2-Layer Topic Guardrails**, **🔒 100% Local In-Browser AI**, **📴 Offline / Rule-Based Mode**).

### 3. Visual Architecture Diagram (`mermaid` or Clean ASCII Box)
- Always include a `mermaid` `flowchart LR` / `flowchart TD` or clean ASCII pipeline diagram showing how data flows from User Input -> Core Engine / Guardrails -> AI / Storage -> Output.

### 4. Tech Stack Table
- A structured table (`Layer | Technology | Purpose`) covering Frontend, Backend/Runtime, AI/ML Engine, Storage/DB, and Testing/Build tools.

### 5. Clean Project Structure Tree
- An annotated directory tree (`├──`, `└──`) showing key folders and files with inline comments explaining each module's responsibility.

### 6. Step-by-Step Local Setup (Windows PowerShell & Unix Friendly)
- Exact, copy-pasteable commands that work out of the box:
  - Note `npm.cmd install` / `npm.cmd run dev` for Windows PowerShell users alongside standard `npm`.
  - Provide a clear `.env` configuration example with direct links to obtain free API keys (e.g., Google AI Studio & Groq Console).
  - Include verification/test commands (`npm.cmd test`, `npm.cmd run test:ai`, or `pytest`).

### 7. Deployment Guide (For Web / Bot Projects)
- Concise deployment steps for the target platform (**Cloudflare Pages**, **Firebase Hosting**, **Vercel**, **GitHub Pages**, or **VPS/PM2**).

### 8. Developer Attribution & License
- Clean author card with GitHub profile, portfolio link, social handles (if applicable), and license reference (`MIT`).
