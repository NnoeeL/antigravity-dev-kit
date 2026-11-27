<div align="center">

<img src="./assets/logo.svg" alt="Antigravity Dev Kit Logo" width="120" height="120" />

# ⚡ Antigravity Dev Kit (`farrel-dev-kit` v2.0)

> **All-in-One Open-Source Plugin & 8 Engineering Skills for Google Antigravity, Gemini Desktop & AI Coding Agents**  
> *60%–90% Terminal Token Killer (RTK) • Ponytail Anti-Bloat Discipline • Project Doctor • Dual-AI Failover • Local MediaPipe MV3*

[![Antigravity Plugin](https://img.shields.io/badge/Antigravity-Plugin%20v2.0.0-38bdf8?style=for-the-badge&logo=google&logoColor=white)](customization://farrel-dev-kit)
[![Skills Bundled](https://img.shields.io/badge/Bundled%20Skills-8%20Modules-34d399?style=for-the-badge)](#-daftar-lengkap-8-skill--tools-bawaan)
[![Token Savings](https://img.shields.io/badge/Token%20Killer-60%25--90%25%20Saved-a78bfa?style=for-the-badge)](#1--token-killer-cli--kompresor-token-terminal-6090-ala-rtk)
[![Cross Platform](https://img.shields.io/badge/Platform-Windows%20%7C%20macOS%20%7C%20Linux-0078D6?style=for-the-badge&logo=windows&logoColor=white)](#-instalasi-1-klik-untuk-semua-orang)
[![Author](https://img.shields.io/badge/Author-Muhammad%20Farrel%20(@NnoeeL)-f43f5e?style=for-the-badge&logo=github)](https://github.com/NnoeeL)
[![License: MIT](https://img.shields.io/badge/License-MIT-f59e0b?style=for-the-badge)](./LICENSE)

<br />

[**🚀 Instalasi 1-Klik**](#-instalasi-1-klik-untuk-semua-orang) •
[**🧠 Cara Kerja**](#-arsitektur--cara-kerja) •
[**🛠️ 8 Skill & Scripts**](#-daftar-lengkap-8-skill--tools-bawaan) •
[**📊 Perbandingan Sebelum vs Sesudah**](#-sebelum-vs-sesudah-pakai-plugin-ini) •
[**👨‍💻 Author**](#-pengembang--kontribusi)

</div>

---

## 🌟 Apa Itu `antigravity-dev-kit` (`farrel-dev-kit`)?

Saat ngoding bareng AI (*Google Antigravity*, *Gemini Desktop*, *Claude Code*, atau *Cursor*), ada **5 masalah klasik** yang paling sering bikin pusing dan boros kuota:
1. 💸 **Kuota Token Cepat Habis (*Re-Read Tax*)**: Output terminal seperti `git diff`, `npm install`, atau `Get-ChildItem -Recurse` yang bocor ke `node_modules` memakan ribuan token di setiap giliran chat.
2. 🤯 **AI Over-Engineering & Asal Tebak**: Saat dikasih prompt singkat (*"benerin yang salah"*, *"ada yang kurang ga"*), AI malah merombak kode secara buta atau menambah abstraksi/library yang tidak perlu.
3. 🪟 **Error Klasik Windows PowerShell & Cloud Sync**: Perintah `npm` gagal gara-gara `ExecutionPolicy` (`npm.ps1`), file duplikat konflik OneDrive/Google Drive (`*-Legion.*`, `* (1).*`) ikut ter-deploy, atau file `math.py` menimpa modul bawaan Python.
4. 🔄 **AI Fitur Aplikasi Sering Limit/Timeout**: Integrasi AI tunggal mudah tumbang saat terkena *rate-limit* tanpa adanya fallback otomatis.
5. 📄 **PRD & Dokumentasi Berantakan**: Celah kontradiksi di `PRD.md` baru ketahuan saat koding sudah setengah jalan, dan `README.md` proyek kurang menarik untuk portofolio.

**`antigravity-dev-kit` (`farrel-dev-kit` v2.0)** menyelesaikan kelima masalah tersebut dalam **1 bundel plugin** yang berisi **Aturan Global Permanen (`AGENTS.md`)**, **8 Skill Spesialis**, **3 CLI Script Otomatis (0-Dependency)**, dan **3 Template Kode Produksi**.

---

## 📊 Sebelum vs Sesudah Pakai Plugin Ini

| Skenario | ❌ Tanpa Plugin (Default AI) | ✅ Dengan `antigravity-dev-kit` v2.0 |
| :--- | :--- | :--- |
| **Output Terminal & Git** | Raw output ratusan/ribuan baris membanjiri konteks (*boros 100% token*). | Dipangkas otomatis via **`token-killer-cli` (`tk.ps1` / `tk.sh`)** — **hemat 60%–90% token** + ada statistik `tk stats`! |
| **Gaya Koding AI** | Suka bikin *wrapper class* berlapis-lapis & tambah dependency berat. | Mengikuti **`ponytail-senior-discipline` (*The Ladder & YAGNI*)** — solusi paling simpel, bersih, & pakai *standard library*. |
| **Prompt Singkat / Santai** *(misal: "benerin yang salah" / "ada yang perlu ditambahin ga")* | Menebak-nebak atau memberi daftar saran terlalu panjang yang bikin pusing. | Menjalankan **`project-doctor.mjs`**, cek *Active Document*, dan merangkum saran dalam **3 Kategori Rapi**. |
| **Tes UI Web Full-Stack** *(Laravel + Inertia Vue/React)* | Memaksa install PHP, Composer, & MySQL dulu baru bisa lihat tampilan. | Otomatis membuatkan **Mode Preview UI Statis/Vite** dengan data dummy tanpa perlu database! |
| **Eksekusi `PRD.md`** | Langsung koding walau ada kontradiksi alur di PRD. | **Audit 6 Titik Kontradiksi PRD** dulu (BYOK vs Server, Guest vs Auth, Edge vs Node) & lapor sebelum ubah kode. |
| **Integrasi AI & Bot WA** | Pakai 1 provider (gampang limit) & bot WA bisa dijailbreak bahas di luar topik. | **Dual-AI (Groq ~0.4s + Auto-Fallback Gemini)** + **2-Lapis Guardrails Anti-Jailbreak & 0-Token Pre-Filter**. |

---

## ⚡ Instalasi 1-Klik (Untuk Semua Orang)

Plugin ini bisa dipasang secara **Global** (aktif di semua proyek Antigravity kamu) atau **Per-Workspace** (`.agents/`).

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

> 💡 **Opsi Instalasi ke 1 Folder Proyek Saja (`.agents/`):**  
> - Windows: `powershell -ExecutionPolicy Bypass -File .\install.ps1 -WorkspaceOnly`  
> - macOS/Linux: `./install.sh --workspace`  
>
> 🔗 Setelah terpasang di Antigravity, kamu bisa mengelola (ON/OFF) plugin ini langsung lewat tautan: **[farrel-dev-kit](customization://farrel-dev-kit)**.

---

## 🧠 Arsitektur & Cara Kerja

```mermaid
flowchart TD
    U["💬 Prompt Developer\n(Prompt Singkat, Debugging, atau PRD Lengkap)"] --> R["🛡️ Always-On Global Rules\n(rules/AGENTS.md)"]

    R -->|"1. Environment Guard"| W["🪟 Cross-Platform & Windows Guard\n• Auto npm.cmd di PowerShell\n• Deteksi File Konflik Cloud Sync\n• Deteksi Python Stdlib Shadowing"]
    R -->|"2. Context Compression"| TK["✂️ Token Killer CLI Proxy\n• Pangkas Token Terminal 60%-90%\n• Telemetry Penghematan Token"]
    R -->|"3. Code Quality"| PT["🐴 Ponytail Senior Mindset\n• The Ladder & Prinsip YAGNI\n• Trace Real Execution Path"]

    U -->|"Progressive Disclosure\n(Dimuat Otomatis Sesuai Tugas)"| S["🧰 8 Specialized Skills + CLI Scripts & Templates"]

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

## 🛠️ Daftar Lengkap 8 Skill & Tools Bawaan

Seluruh skill menggunakan mekanisme **Progressive Disclosure** — tidak memakan token konteks di awal, dan hanya dimuat penuh ketika tugas kamu membutuhkannya.

---

### 1. ✂️ `token-killer-cli` — Kompresor Token Terminal 60%–90% (Ala RTK)
- **Panduan Skill:** [`skills/token-killer-cli/SKILL.md`](./skills/token-killer-cli/SKILL.md)
- **CLI Scripts:** [`scripts/tk.ps1`](./skills/token-killer-cli/scripts/tk.ps1) (Windows PowerShell) & [`scripts/tk.sh`](./skills/token-killer-cli/scripts/tk.sh) (Bash)
- **Fungsi Utama:**
  - Memangkas output terminal bertele-tele, membuang kode warna ANSI, memblokir folder raksasa (`node_modules`, `.git`, `.next`, `dist`, `vendor`, `.wrangler`), dan mencatat statistik penghematan token.
- **Contoh Pemakaian & Output `tk.ps1 stats`:**
  ```powershell
  # 1. Tampilkan pohon proyek yang bersih & hemat token
  powershell -ExecutionPolicy Bypass -File .\skills\token-killer-cli\scripts\tk.ps1 tree .

  # 2. Jalankan build/linter dengan kompresi log otomatis
  powershell -ExecutionPolicy Bypass -File .\skills\token-killer-cli\scripts\tk.ps1 run "npm.cmd run build"

  # 3. Jalankan test suite (melipat test PASS, hanya menampilkan detail jika ada yang FAIL)
  powershell -ExecutionPolicy Bypass -File .\skills\token-killer-cli\scripts\tk.ps1 test "npm.cmd test"

  # 4. Cek total token yang berhasil dihemat (seperti `rtk gain`)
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

### 2. 🐴 `ponytail-senior-discipline` — Disiplin Senior Dev & Anti-Bloat
- **Panduan Skill:** [`skills/ponytail-senior-discipline/SKILL.md`](./skills/ponytail-senior-discipline/SKILL.md)
- **Fungsi Utama:**
  - Menerapkan prinsip **The Ladder & YAGNI** (*Config/CSS -> Standard Library -> Pola Repo Saat Ini*) agar AI tidak menulis kode *bloatware*.
  - Menyediakan **3 Mode Audit** yang bisa dipanggil lewat chat:
    - **`ponytail-review`**: Review diff/file aktif secara tajam untuk mencari `[BUG]`, `[SECURITY]`, `[BLOAT]`, dan `[NIT]`.
    - **`ponytail-audit`**: Memindai *God files* (>800 baris), dependency mubazir di `package.json`, dan celah *error handling*.
    - **`ponytail-debt`**: Memanen seluruh `TODO`, `FIXME`, placeholder API key, dan fitur tombol yang masih dummy ke dalam tabel **Technical Debt Ledger**.
- **Contoh Prompt Pemicu:**
  > *"jalankan ponytail-review dan ponytail-debt di projek ini buat ngecek bug, bloat, dan utang teknis"*

---

### 3. 🩺 `clarify-and-project-audit` — Clarify-First & Automated Project Doctor
- **Panduan Skill:** [`skills/clarify-and-project-audit/SKILL.md`](./skills/clarify-and-project-audit/SKILL.md)
- **Script Scanner:** [`scripts/project-doctor.mjs`](./skills/clarify-and-project-audit/scripts/project-doctor.mjs)
- **Fungsi Utama:**
  - Menangani prompt santai/terbuka (*"yang ini ada yang perlu ditambahin ga"*, *"kasih rekomendasi perbaikan dan fitur biar ga pusing"*, *"gimana cara jalaninnya"*, *"benerin yang salah"*, *"what should I add next?"*).
  - Menjalankan **`node project-doctor.mjs .`** untuk mendeteksi:
    1. Konflik file Cloud Sync (OneDrive `*-Legion`, `*-<Hostname>`, Google Drive `* (1).*`, Dropbox `*-conflict*`).
    2. File Python yang menimpa modul bawaan (*stdlib shadowing* seperti `math.py`, `random.py`, `json.py`).
    3. API key yang tidak sengaja ter-*hardcode* di kode sumber (`gsk_`, `AIzaSy`, `EAA`, `sk-`).
    4. Kelengkapan `.env`, `node_modules/`, dan `vendor/`.
  - Menyediakan prosedur **UI-Only Preview Mode** (membuat preview Vite dengan data dummy ketika user ingin melihat tampilan web full-stack tanpa menginstal MySQL/PHP).

---

### 4. 📋 `prd-architect-and-execution` — Auditor Kontradiksi PRD & Builder
- **Panduan Skill:** [`skills/prd-architect-and-execution/SKILL.md`](./skills/prd-architect-and-execution/SKILL.md)
- **Fungsi Utama:**
  - **Mode Audit PRD (*"Baca PRD.md dulu, kalau ada yang keliru lapor jangan dulu diperbaiki"*)**: Mengecek 6 celah arsitektur umum di PRD (lokasi API key BYOK vs Server Endpoint, konsistensi mode AI vs Rule-Based offline, alur state antar-langkah wizard, akses ekspor Guest vs Login, dan kompatibilitas Cloudflare Pages Edge vs library Node native).
  - **Mode Pembuatan & Eksekusi PRD**: Mengubah ide kasar menjadi `PRD.md` terstruktur atau mengeksekusi PRD lengkap dengan script generator aset PNG/SVG lokal (tanpa dependensi eksternal).

---

### 5. ⚡ `dual-ai-groq-gemini` — Multi-Provider AI (Groq Primary + Gemini Fallback)
- **Panduan Skill:** [`skills/dual-ai-groq-gemini/SKILL.md`](./skills/dual-ai-groq-gemini/SKILL.md)
- **Template Kode Siap Pakai:**
  - Node.js / ESM: [`templates/DualAIService.js`](./skills/dual-ai-groq-gemini/templates/DualAIService.js)
  - Python (`openai` SDK): [`templates/dual_ai.py`](./skills/dual-ai-groq-gemini/templates/dual_ai.py)
- **Fungsi Utama:**
  - Mengutamakan **Groq** (`llama-3.1-8b-instant` / `llama-3.3-70b-versatile`) untuk respons super cepat (~0.3–1 detik) dan **otomatis pindah (*auto-failover*) ke Google Gemini** (`gemini-2.5-flash`) dengan `withTimeout` jika Groq terkena limit/timeout/error.
  - Mendukung **BYOK (`localStorage`)** + **Rule-Based / Offline Demo Fallback** agar aplikasi web tetap berjalan 100% walau tanpa API key.

---

### 6. 💬 `whatsapp-bot-umkm-guardrails` — Bot WA CS Toko/UMKM + 2-Lapis Guardrails
- **Panduan Skill:** [`skills/whatsapp-bot-umkm-guardrails/SKILL.md`](./skills/whatsapp-bot-umkm-guardrails/SKILL.md)
- **Template Kode Siap Pakai:** [`templates/guardrails-template.js`](./skills/whatsapp-bot-umkm-guardrails/templates/guardrails-template.js)
- **Fungsi Utama:**
  - Blueprint pembuatan Bot WhatsApp CS usaha (Konter & Service HP, Toko Online, Kafe/F&B, Klinik) baik dengan **`@whiskeysockets/baileys`** (QR lokal tanpa Chrome) maupun **Meta WhatsApp Cloud API (`v25.0` Express Webhook)**.
  - **2-Lapis Pembatas Topik (Strict Topic Guardrails)**:
    1. *Lapis 1 (0-Token Pre-Filter)*: Menangani `/menu` & `/reset` secara instan, cooldown anti-spam per nomor, blokir *prompt injection/jailbreak*, dan blokir topik luar jalur (coding, PR sekolah, resep masakan, politik) tanpa memakan kuota AI.
    2. *Lapis 2 (Grounded System Prompt)*: Menjawab ketat sesuai katalog toko, dilarang mengarang harga, dan menolak pertanyaan di luar jalur dengan sopan.

---

### 7. 👁️ `local-vision-mediapipe-builder` — MediaPipe Lokal, Chrome MV3 & KNN Auditor
- **Panduan Skill:** [`skills/local-vision-mediapipe-builder/SKILL.md`](./skills/local-vision-mediapipe-builder/SKILL.md)
- **Script Evaluator:** [`scripts/evaluate-knn-dataset.mjs`](./skills/local-vision-mediapipe-builder/scripts/evaluate-knn-dataset.mjs)
- **Fungsi Utama:**
  - Arsitektur aplikasi Computer Vision 100% lokal (Chrome Extension Manifest V3, Web Photobooth AR Canvas, dan Python Desktop CustomTkinter).
  - Mencakup rumus normalisasi 21 titik tangan (63-D translation & scale invariant), *distance-weighted KNN* (<5ms) + `StabilityBuffer` anti-kedip, bundling Vite IIFE + Shadow DOM untuk Chrome MV3, serta skrip **Audit Kesehatan Dataset & Akurasi LOOCV (`evaluate-knn-dataset.mjs`)**.

---

### 8. 📖 `readme-showcase-generator` — Generator README Portofolio Kelas Atas
- **Panduan Skill:** [`skills/readme-showcase-generator/SKILL.md`](./skills/readme-showcase-generator/SKILL.md)
- **Fungsi Utama:**
  - Menyusun `README.md` berstandar *open-source showcase* lengkap dengan Hero Badges, Highlight Fitur Berikon, Diagram Arsitektur `mermaid`, Tabel Tech Stack, Pohon Direktori, Panduan Setup ramah Windows (`npm.cmd`), dan **Deteksi Author Otomatis** dari `git config` / `package.json`.

---

## 📂 Struktur Repositori

```text
antigravity-dev-kit/
├── plugin.json                                           # Manifest resmi plugin Antigravity (v2.0.0)
├── install.ps1                                           # 1-Click Installer untuk Windows PowerShell
├── install.sh                                            # 1-Click Installer untuk macOS / Linux / Git Bash
├── .gitignore                                            # Konfigurasi file yang diabaikan Git
├── LICENSE                                               # Lisensi Open-Source MIT
├── README.md                                             # Dokumentasi utama (file ini)
├── assets/
│   └── logo.svg                                          # Logo vektor plugin
├── rules/
│   └── AGENTS.md                                         # Aturan global yang selalu aktif (Always-On)
└── skills/
    ├── clarify-and-project-audit/
    │   ├── SKILL.md                                      # Skill 1: Bilingual Clarify-First & UI-Preview
    │   └── scripts/
    │       └── project-doctor.mjs                        # Scanner kesehatan repo & konflik file otomatis
    ├── prd-architect-and-execution/
    │   └── SKILL.md                                      # Skill 2: 6-Point PRD Auditor & Phased Execution
    ├── dual-ai-groq-gemini/
    │   ├── SKILL.md                                      # Skill 3: Arsitektur Multi-Provider AI Failover
    │   └── templates/
    │       ├── DualAIService.js                          # Template Node.js Groq + Gemini failover
    │       └── dual_ai.py                                # Template Python OpenAI-compatible failover
    ├── whatsapp-bot-umkm-guardrails/
    │   ├── SKILL.md                                      # Skill 4: Blueprint Bot WA Baileys & Meta Cloud API
    │   └── templates/
    │       └── guardrails-template.js                    # Template filter 2-lapis anti-jailbreak & off-topic
    ├── local-vision-mediapipe-builder/
    │   ├── SKILL.md                                      # Skill 5: Panduan MediaPipe Lokal, AR & Chrome MV3
    │   └── scripts/
    │       └── evaluate-knn-dataset.mjs                  # Evaluator akurasi LOOCV & kesehatan dataset KNN
    ├── token-killer-cli/
    │   ├── SKILL.md                                      # Skill 6: Panduan Penghemat Token Terminal 60-90%
    │   └── scripts/
    │       ├── tk.ps1                                    # Kompresor CLI PowerShell + Token Gain Telemetry
    │       └── tk.sh                                     # Kompresor CLI Bash untuk macOS / Linux
    ├── ponytail-senior-discipline/
    │   └── SKILL.md                                      # Skill 7: Disiplin The Ladder, YAGNI & Senior Review
    └── readme-showcase-generator/
        └── SKILL.md                                      # Skill 8: Generator README Showcase Dinamis
```

---

## 👨‍💻 Pengembang & Kontribusi

Dibuat dan dikembangkan oleh **Muhammad Farrel (Noel)**  
*Mahasiswa S1 Teknik Informatika — Universitas Siliwangi (UNSIL)*

- 🌐 **Website Portofolio:** [nnoel.my.id](https://nnoel.my.id/) • [nnoeel.github.io](https://nnoeel.github.io/)
- 💻 **GitHub:** [@NnoeeL](https://github.com/NnoeeL)
- 📸 **Instagram:** [@nnoelfr](https://www.instagram.com/nnoelfr/)
- 🎵 **TikTok:** [@nno3el](https://www.tiktok.com/@nno3el)

Kontribusi, *Issue*, dan *Pull Request* sangat terbuka! Jika plugin atau skill ini membantu menghemat token dan mempercepat kodinganmu, jangan lupa berikan **⭐ Star** pada repositori ini.

---

<div align="center">
  <sub>Dirilis di bawah <a href="./LICENSE">Lisensi MIT</a> • © 2026 Muhammad Farrel (Noel)</sub>
</div>
