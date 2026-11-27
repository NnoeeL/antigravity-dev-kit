---
name: readme-showcase-generator
description: >-
  Use this skill whenever the user asks to create, upgrade, or polish a README.md ("buatin readme
  yang keren, bagus, dan lengkap" / "create an awesome README") so every project looks like a
  clean, human-crafted open-source showcase and portfolio piece without AI-slop emoji clutter.
  Automatically detects author metadata from git config or package.json.
---

# Clean Technical README Generator (No AI-Slop Edition)

This skill crafts **clean, human-engineered, open-source showcase `README.md` documentation** — visually structured, scannable in 10 seconds, complete with architecture diagrams, and **strictly free of excessive emoji clutter ("AI slop")**.

---

## Anti-Slop Formatting Rules (Strict)

1. **Zero Emoji Spam**: Do NOT prefix every heading, bullet point, or table cell with emojis (``, ``, ``, ``, ``). Use clean typography, bold key terms, and crisp Markdown tables instead.
2. **Flat-Square Badges**: Prefer clean `style=flat-square` Shields.io badges with muted/consistent colors over flashy neon banners.
3. **Direct Engineering Prose**: Write concise, factual sentences explaining *what problem the project solves* and *how it works under the hood*, avoiding marketing fluff.

---

## Dynamic Author Detection

Before writing the Author / Developer section of a `README.md`:
1. Check `package.json` (`author`, `repository`), `composer.json`, `pyproject.toml`, or run `git config user.name` and `git config remote.origin.url`.
2. If the project belongs to **Muhammad Farrel (Noel / `@NnoeeL`)**, include his portfolio attribution (`nnoel.my.id`, `@NnoeeL`, `@nnoelfr`, `@nno3el`, *Undergraduate Informatics Engineering — Universitas Siliwangi*).
3. If the project belongs to another developer who installed this plugin, automatically populate **their** Git/package author name, GitHub handle, and repository URL.

---

## 8 Required Sections of a Clean Showcase `README.md`

### 1. Centered Header & Flat Badges
- Project logo (if present in `assets/` or `public/`), title, and a 1-sentence technical summary.
- A clean row of `style=flat-square` Shields.io badges for the core stack (e.g., Node.js, TypeScript, React, Vue, Next.js, Laravel, Python, MediaPipe, License) plus quick jump links.

### 2. Why This Exists / Key Capabilities
- Group features by engineering value (e.g., **Dual-AI Auto-Failover**, **2-Layer Topic Guardrails**, **100% Local In-Browser Inference**, **Offline / Rule-Based Fallback**).

### 3. Visual Architecture Diagram (`mermaid` or Clean ASCII Box)
- Include a `mermaid` `flowchart LR` / `flowchart TD` or clean ASCII pipeline diagram showing how data flows from User Input -> Core Engine / Guardrails -> AI / Storage -> Output. Never put emojis inside diagram node labels.

### 4. Tech Stack Table
- A structured table (`Layer | Technology | Purpose`) covering Frontend, Backend/Runtime, AI/ML Engine, Storage/DB, and Testing/Build tools.

### 5. Project Structure Tree
- An annotated directory tree (`├──`, `└──`) showing key folders and files with inline comments explaining each module's responsibility.

### 6. Local Setup (Windows PowerShell & Unix Friendly)
- Copy-pasteable commands that work out of the box:
  - Note `npm.cmd install` / `npm.cmd run dev` for Windows PowerShell users alongside standard `npm`.
  - Provide a `.env` configuration example with direct links to obtain free API keys (e.g., Google AI Studio & Groq Console).
  - Include verification/test commands (`npm.cmd test`, `npm.cmd run test:ai`, or `pytest`).

### 7. Deployment Guide (For Web / Bot Projects)
- Concise deployment steps for the target platform (Cloudflare Pages, Firebase Hosting, Vercel, GitHub Pages, or VPS/PM2).

### 8. Author & License
- Clean author section with GitHub profile, portfolio link, and license reference (`MIT`).
