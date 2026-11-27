---
name: clarify-and-project-audit
description: >-
  Use this skill when the user gives a short, open-ended, or ambiguous prompt in Indonesian or English
  (such as "yang ini ada yang perlu ditambahin ga", "kasih rekomendasi perbaikan dan fitur biar ga pusing",
  "benerin yang salah", "gimana cara jalanin nya", "what should I add next", or "fix this") to inspect
  the project, run the automated Project Doctor script, and deliver structured, non-overwhelming solutions.
---

# Clarify-First & Project Audit Skill (Bilingual ID/EN)

This skill translates short, casual, or open-ended "vibe-coding" prompts into a systematic, zero-guesswork engineering diagnosis.

## When to Activate This Skill

Activate on prompts like:
- **Indonesian**: *"yang ini ada yang perlu di tambahin ga"*, *"kasih rekomendasi perbaikan dan fitur biar ga pusing"*, *"gimana cara jalanin nya"*, *"aku pengen ngetest tampilan websitenya aja"*, *"benerin yang salah"*
- **English**: *"what's missing in this repo?"*, *"give me bug fix and feature recommendations without overwhelming me"*, *"how do I run this?"*, *"I just want to preview the UI without setting up the DB"*

---

## Automated Diagnostic Helper (`scripts/project-doctor.mjs`)

Before manually inspecting dozens of files, you can run the bundled zero-dependency Node.js diagnostic scanner [scripts/project-doctor.mjs](./scripts/project-doctor.mjs):

```powershell
node "$HOME\.gemini\config\plugins\farrel-dev-kit\skills\clarify-and-project-audit\scripts\project-doctor.mjs" .
```

**What `project-doctor.mjs` automatically detects:**
1. **Detected Stack & Missing Setup**: Checks `package.json`, `composer.json`, `pyproject.toml`, `requirements.txt`, `.env` vs `.env.example`, `node_modules/`, and `vendor/`.
2. **Cloud Sync Conflict Duplicates**: Scans for OneDrive / Google Drive / Dropbox conflict files (`*-Legion.*`, `*-<COMPUTERNAME>.*`, `* (1).*`, `*-conflict*`).
3. **Python Standard Library Shadowing**: Checks if files like `math.py`, `random.py`, `json.py`, `datetime.py`, or `socket.py` exist in the working directory and shadow built-in Python modules.
4. **Hardcoded Secrets Warning**: Scans top-level entry files for accidentally hardcoded API keys (`gsk_`, `AIza`, `EAA`, `sk-`).
5. **PWA Service Worker Drift**: If `sw.js` exists, checks whether all files in `js/views/` are registered in the Service Worker cache list.

---

## Step-by-Step Procedures

### Case 1: Project Audit & Feature Recommendations ("Apa yang perlu ditambahin / diperbaiki?")

1. **Run `project-doctor.mjs` + Quick Inspection**:
   - Run `project-doctor.mjs` and check `git status -sb`.
   - Read `README.md`, manifest files, and the main entry point.
2. **Present Findings in 3 Clean Categories (No Overwhelm)**:
   - **(A) Repo Hygiene, Cloud Conflicts & Critical Bugs**: Cloud sync duplicate files, Python shadowing files, missing `.gitignore` / `.wranglerignore` entries (e.g., `promo-video/`), outdated `og:image` URLs, or broken logic.
   - **(B) UX Polish & Documentation/Test Sync**: Mobile navigation accessibility, `.docx`/PDF export formatting, Service Worker asset cache sync, or outdated `README.md` feature lists.
   - **(C) 3–5 High-Impact Feature Recommendations**: Ranked by highest user value and lowest implementation friction, naming the exact files that would be created or updated.
3. **Ask Which Item to Execute First**:
   - End with a concise prompt asking which number(s) the user wants to build right now.

---

### Case 2: Running a Project & UI-Only Preview Mode ("Gimana cara jalaninnya?")

1. **Verify Local Runtimes First**:
   - Check which runtimes (`node`, `npm.cmd`, `php`, `composer`, `python`, `mysql`) are actually installed on the user's machine (including `C:\laragon\bin\php`, `C:\xampp\php`, `%USERPROFILE%\.config\herd-lite\bin` on Windows).
   - Tell the user clearly what is **already ready** vs. what is **missing**.
   - Always specify `npm.cmd` on Windows PowerShell if `npm.ps1` is blocked by ExecutionPolicy.
2. **UI-Only Preview Mode (No Database / No Backend Required)**:
   - If the project is a full-stack app (e.g., Laravel + Inertia + Vue/React) and the user only wants to **preview the website UI** without installing PHP or MySQL:
     - Locate existing mock/dummy data (e.g., `resources/js/dummy/index.ts`) or create lightweight mock props.
     - Build a standalone Vite preview harness (`preview.html` + a lightweight page switcher bar) so the user can browse every page immediately via `npm.cmd run dev` with zero backend setup!

---

### Case 3: Fast Debugging ("Benerin yang salah")

1. **Inspect the Active Document First**:
   - Read the file currently open in the user's editor (*Active Document* + cursor line) and any JSON/module files it imports.
2. **Check the 4 Classic Traps**:
   - **Indentation & Scope**: Functions accidentally nested inside another function or code placed after a `return` statement (*unreachable code*).
   - **Data Structure Mismatch**: Code expecting `item["kode"]` on a list `[...]` while the JSON file contains `{"barang": [{"id": 1}]}`.
   - **Python Module Shadowing**: A local `math.py` or `json.py` breaking `import math` / `import json`.
   - **ESM & API Version Mismatches**: Missing `"type": "module"` in `package.json` or mismatched API version paths (e.g. Meta Graph API `v25.0` vs `v26.0`).
3. **Fix & Verify**:
   - Apply the fix, verify syntax (`node --check` or `python -m py_compile`), and summarize the root cause in plain language.
