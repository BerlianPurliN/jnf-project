# PRD — Website Company Profile Kantor Hukum Umum

| Atribut | Detail |
| :--- | :--- |
| **Nama Proyek** | Website Company Profile Kantor Hukum Umum (Placeholder: *Firma Hukum Nusantara & Rekan*) |
| **Tipe Proyek** | Website statis *multi-page* (company profile & gerbang konsultasi awal) |
| **Tech Stack** | HTML5, CSS3 (modular), Vanilla JavaScript (ES6+) |
| **Strategi Aset** | Hybrid — kombinasi aset internal (lokal) dan eksternal (CDN/embed) sesuai *best practice* |
| **Status Konten** | Placeholder / *Lorem Ipsum* (siap diganti konten riil klien) |
| **Status Dokumen** | Draf MVP v1.0 |
| **Dokumen Terkait** | `AGENTS.md` (aturan kerja & konvensi kode), `DESIGN.md` (sistem desain, warna, tipografi, komponen) |

---

## 1. Tujuan Aplikasi

### 1.1 Latar Belakang & Ringkasan
Website ini dirancang sebagai profil digital sederhana untuk sebuah **kantor hukum umum** yang menangani perkara perdata, pidana, bisnis/korporasi, keluarga & waris, ketenagakerjaan, serta pertanahan. Fokus utama versi MVP adalah menghadirkan citra profesional dan terpercaya, menyajikan informasi layanan secara jelas, serta mengarahkan calon klien ke konsultasi awal melalui **WhatsApp** tanpa ketergantungan backend.

Seluruh nama entitas, alamat, profil advokat, nomor kontak, dan teks paragraf pada tahap MVP menggunakan data contoh (*dummy*) serta teks *Lorem Ipsum* yang mudah diperbarui.

### 1.2 Tujuan Utama
1. **Membangun kredibilitas awal:** Memberikan informasi profil firma, cakupan bidang hukum, dan jajaran advokat dengan tampilan rapi, tegas, dan profesional.
2. **Memudahkan pencarian informasi layanan:** Membantu pengunjung memahami bidang layanan yang ditangani beserta alur konsultasi secara ringkas.
3. **Menurunkan hambatan kontak:** Memfasilitasi pengiriman pesan konsultasi awal terstruktur langsung ke WhatsApp kantor hukum dengan validasi formulir di sisi klien.
4. **Ringan, stabil, dan mudah dirawat:** Dapat di-*host* di layanan *static hosting* mana pun tanpa server, database, atau proses *build* rumit.

### 1.3 Batasan Proyek (*Non-Goals* MVP)
* Tidak menggunakan backend server, database, API internal, atau CMS/panel admin.
* Tidak menyediakan sistem login, portal klien, atau unggah dokumen perkara.
* Tidak menyediakan pembayaran online, penjadwalan kalender *real-time*, maupun pengiriman email server-side.
* Tidak menyertakan sistem blog/artikel dinamis atau fitur multi-bahasa pada tahap MVP.

---

## 2. Target User

| Segmen Pengguna | Deskripsi Singkat | Kebutuhan Utama | Aksi yang Diharapkan |
| :--- | :--- | :--- | :--- |
| **Klien Individu** | Masyarakat umum yang menghadapi persoalan hukum pribadi (perdata, keluarga, waris, pidana, sengketa properti). | Mengetahui apakah firma menangani jenis kasus mereka, siapa advokatnya, dan cara berkonsultasi dengan aman. | Menjelajahi layanan, lalu mengirim pesan awal via formulir/tombol WhatsApp. |
| **Pelaku Usaha / UMKM & Korporasi** | Pemilik usaha, manajer, atau HR yang butuh pendampingan kontrak, legalitas, ketenagakerjaan, atau sengketa bisnis. | Menilai profesionalisme, kejelasan ruang lingkup layanan bisnis, dan lokasi/jam operasional kantor. | Melihat profil firma & tim, lalu menghubungi kantor untuk menjadwalkan diskusi. |
| **Pencari Informasi & Mitra** | Rekanan, media, mahasiswa, atau pihak ketiga yang memverifikasi alamat, kontak resmi, dan struktur kantor hukum. | Mengakses alamat lengkap, peta lokasi, email, telepon, dan profil singkat kantor dengan cepat di desktop maupun mobile. | Membuka halaman Tentang/Kontak dan menyalin info kontak resmi atau membuka peta. |

---

## 3. Feature MVP

### 3.1 Fitur Fungsional Inti
* **F1 — Navigasi Multi-Page Responsif:**
  * Header/navbar konsisten di seluruh halaman dengan penanda halaman aktif (`aria-current="page"`).
  * Menu *hamburger* pada layar mobile yang dapat diakses via klik maupun keyboard (`Enter`/`Escape`) dengan atribut `aria-expanded`.
  * Markup header dan footer ditempatkan langsung di tiap file HTML agar SEO optimal dan bebas *layout shift* (tanpa *fetch* komponen via JS).
* **F2 — Profil & Kredibilitas Firma:**
  * Bagian ringkasan kantor, nilai kerja/keunggulan, visi & misi, serta angka statistik sederhana (contoh placeholder: tahun berdiri, jumlah bidang layanan, estimasi klien/perkara).
* **F3 — Katalog Layanan Hukum Umum:**
  * Daftar 6 bidang praktik standar: *Hukum Perdata*, *Hukum Pidana*, *Hukum Bisnis & Korporasi*, *Hukum Keluarga & Waris*, *Hukum Ketenagakerjaan*, dan *Hukum Pertanahan & Properti*.
  * Dilengkapi filter kategori sederhana berbasis Vanilla JS (mis. *Semua*, *Individu*, *Bisnis*) serta accordion FAQ singkat untuk pertanyaan umum proses konsultasi.
* **F4 — Profil Tim Advokat:**
  * Grid kartu profil advokat (foto rasio konsisten, nama dummy, jabatan, fokus bidang praktik, bio singkat *Lorem Ipsum*).
* **F5 — Formulir Konsultasi Statis (Validasi JS → Redirect WhatsApp):**
  * Validasi *client-side* secara *real-time* maupun saat *submit* dengan pesan error jelas dalam Bahasa Indonesia.
  * Mengonversi input menjadi pesan WhatsApp terformat menggunakan `encodeURIComponent()` dan membuka tautan `https://wa.me/{WA_NUMBER}?text=...` pada tab baru (`rel="noopener noreferrer"`).
  * Menampilkan ringkasan/status konfirmasi setelah tautan siap dibuka serta *disclaimer* singkat bahwa pengiriman pesan belum membentuk hubungan hukum advokat–klien.
* **F6 — Tombol Floating WhatsApp:**
  * Tombol akses cepat di pojok kanan bawah pada semua halaman dengan pesan sapaan default dan `aria-label` yang jelas.
* **F7 — Informasi Kontak & Peta Lokasi:**
  * Detail alamat, telepon, email, jam operasional, dan embed peta lokasi Google Maps yang dimuat secara *lazy-load*.
* **F8 — Konfigurasi Data Terpusat (`config.js`):**
  * Data kontak yang mudah berubah (nama firma dummy, nomor WhatsApp format `628...`, teks pesan default) disimpan terpusat di `assets/js/config.js` agar praktis diperbarui tanpa menyisir banyak script.

### 3.2 Standar Non-Fungsional & Strategi Aset Hybrid

| Jenis Aset | Contoh Penggunaan | Best Practice Implementasi |
| :--- | :--- | :--- |
| **Aset Internal (Lokal)** | File HTML/CSS/JS modular, logo (`logo.svg`), favicon (`favicon.svg`), foto lokal terkompresi (`.webp`/`.jpg`) di `assets/images/`. | Sertakan atribut `width`, `height` (atau `aspect-ratio` CSS) untuk mencegah *Cumulative Layout Shift* (CLS), gunakan `loading="lazy"` untuk gambar di bawah *fold*, dan kompres ukuran file (target hero ≤ 250 KB, kartu ≤ 120 KB). |
| **Aset Eksternal (CDN/Embed)** | Google Fonts (kombinasi serif klasik + sans-serif modern sesuai `DESIGN.md`), library ikon ringan via CDN (mis. Lucide/Phosphor ikon versi terkunci), Google Maps `<iframe>` embed di `kontak.html`. | Gunakan `<link rel="preconnect">` dan `display=swap` untuk Google Fonts dengan *fallback* font sistem. Sertakan atribut `integrity` (SRI) & `crossorigin="anonymous"` pada skrip/CSS CDN berversi tetap (atau ganti dengan SVG inline jika ingin tanpa request eksternal). Terapkan `loading="lazy"` dan `referrerpolicy="no-referrer-when-downgrade"` pada embed peta. |

* **Aksesibilitas Dasar (WCAG AA):** Struktur heading berurutan (`<h1>` satu kali per halaman), `<label>` terhubung ke setiap input form, indikator *focus-visible* jelas, teks alternatif (`alt`) deskriptif pada gambar informatif, dan kontras teks memadai (token detail diatur di `DESIGN.md`).
* **SEO Dasar Statis:** `<title>` dan `<meta name="description">` unik di tiap halaman, tag Open Graph dasar (`og:title`, `og:description`, `og:image`), struktur semantik (`<header>`, `<nav>`, `<main>`, `<section>`, `<footer>`), serta URL/nama file huruf kecil dan rapi.
* **Resiliensi Tanpa Jaringan Eksternal Penuh:** Apabila CDN font/ikon atau Google Maps gagal dimuat, tata letak, navigasi, dan formulir WhatsApp tetap berfungsi penuh memakai *fallback* font sistem dan teks/link peta cadangan.

---

## 4. List Screen dan Feature

### 4.0 Komponen Global (Muncul di Semua Halaman)
* **Header / Navbar:** Logo/nama firma (kembali ke `index.html`), menu navigasi utama (`Beranda`, `Tentang Kami`, `Layanan`, `Tim Advokat`, `Kontak`), 1 tombol CTA ringkas (`Konsultasi`), dan tombol menu mobile.
* **Breadcrumb:** Tampil di sub-halaman (`tentang.html`, `layanan.html`, `tim.html`, `kontak.html`) untuk orientasi lokasi.
* **Banner CTA Pra-Footer:** Ajakan singkat untuk menjadwalkan konsultasi awal, mengarah ke `kontak.html` atau WhatsApp.
* **Footer:** Ringkasan singkat firma (*Lorem Ipsum*), tautan cepat antar halaman, kontak & jam operasional, *copyright*, serta *disclaimer* hukum ringkas.
* **Floating WhatsApp Button:** Tombol tetap di pojok kanan bawah menuju tautan `wa.me` dari `config.js`.

### 4.1 Daftar Halaman (Screens)

| No | Halaman / File | Tujuan Halaman | Daftar Section & Fitur |
| :--- | :--- | :--- | :--- |
| **1** | **Beranda** (`index.html`) | Kesan pertama, ringkasan nilai jual, dan pengarah navigasi utama. | 1. **Hero Section:** Headline utama, subheadline (*Lorem Ipsum*), CTA primer (`Konsultasi via WhatsApp` / ke `kontak.html`), CTA sekunder (`Lihat Layanan`), visual utama.<br>2. **Ringkasan Profil:** Paragraf pengantar singkat + tautan ke `tentang.html`.<br>3. **Highlight Layanan (4–6 kartu):** Ringkasan bidang hukum umum + tautan ke `layanan.html`.<br>4. **Keunggulan / Nilai Utama:** 3–4 poin pembeda firma (kerahasiaan, transparansi proses, respons cepat, pengalaman).<br>5. **Cuplikan Tim Advokat:** 3 kartu advokat unggulan + tombol ke `tim.html`.<br>6. **Angka Statistik Singkat:** 3–4 metrik placeholder (mis. Tahun Pengalaman, Bidang Praktik, Konsultasi Selesai). |
| **2** | **Tentang Kami** (`tentang.html`) | Membangun kepercayaan melalui latar belakang dan prinsip kerja firma. | 1. **Page Header:** Judul halaman, subjudul singkat, breadcrumb.<br>2. **Sejarah & Profil Firma:** Teks *Lorem Ipsum* 2–3 paragraf dengan gambar kantor.<br>3. **Visi & Misi:** Kartu terpisah untuk visi dan poin-poin misi.<br>4. **Nilai Inti (Core Values):** 4 pilar etika & layanan hukum.<br>5. **Alur Kerja / Proses Konsultasi:** 3–4 langkah berurutan (Kirim Pesan → Telaah Awal → Diskusi/Pertemuan → Pendampingan). |
| **3** | **Layanan Hukum** (`layanan.html`) | Menyajikan rincian bidang praktik hukum agar calon klien tahu kecocokan kasusnya. | 1. **Page Header:** Judul halaman + breadcrumb.<br>2. **Filter Kategori (Vanilla JS):** Tombol filter *Semua*, *Individu*, dan *Bisnis/Korporasi*.<br>3. **Daftar Detail Layanan (6 bidang):** Kartu/blok rapi mencakup judul bidang, cakupan perkara (*bullet list* contoh/*Lorem Ipsum*), serta tombol CTA `Konsultasikan Bidang Ini` (mengarah ke `kontak.html?layanan=<slug>` agar *dropdown* bidang hukum otomatis terpilih).<br>4. **FAQ Singkat (Accordion JS):** 4–5 pertanyaan umum seputar konsultasi awal, estimasi biaya, dan kerahasiaan data. |
| **4** | **Tim Advokat** (`tim.html`) | Menampilkan profil sumber daya manusia dan kredibilitas praktisi hukum. | 1. **Page Header:** Judul halaman + breadcrumb.<br>2. **Grid Profil Advokat:** 4–6 kartu dummy (foto rasio potret/persegi, nama, jabatan mis. *Managing Partner* / *Associate*, spesialisasi, bio *Lorem Ipsum*).<br>3. **Modal Detail Profil (Vanilla JS opsional):** Klik tombol `Lihat Profil` membuka ringkasan pendidikan/pengalaman dummy dengan tombol tutup (`X`, klik overlay, atau `Escape`).<br>4. **Pendekatan Kolaboratif:** Blok ringkas tentang kerja tim lintas bidang. |
| **5** | **Hubungi Kami** (`kontak.html`) | Titik konversi utama menuju konsultasi WhatsApp dan akses lokasi fisik. | 1. **Page Header:** Judul halaman + breadcrumb.<br>2. **Kartu Informasi Kontak:** Alamat kantor dummy, jam operasional, nomor telepon/WhatsApp, email.<br>3. **Formulir Konsultasi Statis (Validasi JS → WA):** Field nama, nomor WhatsApp/telepon, email (opsional), pilihan bidang hukum (mendukung *pre-fill* dari query URL `?layanan=`), pesan singkat, checkbox persetujuan *disclaimer*, tombol kirim ke WhatsApp.<br>4. **Disclaimer Konsultasi:** Catatan singkat bahwa pesan awal tidak menggantikan nasihat hukum resmi maupun perjanjian kuasa.<br>5. **Peta Lokasi:** Embed Google Maps `<iframe>` (*lazy-load*) + tautan teks langsung `Buka di Google Maps`. |
| **6** | **Halaman Error** (`404.html`, *opsional ringan*) | Fallback rapi saat URL tidak ditemukan di static hosting. | Pesan halaman tidak ditemukan, tombol kembali ke `index.html`, dan tautan cepat ke `kontak.html`. |

### 4.2 Spesifikasi Validasi Formulir → WhatsApp (`kontak.html`)

| Field (`name`) | Tipe | Wajib | Aturan Validasi Client-Side |
| :--- | :--- | :---: | :--- |
| `fullName` | `text` | Ya | Minimal 3 karakter setelah `.trim()`. |
| `phone` | `tel` | Ya | Hanya angka (boleh diawali `+`/`08`/`62`), panjang 9–15 digit. |
| `email` | `email` | Tidak | Jika diisi, harus sesuai format email dasar. |
| `practiceArea` | `select` | Ya | Wajib memilih salah satu dari 6 bidang hukum atau *Umum / Lainnya*. |
| `message` | `textarea` | Ya | Minimal 15 karakter setelah `.trim()` (maksimal disarankan 500 karakter). |
| `consent` | `checkbox` | Ya | Wajib dicentang (memahami bahwa ini hanya pertanyaan konsultasi awal). |

**Format Template Pesan WhatsApp (sebelum `encodeURIComponent`):**
```text
Halo {NAMA_FIRMA}, saya ingin melakukan konsultasi awal.

Nama: {fullName}
No. Telepon/WA: {phone}
Email: {email atau "-"}
Bidang Hukum: {practiceArea}

Ringkasan Kebutuhan:
{message}
```

---

## 5. Struktur Direktori Projek

Struktur dibuat modular tanpa bundler sehingga langsung dapat dibuka melalui browser atau Live Server, sekaligus memudahkan pemisahan tanggung jawab file:

```text
company-profile-hukum/
├── PRD.md                        # Dokumen kebutuhan produk (dokumen ini)
├── AGENTS.md                     # Panduan konvensi kode & workflow AI agent
├── DESIGN.md                     # Sistem desain (palet warna, tipografi, spacing, UI)
├── index.html                    # Halaman Beranda
├── tentang.html                  # Halaman Tentang Kami
├── layanan.html                  # Halaman Layanan Hukum & FAQ
├── tim.html                      # Halaman Tim Advokat
├── kontak.html                   # Halaman Kontak & Form Konsultasi WA
├── 404.html                      # Halaman fallback tidak ditemukan (opsional)
└── assets/
    ├── css/
    │   ├── variables.css         # CSS custom properties (mengacu pada DESIGN.md)
    │   ├── base.css              # Reset ringan, tipografi dasar, utility aksesibilitas
    │   ├── layout.css            # Grid, container, header, footer, breadcrumb
    │   ├── components.css        # Button, card, badge, accordion, form, modal, floating WA
    │   └── responsive.css        # Media queries (mobile, tablet, desktop)
    ├── js/
    │   ├── config.js             # Konfigurasi terpusat (nama firma, WA number, pesan default)
    │   ├── main.js               # Menu mobile, active state, accordion FAQ, modal tim, Floating WA
    │   ├── services-filter.js    # Filter kategori pada layanan.html
    │   └── contact-whatsapp.js   # Pre-fill query URL, validasi form, redirect wa.me
    ├── images/
    │   ├── logo.svg              # Logo vektor internal firma (placeholder)
    │   ├── hero-law-office.webp  # Gambar hero beranda
    │   ├── about-office.webp     # Foto kantor/suasana diskusi (tentang.html)
    │   ├── lawyer-01.webp        # Foto dummy advokat 1
    │   ├── lawyer-02.webp        # Foto dummy advokat 2
    │   ├── lawyer-03.webp        # Foto dummy advokat 3
    │   ├── lawyer-04.webp        # Foto dummy advokat 4
    │   └── og-cover.jpg          # Gambar pratinjau Open Graph (1200×630)
    └── icons/
        └── favicon.svg           # Ikon tab browser
```

**Catatan Urutan Pemuatan & Konvensi:**
* **Urutan CSS di `<head>`:** `variables.css` → `base.css` → `layout.css` → `components.css` → `responsive.css`.
* **Urutan JS sebelum `</body>` (gunakan `defer`):** `config.js` → `main.js` → lalu script spesifik halaman (`services-filter.js` hanya di `layanan.html`, `contact-whatsapp.js` hanya di `kontak.html`).
* **Penamaan:** Gunakan `kebab-case` untuk file/folder/class CSS dan `camelCase` untuk variabel/fungsi JavaScript.
* **Kesiapan Deploy:** Root projek langsung kompatibel untuk GitHub Pages, Netlify, Vercel (static), maupun *shared hosting* standar.

---

## 6. Kriteria Penerimaan MVP (*Definition of Done*)

1. Seluruh 5 halaman utama (`index.html`, `tentang.html`, `layanan.html`, `tim.html`, `kontak.html`) saling terhubung tanpa tautan rusak (*broken link*) dan memiliki `<title>` + `<meta description>` unik.
2. Tampilan rapi dan terbaca tanpa *horizontal scroll* pada lebar layar mobile (360px–430px), tablet (768px), dan desktop (1280px–1440px).
3. Filter layanan di `layanan.html`, navigasi mobile, dan accordion FAQ bekerja mulus tanpa error di Console browser.
4. Klik tombol CTA dari halaman layanan (`kontak.html?layanan=...`) otomatis memilih opsi bidang hukum terkait pada formulir kontak.
5. Formulir di `kontak.html` menolak input tidak valid dengan pesan error jelas di dekat field, serta membuka tautan `wa.me` berformat rapi ketika semua input valid.
6. Nomor WhatsApp dan nama firma dummy hanya perlu diubah di satu tempat (`assets/js/config.js`) untuk seluruh logika JS (floating WA & redirect form).
7. Seluruh gambar memiliki `alt` yang sesuai dan dimensi proporsional; jika aset eksternal (font/ikon/peta) diblokir, halaman tetap usable.