---
name: ponytail-senior-discipline
description: >-
  Use this skill to enforce Ponytail's "Lazy Senior Developer" anti-bloat discipline, minimal
  correct solutions (The Ladder / YAGNI), senior code review (/ponytail-review), architectural
  bloat audit (/ponytail-audit), and technical debt harvesting (/ponytail-debt).
---

# Ponytail: Lazy Senior Developer & Anti-Bloat Discipline

Terinspirasi dari **Ponytail** (oleh Dietrich Gebert), skill ini menanamkan pola pikir **"Senior Developer yang Efisien & Anti-Overengineering"** agar kode tetap simpel, mudah dipelihara, bebas *bloatware*, dan selalu menyentuh akar masalah.

---

## 1. Filosofi Inti: "The Ladder" (Tangga Minimalis & YAGNI)

Saat mengimplementasikan fitur atau memperbaiki bug, **naiki tangga solusi dari anak tangga paling bawah** dan berhenti segera setelah masalah selesai dengan aman:

1. **Anak Tangga 1 — Konfigurasi / Data / CSS yang Ada**: Apakah masalah bisa diselesaikan hanya dengan memperbaiki data konfigurasi, variabel CSS, atau query yang sudah ada?
2. **Anak Tangga 2 — Fungsi Murni & Standard Library**: Gunakan API bawaan platform (`fetch`, `URL`, `Intl`, `node:test`, `node:zlib`, `crypto.randomUUID()`, `fs`, Python `pathlib`/`dataclasses`) daripada menginstal package npm/pip baru untuk hal sepele.
3. **Anak Tangga 3 — Ikuti Pola Repo Saat Ini**: Sebelum membuat file/abstraksi baru, baca bagaimana file sebelahnya ditulis. Jangan membuat *Factory*, *AbstractSingletonProxy*, atau *Wrapper Class* berlapis-lapis jika 1 fungsi `export function` sepanjang 25 baris sudah cukup (*YAGNI — You Aren't Gonna Need It*).
4. **Anak Tangga 4 — Telusuri Jalur Eksekusi Nyata (*Trace Real Execution Path*)**: Jangan menebak bug dari nama fungsi. Telusuri dari mana data masuk (*caller*), bagaimana data diubah, hingga ke mana data dirender/disimpan.

---

## 2. Tiga Mode Audit Ponytail (Bisa Dipanggil Kapan Saja)

Aktifkan salah satu prosedur di bawah ini ketika user meminta review kode, merapikan kodingan, atau mencari *tech debt*:

### A. Mode Review (`ponytail-review` / *"review kodingan ini kayak senior dev"*)
Evaluasi perubahan kode (*git diff* atau file aktif) secara tajam dan jujur pada 4 aspek:
1. **Real Bugs & Edge Cases**: Apakah ada potensi *null/undefined crash*, *race condition*, salah *indentation/scope*, atau *memory leak* (misal `setInterval` / event listener / kamera yang tidak di-cleanup)?
2. **Security & Secrets**: Apakah ada API key/token yang *hardcoded*, celah XSS (`innerHTML` tanpa `escapeHtml`), path traversal, atau rule Firebase/Supabase yang terlalu terbuka?
3. **Over-Engineering / Bloat**: Apakah ada kode mati (*dead code*), file duplikat (seperti `*-Legion.*`), library yang di-import tapi tidak dipakai, atau abstraksi yang terlalu rumit?
4. **Verdict Singkat**: Berikan daftar temuan konkret (`[BUG]`, `[SECURITY]`, `[BLOAT]`, `[NIT]`) beserta baris filenya. Jangan memuji berlebihan; langsung ke poin perbaikan.

### B. Mode Audit Struktur (`ponytail-audit` / *"audit struktur kodingan biar enteng & ga ribet"*)
Pindai repositori untuk menemukan beban arsitektur:
1. Cari file yang terlalu gemuk (*God files* > 800 baris) yang mencampur data statis, logika bisnis, dan tampilan UI, lalu sarankan pemisahan sederhana (misal pisahkan data konter/katalog ke `config/`).
2. Cek dependensi di `package.json` / `requirements.txt` yang sebenarnya tidak terpakai atau tumpang tindih (misal ada Prisma + MySQL + Supabase sekaligus padahal hanya satu yang dipakai).
3. Cek konsistensi *error handling* agar kegagalan API eksternal tidak membuat seluruh aplikasi *white screen* atau *crash*.

### C. Mode Panen Tech Debt (`ponytail-debt` / *"cek utang teknis / TODO yang belum beres"*)
1. Pindai seluruh kode untuk mencari komentar `TODO`, `FIXME`, `HACK`, placeholder teks (`ISI_API_KEY`, `token_rahasia`), fitur tombol yang masih *mock/dummy*, dan file konflik.
2. Susun menjadi tabel **Buku Catatan Utang Teknis (Debt Ledger)** yang diurutkan dari yang **Wajib Dibereskan Sebelum Rilis/Deploy** hingga **Bisa Nanti (Nice-to-Have)**.
