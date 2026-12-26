# DESIGN — Sistem Desain Website Company Profile Kantor Hukum Umum

| Atribut | Detail |
| :--- | :--- |
| **Nama Proyek** | Website Company Profile Kantor Hukum Umum (*Firma Hukum Nusantara & Rekan*) |
| **Gaya Visual** | *Classic Editorial Authority* — tegas, tenang, bersih, dan terpercaya |
| **Target Standar** | Responsif (*mobile-first*), aksesibilitas WCAG AA, ringan tanpa *layout shift* |
| **Dokumen Terkait** | `PRD.md` (ruang lingkup & halaman), `AGENTS.md` (konvensi kode & workflow) |
| **File Implementasi Utama** | `assets/css/variables.css`, `assets/css/base.css`, `assets/css/layout.css`, `assets/css/components.css`, `assets/css/responsive.css` |

---

## 1. Filosofi & Arah Visual

Tampilan kantor hukum perlu memancarkan **kewibawaan, kejelasan informasi, dan ketenangan**, bukan elemen dekoratif berlebihan. Seluruh keputusan visual mengikuti empat prinsip:

1. **Keterbacaan & Hierarki Tegas:** Judul *serif* klasik dipadukan dengan teks isi *sans-serif* bersih agar informasi hukum dan cakupan layanan cepat dipindai.
2. **Ruang Negatif Cukup (*Generous Whitespace*):** Antar-*section* diberi jarak lega agar halaman terasa rapi dan tidak padat, terutama saat membaca profil advokat dan detail layanan.
3. **Aksen Emas Terukur:** Warna emas antik hanya dipakai sebagai aksen penanda (garis pemisah kecil, *border* aktif, ikon, dan label di atas latar gelap)—bukan untuk blok teks besar di latar terang.
4. **Minim Ornamen, Tajam & Konsisten:** Sudut elemen dibuat halus namun tegas (`4px–12px`), menghindari bentuk kartu membulat berlebihan atau bayangan tebal.

---

## 2. Sistem Warna

### 2.1 Palet Utama & Netral

| Kategori | Token CSS | Nilai Hex | Penggunaan Utama |
| :--- | :--- | :--- | :--- |
| **Primary (Brand)** | `--color-primary` | `#0F1F38` | Header/footer gelap, hero background, judul utama, tombol primer di latar terang |
| **Primary Hover** | `--color-primary-hover` | `#1A3154` | State *hover*/*active* elemen primer, kartu gelap interaktif |
| **Primary Soft** | `--color-primary-soft` | `#EDF1F7` | Latar tag kategori netral, sorotan baris ringan |
| **Accent (Dark BG)** | `--color-accent` | `#C59B48` | Garis aksen, ikon, tombol CTA emas di latar gelap (`#0F1F38`), border aktif |
| **Accent Hover** | `--color-accent-hover` | `#D4AF62` | State *hover* tombol/tautan aksen di latar gelap |
| **Accent Text (Light BG)** | `--color-accent-text` | `#7D5A1B` | Teks *eyebrow*, label kategori, dan tautan aksen di latar putih/hangat (lolos WCAG AA) |
| **Surface Light** | `--color-bg` | `#FFFFFF` | Latar utama halaman dan kartu |
| **Surface Alt (Cool)** | `--color-bg-alt` | `#F8F9FA` | Latar *section* selang-seling, header tabel, area input non-aktif |
| **Surface Warm** | `--color-bg-warm` | `#F4F1EA` | Blok sorotan kutipan, visi-misi, atau CTA lembut |
| **Text Primary** | `--color-text` | `#1E242E` | Paragraf utama dan judul sekunder |
| **Text Secondary** | `--color-text-secondary` | `#4A5568` | Deskripsi kartu, subjudul, teks footer di latar terang |
| **Text Muted** | `--color-text-muted` | `#596579` | *Caption*, breadcrumb, *placeholder* input, metadata ringan |
| **Border Default** | `--color-border` | `#DCE2EA` | Garis pemisah *section*, border kartu, divider footer terang |
| **Border Strong** | `--color-border-strong` | `#BAC4D2` | Border *input* form, state hover kartu |

### 2.2 Warna Semantik & Aksi

| Fungsi | Token CSS | Nilai Hex | Latar Pendamping | Catatan |
| :--- | :--- | :--- | :--- | :--- |
| **WhatsApp / Success** | `--color-whatsapp` | `#157347` | `#ECFDF3` | Tombol Floating WA, tombol kirim WA, status konfirmasi |
| **WhatsApp Hover** | `--color-whatsapp-hover` | `#0F5936` | — | State *hover* tombol WhatsApp |
| **Error / Validasi** | `--color-error` | `#B42318` | `#FEF3F2` | Pesan error input dan border field tidak valid |
| **Disclaimer / Warning** | `--color-warning-text` | `#7A4E0B` | `#FFFBEB` | Kotak *disclaimer* hukum (border: `#D99B26`) |
| **Focus Ring (Light)** | `--color-focus-light` | `#1D4ED8` | — | Indikator `:focus-visible` di latar terang |
| **Focus Ring (Dark)** | `--color-focus-dark` | `#E2B95F` | — | Indikator `:focus-visible` di latar gelap |

### 2.3 Aturan Kontras (WCAG AA)
* Teks putih `#FFFFFF` di atas `#0F1F38` (rasio sangat tinggi ~16:1) dan di atas `#157347` (~5.8:1).
* Teks gelap `#0F1F38` wajib digunakan di atas tombol emas `#C59B48` (bukan teks putih).
* Jangan memakai `#C59B48` sebagai warna teks di atas putih atau `#F4F1EA`; selalu gunakan `--color-accent-text` (`#7D5A1B`).
* Pastikan teks *muted* (`#596579`) tidak dipakai lebih kecil dari `13px` di atas latar berwarna hangat.

---

## 3. Sistem Tipografi

### 3.1 Pasangan Font (Hybrid: Google Fonts + System Fallback)
* **Heading / Display:** `'Playfair Display'` (weights `600`, `700`) — menghadirkan karakter formal dan terpercaya khas firma hukum.
  * *Fallback:* `Georgia, 'Times New Roman', serif`
* **Body / UI:** `'Inter'` (weights `400`, `500`, `600`, `700`) — netral, sangat terbaca pada ukuran kecil, form, dan tombol.
  * *Fallback:* `system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif`

**Snippet `<head>` yang direkomendasikan:**
```html
<link rel="preconnect" href="[https://fonts.googleapis.com](https://fonts.googleapis.com)" />
<link rel="preconnect" href="[https://fonts.gstatic.com](https://fonts.gstatic.com)" crossorigin />
<link
  href="[https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Playfair+Display:wght@600;700&display=swap](https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Playfair+Display:wght@600;700&display=swap)"
  rel="stylesheet"
/>
```

### 3.2 Skala Tipografi (Responsif dengan `clamp`)

| Peran Elemen | Font Family | Ukuran (`clamp` / Fixed) | Line Height | Weight | Letter Spacing |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Hero Title (`h1` beranda)** | Heading | `clamp(2.25rem, 4vw + 1rem, 3.5rem)` | `1.15` | `700` | `-0.02em` |
| **Page Title (`h1` sub-halaman)** | Heading | `clamp(1.875rem, 2.5vw + 1rem, 2.75rem)` | `1.2` | `700` | `-0.015em` |
| **Section Title (`h2`)** | Heading | `clamp(1.625rem, 2vw + 0.75rem, 2.25rem)` | `1.25` | `600` | `-0.01em` |
| **Card / Sub Title (`h3`)** | Heading / Body | `1.25rem` (`20px`) | `1.35` | `600` | `0` |
| **Eyebrow / Kicker** | Body | `0.8125rem` (`13px`) | `1.2` | `600` | `0.08em` (`uppercase`) |
| **Body Large (Lead)** | Body | `1.125rem` (`18px`) | `1.65` | `400` | `0` |
| **Body Default** | Body | `1rem` (`16px`) | `1.65` | `400` | `0` |
| **UI / Nav / Button / Label** | Body | `0.9375rem` (`15px`) | `1.4` | `500–600` | `0.01em` |
| **Caption / Helper / Legal** | Body | `0.8125rem` (`13px`) | `1.5` | `400` | `0` |

* **Batas panjang baris paragraf:** Maksimal `65ch–72ch` pada blok teks panjang (profil, deskripsi layanan, disclaimer) agar nyaman dibaca di layar lebar.

---

## 4. Spasi, Grid & Layout

### 4.1 Skala Spasi (Basis `4px` / `0.25rem`)
Gunakan kelipatan konsisten:
`4px` (`--space-1`), `8px` (`--space-2`), `12px` (`--space-3`), `16px` (`--space-4`), `24px` (`--space-6`), `32px` (`--space-8`), `48px` (`--space-12`), `64px` (`--space-16`), `80px` (`--space-20`), `96px` (`--space-24`).

* **Padding vertikal antar-*section*:** `56px–64px` di mobile, `80px–96px` di desktop.
* **Gap grid kartu:** `24px` (`--space-6`) standar; `32px` (`--space-8`) untuk kolom utama (mis. form vs info kontak).

### 4.2 Container & Breakpoints (*Mobile-First*)

| Breakpoint | Lebar Layar | Padding Samping Container | Kolom Grid Standar |
| :--- | :--- | :--- | :--- |
| **Mobile (Base)** | `360px – 767px` | `16px` (≥ `480px`: `20px`) | 1 kolom |
| **Tablet (`md`)** | `768px – 1023px` | `32px` | 2 kolom (kartu layanan/tim) |
| **Desktop (`lg`)** | `1024px – 1279px` | `32px` | 3 kolom (layanan/tim), 2 kolom (hero & kontak) |
| **Wide (`xl`)** | `≥ 1280px` | `40px` (`max-width: 1200px`) | Tetap terpusat, tidak meluber penuh |

* **Container bacaan sempit (`--container-narrow`):** `800px` untuk blok FAQ accordion atau narasi tunggal di `tentang.html`.

### 4.3 Ritme Latar Halaman
Selingi latar antar-*section* untuk memisahkan konten tanpa terlalu banyak garis pembatas:
`Hero (#0F1F38)` → `Ringkasan (#FFFFFF)` → `Layanan (#F8F9FA)` → `Nilai / Keunggulan (#FFFFFF)` → `Tim (#F4F1EA)` → `Statistik & CTA (#0F1F38)` → `Footer (#0A1628)`.

---

## 5. Bentuk, Border & Elevasi

| Token | Nilai | Penggunaan |
| :--- | :--- | :--- |
| `--radius-sm` | `4px` | Input, select, textarea, badge persegi halus |
| `--radius-md` | `8px` | Tombol, kartu, accordion, modal, alert box |
| `--radius-lg` | `12px` | Bingkai gambar hero, container peta, panel CTA besar |
| `--radius-full` | `9999px` | Tombol Floating WhatsApp, tombol filter kategori (*chip*) |
| `--shadow-sm` | `0 2px 8px rgba(15, 31, 56, 0.06)` | State *hover* ringan pada kartu interaktif |
| `--shadow-md` | `0 8px 24px rgba(15, 31, 56, 0.12)` | Navbar saat *scrolled*, tombol Floating WA |
| `--shadow-lg` | `0 16px 40px rgba(15, 31, 56, 0.22)` | Modal detail profil advokat |

**Aturan Lapisan (`z-index`):**
* Base content: `1`
* Sticky Header / Navbar: `100`
* Mobile Navigation Drawer: `200`
* Floating WhatsApp Button: `300`
* Modal Backdrop & Dialog: `400`

---

## 6. Panduan Aset Visual & Ikonografi

1. **Logo (`assets/images/logo.svg`):**
   * Versi vektor internal horizontal (ikon timbangan/pilar geometris sederhana + *wordmark* nama firma).
   * Tinggi di navbar: `36px–40px` di desktop, `32px` di mobile.
   * Sediakan varian warna terang untuk navbar/footer gelap (atau atur lewat CSS `fill` jika SVG inline).
2. **Rasio & Kompresi Gambar Lokal (`assets/images/`):**
   * `hero-law-office.webp`: rasio `4:3` atau `16:10` (target ≤ `250 KB`). Terapkan *gradient overlay* gelap jika teks menumpuk di atas foto agar kontras tetap ≥ `4.5:1`.
   * `about-office.webp`: rasio `4:3` (target ≤ `180 KB`).
   * `lawyer-01.webp` s.d. `lawyer-04.webp`: rasio seragam **`3:4`** (potret) dengan `object-fit: cover; object-position: top center;` agar wajah tidak terpotong (target ≤ `120 KB` per file).
   * `og-cover.jpg`: `1200 × 630 px`.
3. **Ikonografi (Hybrid):**
   * Gunakan **Lucide Icons** (CDN versi terkunci dengan atribut SRI `integrity` dan `crossorigin="anonymous"`, ukuran standar `20px` atau `24px`, `stroke-width: 1.75`) untuk ikon layanan, kontak, panah, dan penutup modal.
   * Ikon sangat krusial (logo WhatsApp, ikon hamburger/close) boleh menggunakan **SVG inline** langsung agar selalu tampil walau CDN eksternal gagal dimuat.
4. **Embed Peta (`kontak.html`):**
   * Dibungkus container rasio `16:9` (mobile minimal tinggi `260px`, desktop `380px`) dengan `border-radius: var(--radius-lg)` dan `border: 1px solid var(--color-border)`.
   * Sertakan link teks eksplisit `Buka di Google Maps` tepat di bawah peta sebagai *fallback*.

---

## 7. Spesifikasi Komponen UI

### 7.1 Header / Navbar & Mobile Drawer
* **Tinggi:** `72px` (desktop), `64px` (mobile), posisi `sticky; top: 0;`.
* **Latar:** `#0F1F38` (transparan tipis/solid saat scroll dengan garis bawah `1px solid rgba(197, 155, 72, 0.25)`).
* **Susunan Desktop:** Logo di kiri → 5 tautan (`Beranda`, `Tentang Kami`, `Layanan`, `Tim Advokat`, `Kontak`) di tengah/kanan → 1 tombol CTA emas (`Konsultasi`).
* **Penanda Aktif:** Tautan halaman aktif (`aria-current="page"`) memakai warna `--color-accent` dan garis bawah `2px`.
* **Mobile (`< 1024px`):** Tampilkan logo + tombol hamburger (`44×44px` minimum tap target). Saat terbuka, menu tampil penuh di bawah navbar (slide/collapse) dengan tautan vertikal mudah disentuh (`min-height: 48px`).

### 7.2 Breadcrumb & Page Header (Sub-halaman)
* Background `#0F1F38` dengan padding vertikal `48px–64px`, aksen garis emas tipis (`48px × 3px`) di bawah judul.
* Breadcrumb di atas `<h1>` memakai ukuran `13px`, teks aktif putih/emas lembut, pemisah `/` atau ikon chevron halus.

### 7.3 Tombol (`Buttons`)
Tinggi minimum `44px` (target sentuh aman), padding horizontal `20px–24px`, `border-radius: var(--radius-md)`, `font-weight: 600`.
* **`.btn-primary`:** Latar `#0F1F38`, teks `#FFFFFF`. Hover `#1A3154`. (Untuk latar terang.)
* **`.btn-accent`:** Latar `#C59B48`, teks `#0F1F38`. Hover `#D4AF62`. (CTA utama di navbar & hero gelap.)
* **`.btn-outline`:** Latar transparan, border `1.5px solid #0F1F38`, teks `#0F1F38`. Hover isi `#0F1F38` teks putih.
* **`.btn-outline-light`:** Latar transparan, border `1.5px solid rgba(255,255,255,0.65)`, teks `#FFFFFF`. Hover border `#C59B48` warna teks `#C59B48`.
* **`.btn-whatsapp`:** Latar `#157347`, teks `#FFFFFF`, ikon WhatsApp di kiri. Hover `#0F5936`.

### 7.4 Kartu (`Cards`)
Gaya dasar: latar `#FFFFFF`, border `1px solid var(--color-border)`, `border-radius: var(--radius-md)`, padding `24px` (`32px` untuk kartu kontak/visi-misi).
* **Kartu Layanan:** Ikon `28px` di kotak `#EDF1F7` (`48×48px`) atau garis emas atas `3px`, badge kategori kecil, judul `h3`, daftar ringkas cakupan perkara, dan tautan/tombol `Konsultasikan Bidang Ini` di dasar kartu (`margin-top: auto` agar sejajar dalam grid).
* **Kartu Advokat:** Foto `aspect-ratio: 3/4` di bagian atas (tanpa padding), isi teks di bawah (nama `h3`, jabatan berwarna `--color-accent-text`, fokus praktik, bio singkat 2–3 baris, tombol `Lihat Profil`).
* **Kartu Nilai / Keunggulan:** Minimalis tanpa shadow berat, aksen angka indeks (`01`, `02`, ...) berfont serif atau ikon garis tipis.
* **Kartu Statistik (di band gelap):** Angka besar `clamp(2rem, 3vw, 2.75rem)` serif berwarna `#C59B48`, label keterangan `14px` putih redup (`rgba(255,255,255,0.85)`).

### 7.5 Filter Kategori (`layanan.html`)
* Barisan tombol chip (`border-radius: var(--radius-full)`), dapat membungkus baris (*flex-wrap*) di mobile.
* **Default:** Latar `#FFFFFF`, border `1px solid var(--color-border-strong)`, teks `#4A5568`.
* **Aktif (`aria-pressed="true"`):** Latar `#0F1F38`, border `#0F1F38`, teks `#FFFFFF`.

### 7.6 Accordion FAQ (`layanan.html`)
* Setiap item dipisahkan garis bawah `1px solid var(--color-border)`.
* Tombol pemicu penuh lebar (`min-height: 56px`), teks pertanyaan rata kiri (`font-weight: 600`), ikon `+`/`chevron` di kanan yang berputar `180deg` saat `aria-expanded="true"`.
* Isi jawaban menggunakan latar `#F8F9FA` atau putih bersih dengan padding bawah `20px`.

### 7.7 Modal Detail Profil Advokat (`tim.html`)
* Overlay latar `rgba(10, 22, 40, 0.72)`.
* Kotak dialog `max-width: 640px`, latar `#FFFFFF`, `border-radius: var(--radius-lg)`, padding `24px–32px`, `max-height: 90vh; overflow-y: auto`.
* Mobile: tata letak foto & bio bertumpuk vertikal. Desktop: 2 kolom (foto kecil `180px` + detail bio/pendidikan/pengalaman).
* Tombol tutup `×` (`44×44px`) di pojok kanan atas.

### 7.8 Formulir Konsultasi & Disclaimer (`kontak.html`)
* **Layout Desktop:** Grid 2 kolom — kolom kiri (`~40%`) berisi Kartu Info Kontak & Disclaimer; kolom kanan (`~60%`) berisi Formulir. Di mobile bertumpuk (form atau info kontak sesuai urutan HTML yang logis).
* **Input / Select / Textarea:** Tinggi min `44px` (`textarea` min `120px`), padding `10px 14px`, border `1px solid var(--color-border-strong)`, `border-radius: var(--radius-sm)`, ukuran font minimal `16px` (mencegah auto-zoom di iOS Safari).
* **Label:** Selalu terlihat di atas input (`font-weight: 500`, margin bawah `6px`), tanda wajib `*` berwarna `--color-error`.
* **State Error:** Border `#B42318`, latar sangat lembut `#FEF3F2` opsional, pesan error muncul tepat di bawah field (`13px`, teks `#B42318`, terhubung dengan `aria-describedby`).
* **State Fokus:** Border `#0F1F38` dan `box-shadow: 0 0 0 3px rgba(29, 78, 216, 0.18)`.
* **Kotak Disclaimer:** Latar `#FFFBEB`, border kiri `4px solid #D99B26`, teks `#7A4E0B` (`14px`), diletakkan di dekat tombol kirim atau kartu kontak.
* **Kotak Konfirmasi Pasca-Submit:** Latar `#ECFDF3`, border `1px solid #157347`, menampilkan pesan bahwa tab WhatsApp sedang dibuka beserta tautan manual cadangan jika *popup* terblokir browser.

### 7.9 Floating WhatsApp Button
* Posisi: `position: fixed; right: 20px; bottom: 20px;` (desktop `24px`).
* Ukuran: `52×52px` di mobile, atau kapsul ringkas (`height: 52px`, ikon + teks `WhatsApp`) di desktop (`≥ 768px`).
* Warna `#157347`, ikon putih, bayangan `--shadow-md`, tooltip/`aria-label="Konsultasi melalui WhatsApp"`.

### 7.10 Banner CTA Pra-Footer & Footer
* **CTA Pra-Footer:** Band `#F4F1EA` dengan aksen garis atas emas atau `#0F1F38` bernuansa kontras; menampilkan 1 kalimat ajakan ringkas dan 1–2 tombol aksi (`Konsultasi via WhatsApp` / `Kirim Pesan`).
* **Footer:** Latar `#0A1628`, teks putih redup (`#CBD5E1`), judul kolom `#FFFFFF` dengan huruf kapital kecil/tegas. Grid 3–4 kolom di desktop (Profil singkat, Navigasi Cepat, Layanan Utama, Kontak & Jam Operasional). Bagian bawah dipisahkan garis `1px solid rgba(255,255,255,0.12)` untuk *copyright* dan *disclaimer* hukum singkat.

---

## 8. Interaksi, Gerak & Aksesibilitas

* **Durasi Transisi:** Standar `180ms ease` untuk hover warna/border/bayangan, `240ms ease` untuk membuka drawer/accordion/modal.
* **Reduced Motion:** Wajib nonaktifkan animasi transisi dan smooth scroll jika pengguna memilih `@media (prefers-reduced-motion: reduce)`.
* **Fokus Keyboard:** Gunakan `:focus-visible` yang selalu terlihat (`outline: 2px solid var(--color-focus-light); outline-offset: 2px;` dan versi `#E2B95F` di dalam area gelap `.section-dark`, header, dan footer).
* **Skip Link:** Sediakan tautan *skip to content* (`Lewati ke konten utama`) sebagai elemen pertama di `<body>`, tersembunyi secara visual sampai mendapat fokus keyboard.
* **Area Sentuh:** Semua tombol, tautan navigasi mobile, chip filter, header FAQ, dan ikon tutup modal minimal `44 × 44 px`.

---

## 9. Referensi Token CSS (`assets/css/variables.css`)

```css
:root {
  /* Palette - Brand & Accent */
  --color-primary: #0f1f38;
  --color-primary-hover: #1a3154;
  --color-primary-dark: #0a1628;
  --color-primary-soft: #edf1f7;
  --color-accent: #c59b48;
  --color-accent-hover: #d4af62;
  --color-accent-text: #7d5a1b;

  /* Palette - Neutrals */
  --color-bg: #ffffff;
  --color-bg-alt: #f8f9fa;
  --color-bg-warm: #f4f1ea;
  --color-text: #1e242e;
  --color-text-secondary: #4a5568;
  --color-text-muted: #596579;
  --color-text-on-dark: #e2e8f0;
  --color-border: #dce2ea;
  --color-border-strong: #bac4d2;

  /* Palette - Semantic */
  --color-whatsapp: #157347;
  --color-whatsapp-hover: #0f5936;
  --color-success-bg: #ecfdf3;
  --color-error: #b42318;
  --color-error-bg: #fef3f2;
  --color-warning-text: #7a4e0b;
  --color-warning-bg: #fffbeb;
  --color-warning-border: #d99b26;
  --color-focus-light: #1d4ed8;
  --color-focus-dark: #e2b95f;

  /* Typography */
  --font-heading: 'Playfair Display', Georgia, 'Times New Roman', serif;
  --font-body: 'Inter', system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif;

  --text-xs: 0.8125rem;
  --text-sm: 0.9375rem;
  --text-base: 1rem;
  --text-lg: 1.125rem;
  --text-xl: 1.25rem;
  --text-h2: clamp(1.625rem, 2vw + 0.75rem, 2.25rem);
  --text-h1-page: clamp(1.875rem, 2.5vw + 1rem, 2.75rem);
  --text-h1-hero: clamp(2.25rem, 4vw + 1rem, 3.5rem);

  --leading-tight: 1.2;
  --leading-normal: 1.5;
  --leading-relaxed: 1.65;

  /* Spacing */
  --space-1: 0.25rem;
  --space-2: 0.5rem;
  --space-3: 0.75rem;
  --space-4: 1rem;
  --space-6: 1.5rem;
  --space-8: 2rem;
  --space-12: 3rem;
  --space-16: 4rem;
  --space-20: 5rem;
  --space-24: 6rem;

  /* Layout */
  --container-max: 1200px;
  --container-narrow: 800px;
  --header-height: 72px;

  /* Radius */
  --radius-sm: 4px;
  --radius-md: 8px;
  --radius-lg: 12px;
  --radius-full: 9999px;

  /* Shadows */
  --shadow-sm: 0 2px 8px rgba(15, 31, 56, 0.06);
  --shadow-md: 0 8px 24px rgba(15, 31, 56, 0.12);
  --shadow-lg: 0 16px 40px rgba(15, 31, 56, 0.22);

  /* Motion */
  --transition-fast: 180ms ease;
  --transition-base: 240ms ease;

  /* Z-index */
  --z-header: 100;
  --z-drawer: 200;
  --z-floating: 300;
  --z-modal: 400;
}
```

---

## 10. Checklist Kepatuhan Desain (*Design QA*)

- [ ] Seluruh warna komponen merujuk ke variabel di `variables.css` (tidak ada hex acak di file CSS lain).
- [ ] Teks aksen di atas latar putih/hangat memakai `#7D5A1B`, bukan `#C59B48`.
- [ ] Rasio foto seluruh kartu tim seragam (`3:4`) dengan `object-position: top center`.
- [ ] Tidak ada *horizontal scroll* pada lebar `360px`, `768px`, `1280px`, dan `1440px`.
- [ ] Input formulir memakai `font-size: 16px` minimal dan menampilkan error jelas tanpa mengandalkan warna saja.
- [ ] Tombol Floating WhatsApp tidak menutupi tautan penting di footer atau tombol *submit* form di mobile.
- [ ] Halaman tetap rapi memakai font fallback sistem jika Google Fonts atau CDN ikon tidak termuat.