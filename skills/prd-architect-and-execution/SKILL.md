---
name: prd-architect-and-execution
description: >-
  Use this skill when the user provides a Product Requirements Document (PRD), asks to review or audit
  a PRD.md ("Baca PRD.md, pahami alurnya dulu, kalau ada yang keliru lapor kesini"), or wants to generate
  a structured Indonesian PRD from a rough idea before building an application.
---

# PRD Architect, Contradiction Auditor & Phased Execution

Skill ini menangkap pola kerja favorit Farrel saat membangun aplikasi dari `PRD.md` (seperti pada proyek **ProfDokumen / BikinDoc**, **SnapBooth Photobooth**, **Isyarat-Live**, **Kontenin**, dan **macli**).

## Mode 1: Audit `PRD.md` Sebelum Koding ("Baca PRD dulu, jangan langsung diubah")

Ketika user meminta agen membaca `PRD.md` (dan/atau file mockup seperti `*.html`) lalu melaporkan kekeliruan sebelum menulis kode:

1. **Jangan Mengubah Kode atau PRD Terlebih Dahulu**: Patuhi instruksi "lapor dulu, jangan dulu diperbaiki".
2. **Periksa 6 Titik Kontradiksi Arsitektur Ini**:
   - **Alur API Key (BYOK Client-Side vs Server Proxy)**: Apakah PRD menyebut API key disimpan 100% di browser dan dikirim langsung ke provider, tetapi di bagian Endpoint justru ada `POST /api/...` di server tanpa kejelasan bagaimana API key diteruskan (pass-through header/body vs direct SDK call)?
   - **Konsistensi Mode AI vs Rule-Based / Offline**: Apakah semua fitur tetap memiliki fallback yang berjalan normal ketika user memilih mode *Rule-Based* / *Demo* tanpa API key?
   - **Alur Data Antar-Langkah (Wizard State Flow)**: Pada aplikasi bertahap (misal Langkah 1 -> 2 -> 3 -> 4), apakah output dari langkah sebelumnya (seperti daftar referensi jurnal atau file contoh yang diupload di Langkah 2) sudah masuk ke spesifikasi payload API/fungsi di Langkah 3?
   - **Akses Tamu (Guest) vs Proteksi Login (Auth)**: Jika pengguna tamu boleh memakai aplikasi tanpa login, apakah fitur ekspor (`.docx`, `.md`, `.png`) bisa berjalan langsung dari state client tanpa mewajibkan `project_id` dari database? Rute mana saja yang publik vs wajib login (misal hanya `/dashboard`)?
   - **Kompatibilitas Hosting vs Library Native**: Jika target deploy adalah **Cloudflare Pages / Edge Runtime**, periksa apakah ada library yang butuh Node.js native (`fs`, `stream`, seperti `pdf-parse` lama atau database lokal SQLite/MySQL) yang akan gagal di Edge.
   - **Aturan Integritas Data**: Jika PRD melarang data/referensi palsu (wajib DOI/API), periksa apakah ada fitur pencarian eksternal yang menggantung tanpa cara memasukkan datanya.
3. **Format Laporan Audit**:
   - Sajikan daftar temuan secara bernomor, sebutkan **Letak di PRD (Bagian & Baris)**, **Masalah/Kontradiksinya**, dan **Solusi yang Disarankan**.
   - Tanyakan konfirmasi ke user sebelum merevisi `PRD.md`.

---

## Mode 2: Mengubah Ide Mentah Menjadi PRD Siap Eksekusi

Ketika user memberikan ide proyek yang masih kasar dan ingin dibuatkan PRD atau rencana proyek terstruktur, susun dengan struktur standar berikut:

1. **Ringkasan Produk & Prinsip Utama** (contoh: *100% Client-Side Zero Hosting Cost*, *Local AI <10ms*, atau *Dual-AI + Rule-Based Fallback*).
2. **Ruang Lingkup MVP** (*In-Scope* vs *Out-of-Scope* agar pengerjaan fokus dan tidak melebar).
3. **Alur Pengguna (User Flow)** langkah demi langkah.
4. **Tech Stack & Arsitektur Folder** (pohon direktori lengkap beserta tanggung jawab tiap file).
5. **Skema Data / Kontrak TypeScript (`types/contracts.ts`)** (interface utama agar frontend dan backend/engine sinkron).
6. **Roadmap / Task Board Bertahap**:
   - **Fase 1**: Core Setup, Konfigurasi & UI/Mockup
   - **Fase 2**: State Management, Engine Lokal / Rule-Based & Guardrails
   - **Fase 3**: Integrasi AI (Groq + Gemini Fallback) / Database / Ekspor File
   - **Fase 4**: Verifikasi Build, Unit Test & Polish UX

---

## Mode 3: Eksekusi PRD Langsung Jadi Aplikasi Utuh

Jika user langsung mengirimkan teks PRD lengkap untuk dibangun:
1. Buat daftar langkah kerja (`update_steps`) sesuai fase di PRD.
2. Gunakan `npm.cmd` untuk instalasi package di Windows.
3. Jika ada aset visual yang dibutuhkan (seperti frame PNG transparan, stiker AR, kartu huruf SVG A–Z, atau ikon ekstensi), buat **script generator aset lokal** (misal `scripts/generate-assets.mjs` dengan Node `zlib`/Buffer atau SVG) agar proyek langsung punya aset tajam dan siap jalan tanpa bergantung pada file eksternal yang hilang.
4. Pastikan `npm.cmd run build` atau `pytest` / `node --test` lulus 100% sebelum selesai.
