# AGENTS — Panduan Kerja & Konvensi Kode AI Agent

| Atribut | Detail |
| :--- | :--- |
| **Nama Proyek** | Website Company Profile Kantor Hukum Umum (*Firma Hukum Nusantara & Rekan*) |
| **Peran Dokumen** | Aturan operasional, konvensi teknis, batasan ruang lingkup, dan checklist QA bagi AI agent |
| **Tech Stack** | HTML5, CSS3 (modular), Vanilla JavaScript (ES6+) — tanpa bundler & tanpa backend |
| **Strategi Aset** | Hybrid (aset lokal internal + Google Fonts, ikon CDN ber-SRI, dan Google Maps embed) |
| **Dokumen Acuan** | `PRD.md` (fitur, halaman, kriteria penerimaan) & `DESIGN.md` (warna, tipografi, komponen) |

---

## 1. Hierarki Dokumen (*Source of Truth*)

Sebelum menulis, mengubah, atau menghapus file apa pun, agent wajib membaca dan memprioritaskan aturan dengan urutan berikut:

1. **Instruksi eksplisit user** pada sesi aktif.
2. **`PRD.md`** — menentukan daftar halaman, fitur MVP, aturan validasi form, struktur direktori, dan *Definition of Done*.
3. **`DESIGN.md`** — menentukan token CSS, warna, kontras WCAG AA, tipografi, spasi, rasio gambar, dan perilaku komponen UI.
4. **`AGENTS.md`** — menentukan cara eksekusi, konvensi kode, keamanan, dan standar verifikasi.

Jika ditemukan ambiguitas atau konflik antar-dokumen, **berhenti sejenak dan konfirmasi ke user** sebelum melanjutkan implementasi.

---

## 2. Batasan Ketat (*Guardrails*)

### 2.1 Yang Wajib Dilakukan
* Pertahankan arsitektur **multi-page statis** (`index.html`, `tentang.html`, `layanan.html`, `tim.html`, `kontak.html`, dan opsional `404.html`).
* Tulis seluruh perubahan secara langsung di struktur folder yang sudah disepakati pada `PRD.md`.
* Gunakan data dummy dan teks *Lorem Ipsum* berbahasa Indonesia yang wajar serta mudah diganti konten riil klien.
* Jaga agar website tetap langsung berjalan saat dibuka lewat browser atau Live Server tanpa perintah `build`.

### 2.2 Yang Dilarang Tanpa Persetujuan User
* **Jangan menambahkan framework/bundler:** dilarang memakai React, Vue, Next.js, Tailwind CSS, Bootstrap, jQuery, Sass/SCSS, Webpack, Vite, atau `package.json`/NPM runtime.
* **Jangan membuat backend atau fitur di luar MVP:** dilarang menambahkan server, database, API internal, CMS, login, unggah dokumen, payment gateway, booking kalender *real-time*, blog dinamis, atau multi-bahasa.
* **Jangan menyuntikkan header/footer lewat `fetch()` JS:** markup header, footer, dan floating WhatsApp wajib ditulis statis di setiap file HTML agar bebas *layout shift* dan tetap ramah SEO.
* **Jangan menulis nilai warna hex sembarangan** di luar `assets/css/variables.css` (semua file CSS lain wajib memakai `var(--color-*)`).
* **Jangan melakukan refactor besar di luar cakupan tugas** yang diminta user atau menghapus file dokumentasi (`PRD.md`, `DESIGN.md`, `AGENTS.md`).
* **Jangan menyebarkan nomor WhatsApp atau nama firma di banyak file JS:** seluruh logika JS wajib membaca dari `assets/js/config.js`.

---

## 3. Alur Kerja Agent (*Execution Workflow*)

Kerjakan proyek secara bertahap dan terukur agar mudah ditinjau:

1. **Tahap 1 — Audit & Rencana:**
   * Baca `PRD.md`, `DESIGN.md`, `AGENTS.md`, serta periksa file yang sudah ada di direktori projek.
   * Susun rencana singkat daftar file yang akan dibuat/diubah sebelum melakukan penulisan massal.
2. **Tahap 2 — Fondasi & Halaman Statis:**
   * Buat kerangka folder `assets/css/`, `assets/js/`, `assets/images/`, `assets/icons/`.
   * Implementasikan CSS sesuai urutan: `variables.css` → `base.css` → `layout.css` → `components.css` → `responsive.css`.
   * Buat aset vektor internal awal (`logo.svg`, `favicon.svg`) dan siapkan placeholder gambar lokal dengan rasio sesuai `DESIGN.md`.
   * Bangun seluruh halaman HTML semantik lengkap dengan header, breadcrumb (sub-halaman), konten, CTA pra-footer, dan footer.
3. **Tahap 3 — Interaktivitas JS & Verifikasi:**
   * Implementasikan `config.js`, `main.js`, `services-filter.js`, dan `contact-whatsapp.js`.
   * Jalankan checklist QA pada Bagian 8, perbaiki temuan, lalu sajikan ringkasan hasil.

---

## 4. Konvensi Penulisan Kode

### 4.1 Penamaan & Struktur File
* **File, folder, dan class CSS:** gunakan `kebab-case` (contoh: `hero-law-office.webp`, `services-filter.js`, `.service-card`).
* **Variabel & fungsi JavaScript:** gunakan `camelCase` (contoh: `formatWhatsappMessage`, `isValidPhone`).
* **Konstanta global konfigurasi:** gunakan `UPPER_SNAKE_CASE` (contoh: `SITE_CONFIG`).
* **ID HTML & parameter query:** gunakan `kebab-case` yang deskriptif (contoh: `#contact-form`, `?layanan=bisnis`).
* **Indentasi:** 2 spasi untuk HTML, CSS, dan JS; gunakan UTF-8 dan akhiri file dengan *newline*.

### 4.2 Standar HTML5, SEO & Aksesibilitas
* Gunakan `<!DOCTYPE html>` dan `<html lang="id">`.
* Sediakan `<title>` dan `<meta name="description">` **unik** di tiap halaman, ditambah tag Open Graph dasar (`og:title`, `og:description`, `og:image`).
* Letakkan tautan *skip to content* (`Lewati ke konten utama`) sebagai elemen fokus pertama di dalam `<body>` yang mengarah ke `<main id="main-content">`.
* Gunakan tag semantik (`<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<footer>`) dan **tepat satu `<h1>` per halaman** dengan urutan heading berjenjang (`h1` → `h2` → `h3`).
* Tandai tautan navbar halaman aktif dengan `aria-current="page"`.
* Gunakan **relative path** tanpa leading slash yang merusak subdirektori (contoh: `assets/css/variables.css`, `layanan.html`), agar aman saat di-host di subpath (seperti GitHub Pages).
* Setiap gambar wajib memiliki `alt` yang deskriptif (atau `alt=""` bila murni dekoratif), atribut `width` & `height` untuk mencegah CLS, dan `loading="lazy"` untuk gambar di bawah *fold*.
* Setiap kontrol form wajib terhubung ke `<label for="...">`, pesan error memakai `aria-describedby` dan `aria-invalid="true"`.

### 4.3 Standar CSS3 Modular
Urutan pemuatan wajib di `<head>` seluruh halaman:
1. `assets/css/variables.css` — hanya deklarasi `:root` sesuai `DESIGN.md`.
2. `assets/css/base.css` — *reset* ringan, tipografi dasar, `:focus-visible`, `.sr-only`, `.skip-link`, dan aturan `@media (prefers-reduced-motion: reduce)`.
3. `assets/css/layout.css` — `.container`, `.container-narrow`, sistem grid, sticky header, mobile drawer, breadcrumb, dan footer.
4. `assets/css/components.css` — button, card, badge, filter chip, accordion FAQ, modal advokat, form, kotak disclaimer/konfirmasi, dan floating WhatsApp.
5. `assets/css/responsive.css` — *mobile-first* media queries (`768px`, `1024px`, `1280px`).

Aturan visual krusial (rujuk `DESIGN.md`):
* Teks aksen di atas latar putih/hangat **wajib** memakai `var(--color-accent-text)` (`#7d5a1b`), **bukan** `var(--color-accent)`.
* Tombol emas `var(--color-accent)` **wajib** menggunakan teks gelap `var(--color-primary)`.
* Foto advokat wajib `aspect-ratio: 3 / 4; object-fit: cover; object-position: top center;`.
* Ukuran font `input`, `select`, dan `textarea` minimal `1rem` (`16px`) untuk mencegah *auto-zoom* pada iOS Safari.
* Target sentuh minimum elemen interaktif: `44 × 44 px`.
* Jangan gunakan `!important` kecuali untuk utilitas aksesibilitas sangat terbatas.

### 4.4 Standar Vanilla JavaScript & Keamanan
Urutan pemuatan sebelum `</body>` (semua memakai atribut `defer`):
1. `assets/js/config.js` (semua halaman)
2. `assets/js/main.js` (semua halaman)
3. `assets/js/services-filter.js` (hanya `layanan.html`)
4. `assets/js/contact-whatsapp.js` (hanya `kontak.html`)

Aturan kode & keamanan:
* Awali file script logika dengan `'use strict';` dan bungkus inisialisasi agar tidak mencemari *global scope* (selain `SITE_CONFIG` di `config.js`).
* Selalu lakukan pengecekan keberadaan elemen DOM (`if (!form) return;`) sebelum memasang *event listener* agar tidak muncul error console di halaman lain.
* **Cegah XSS:** jangan pernah menyisipkan input user atau parameter URL memakai `innerHTML`; gunakan `textContent` atau properti `.value` yang divalidasi.
* Semua tautan eksternal dengan `target="_blank"` wajib memakai `rel="noopener noreferrer"`.
* Gunakan `encodeURIComponent()` saat membentuk URL WhatsApp `https://wa.me/...`.
* Pastikan keyboard accessibility untuk komponen interaktif:
  * **Mobile menu:** `aria-expanded`, tutup dengan tombol `Escape` atau klik tautan.
  * **Filter layanan:** `aria-pressed="true/false"`.
  * **Accordion FAQ:** `aria-expanded`, `aria-controls`, dan atribut `hidden` pada panel jawaban.
  * **Modal profil advokat:** tutup dengan tombol `×`, klik backdrop, atau `Escape`, serta kembalikan fokus ke tombol pemicu setelah ditutup.

---

## 5. Kontrak Data & Alur Interaktif

### 5.1 Konfigurasi Terpusat (`assets/js/config.js`)
Simpan metadata operasional yang mudah diubah pada satu objek konstan:

```js
const SITE_CONFIG = Object.freeze({
  firmName: 'Firma Hukum Nusantara & Rekan',
  waNumber: '6281234567890', // Format internasional tanpa '+' atau spasi (placeholder)
  defaultWaMessage:
    'Halo Firma Hukum Nusantara & Rekan, saya ingin menanyakan informasi layanan konsultasi awal.',
  officeEmail: 'halo@nusantarahukum-contoh.id',
  officePhoneDisplay: '+62 812-3456-7890'
});
```

### 5.2 Pemetaan Slug Layanan (`?layanan=<slug>`)
Gunakan slug konsisten di `layanan.html` (tautan tombol `Konsultasikan Bidang Ini`) dan `kontak.html` (opsi `<select name="practiceArea">`):

| Slug Query | Nilai / Label Bidang Hukum | Kategori Filter |
| :--- | :--- | :--- |
| `perdata` | Hukum Perdata | `individu` |
| `pidana` | Hukum Pidana | `individu` |
| `bisnis` | Hukum Bisnis & Korporasi | `bisnis` |
| `keluarga-waris` | Hukum Keluarga & Waris | `individu` |
| `ketenagakerjaan` | Hukum Ketenagakerjaan | `bisnis` |
| `pertanahan` | Hukum Pertanahan & Properti | `individu` |
| `umum` | Umum / Lainnya | — (opsi default tambahan di form) |

`contact-whatsapp.js` hanya boleh melakukan *pre-select* jika nilai `?layanan=` cocok dengan salah satu opsi valid di `<select>`; abaikan nilai asing.

### 5.3 Validasi Form Konsultasi (`kontak.html`)
Aturan wajib di `contact-whatsapp.js` (selaras dengan `PRD.md`):
* `fullName`: wajib, minimal 3 karakter setelah `.trim()`.
* `phone`: wajib, hanya angka (boleh diawali `+`, `08`, atau `62`), total 9–15 digit setelah dibersihkan dari spasi/tanda hubung.
* `email`: opsional; jika diisi wajib valid sesuai format email dasar.
* `practiceArea`: wajib dipilih.
* `message`: wajib, minimal 15 karakter setelah `.trim()` (tampilkan batas saran 500 karakter).
* `consent`: checkbox wajib dicentang.

Perilaku saat *submit*:
* Jika tidak valid: tahan submit (`event.preventDefault()`), tampilkan pesan error Bahasa Indonesia di bawah field terkait, set `aria-invalid="true"`, dan pindahkan fokus ke field invalid pertama.
* Jika valid: susun template pesan WhatsApp persis seperti di `PRD.md`, bentuk URL `https://wa.me/${SITE_CONFIG.waNumber}?text=${encodeURIComponent(text)}`, buka di tab baru (`noopener,noreferrer`), dan tampilkan kotak konfirmasi berisi **tautan cadangan manual** jika popup diblokir browser.

---

## 6. Kebijakan Aset Hybrid & Resiliensi Offline

* **Google Fonts:** gunakan `<link rel="preconnect">` ke `fonts.googleapis.com` dan `fonts.gstatic.com` (`crossorigin`) serta `display=swap`. Fallback font sistem wajib rapi.
* **Ikon Eksternal (Lucide Icons CDN):** gunakan versi terkunci (bukan `@latest`), sertakan atribut `integrity` (SRI) dan `crossorigin="anonymous"`.
* **Ikon Kritis (Inline SVG):** ikon WhatsApp, hamburger menu, dan tutup (`×`) diutamakan sebagai SVG inline agar tetap muncul meskipun CDN gagal dimuat.
* **Gambar Lokal (`assets/images/`):**
  * `hero-law-office.webp` (target ≤ `250 KB`, rasio `4:3` atau `16:10`)
  * `about-office.webp` (target ≤ `180 KB`, rasio `4:3`)
  * `lawyer-01.webp` s.d. `lawyer-04.webp` (target ≤ `120 KB`, rasio `3:4`)
  * `og-cover.jpg` (`1200 × 630 px`)
  * Jika foto final belum tersedia, buat placeholder SVG lokal yang bersih dengan rasio tepat (bukan *broken image* atau tautan *hotlink* acak yang mudah mati).
* **Embed Peta (`kontak.html`):** gunakan `loading="lazy"` dan `referrerpolicy="no-referrer-when-downgrade"` pada `<iframe>`, selalu disertai link teks `Buka di Google Maps` tepat di bawahnya.

---

## 7. Penyesuaian Aksesibilitas & Performa

* Jangan memblokir rendering halaman dengan script sinkron di `<head>`.
* Hindari animasi CSS yang memicu *layout thrashing* (utamakan `transform` dan `opacity`).
* Pastikan `Floating WhatsApp Button` tidak menutupi tombol submit form atau tautan legal di footer pada layar mobile (`padding-bottom` footer memadai).
* Pastikan `:focus-visible` memiliki kontras jelas di area terang (`--color-focus-light`) maupun gelap (`--color-focus-dark`).

---

## 8. Checklist QA Sebelum Menyatakan Selesai

Agent wajib memverifikasi poin berikut sebelum mengakhiri tugas:

- [ ] Seluruh halaman (`index.html`, `tentang.html`, `layanan.html`, `tim.html`, `kontak.html`) memiliki `<title>`, `<meta description>`, Open Graph dasar, skip link, dan tepat satu `<h1>`.
- [ ] Semua tautan navigasi, CTA, breadcrumb, footer, dan `assets/*` valid (tidak ada 404 / *broken link*).
- [ ] Tidak ada error atau warning kritis di Console browser pada semua halaman.
- [ ] Tidak ada *horizontal scroll* pada viewport `360px`, `4