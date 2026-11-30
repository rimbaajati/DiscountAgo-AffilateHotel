# DESIGN.md: Website Afiliasi Hotel

> Dokumen desain untuk dikerjakan di **FigCraft** (lewat Antigravity + MCP) dan diimplementasikan di **Nuxt**.
> Sumber kebenaran fungsi ada di `PRD.md`. Dokumen ini hanya mengatur **tampilan dan perilaku**.
> Nilai bertanda **(ubah)** adalah usulan awal, silakan diganti sesuai selera sebelum desain dimulai.

|               |                                            |
| ------------- | ------------------------------------------ |
| **Versi**     | 1.1 (Draft): tema cerah + interaksi scroll |
| **Tanggal**   | 30 November 2026                           |
| **Referensi** | `PRD.md` bagian 5, 6, 7                    |

---

## 1. Arah Visual

**Kata kunci gaya (ubah):** cerah, ceria, hidup, tetap terpercaya.

- **Rasa:** liburan yang menyenangkan. Warna segar (teal laut dalam, amber matahari, biru langit, kuning lemon) di atas latar krem dan putih yang bersih.
- **Prinsip utama:** kode promo dan tombol CTA tetap elemen paling menonjol. Warna cerah dipakai sebagai **aksen dan pita seksi**, bukan di mana-mana, supaya mata punya titik fokus.
- **Foto:** terang, hangat, warna alami (langit biru, pantai, kota). Orang atau suasana nyata, bukan stok yang kaku. Gunakan foto berlisensi aman (milik sendiri, Unsplash, Pexels).
- **Kepadatan:** lega. Satu ide per blok, banyak ruang kosong, mudah dipindai dengan jempol.
- **Interaktif saat scroll:** halaman terasa hidup lewat kemunculan bertahap, progress bar, penanda menu aktif, garis langkah yang terisi, dan parallax dekoratif yang ringan. Detail di **bagian 15**.
- **Batas:** semua interaksi harus ringan (hanya `transform` dan `opacity`), tidak membajak scroll, dan mati bila pengguna memilih `prefers-reduced-motion`. Hindari video latar penuh, WebGL, scroll-jacking, dan animasi yang berjalan terus-menerus.

**Referensi inspirasi (isi sendiri, 5-8 tautan + catatan "apa yang diambil"):**

| #   | Situs / tautan | Yang diambil |
| --- | -------------- | ------------ |
| 1   |                |              |
| 2   |                |              |
| 3   |                |              |

---

## 2. Token Desain

### 2.1 Warna cerah (ubah)

**Aturan emas:** warna gelap (`color-accent`, `color-navy`) selalu dipasangkan dengan **teks putih**; warna cerah (`color-highlight`, lemon, mint, sky) memakai **teks gelap**. `color-secondary` (amber) hanya untuk ikon/label, bukan latar teks isi.

| Token                  | Nilai     | Dipakai untuk                                           | Kontras (perkiraan)                                          |
| ---------------------- | --------- | ------------------------------------------------------- | ------------------------------------------------------------ |
| `color-accent`         | `#0F766E` | Tombol CTA utama (teks putih), penanda aktif            | Putih di atasnya ≈ 5,5:1                                     |
| `color-accent-hover`   | `#0E7E75` | Hover CTA (sedikit lebih terang)                        | Putih di atasnya ≈ 4,9:1                                     |
| `color-accent-pressed` | `#0B5F57` | Pressed CTA                                             | Putih di atasnya ≈ 7,5:1                                     |
| `color-accent-text`    | `#0F766E` | Tautan dan teks aksen di atas latar terang              | Putih ≈ 5,5:1 · peach ≈ 4,9:1 · mint ≈ 5,1:1                 |
| `color-secondary`      | `#D97706` | Aksen amber: ikon, label, pin lokasi (bukan latar teks) | Di atas putih ≈ 3,2:1 — pakai untuk grafis, bukan teks kecil |
| `color-tertiary`       | `#38BDF8` | Aksen biru langit: ilustrasi, hiasan                    | Teks gelap ≈ 7:1                                             |
| `color-highlight`      | `#FFC93C` | Badge "Promo", sorotan                                  | Teks gelap ≈ 9:1                                             |
| `color-navy`           | `#0B1F3A` | Latar footer dan CTA penutup (teks putih)               | Putih di atasnya ≈ 16:1                                      |
| `color-text`           | `#1F2937` | Teks utama                                              | Di atas putih ≈ 14:1                                         |
| `color-text-muted`     | `#4B5563` | Teks pendukung                                          | Di atas putih ≈ 7:1                                          |
| `color-bg`             | `#FFFFFF` | Latar halaman                                           |                                                              |
| `color-surface`        | `#FFF7ED` | Krem hangat: latar kartu, awal gradien hero             |                                                              |
| `color-tint-peach`     | `#FFF1E0` | Pita seksi persik                                       |                                                              |
| `color-tint-mint`      | `#E6FAF7` | Pita seksi mint                                         |                                                              |
| `color-tint-sky`       | `#E8F6FF` | Pita seksi langit                                       |                                                              |
| `color-tint-lemon`     | `#FFF9DB` | Pita seksi lemon                                        |                                                              |
| `color-border`         | `#E2E8F0` | Garis pemisah, outline kartu                            |                                                              |
| `color-success`        | `#15803D` | "Tersimpan/Tersalin"                                    |                                                              |
| `color-warning-bg`     | `#FEF3C7` | Latar catatan syarat/disclosure                         |                                                              |
| `color-focus`          | `#1D4ED8` | Cincin fokus keyboard                                   |                                                              |

**Gradien:**

| Token             | Nilai                                   | Dipakai untuk                      |
| ----------------- | --------------------------------------- | ---------------------------------- |
| `gradient-hero`   | 160°: `#FFF7ED` → `#E6FAF7` → `#E8F6FF` | Latar hero                         |
| `gradient-accent` | `#0F766E` → `#2DD4BF`                   | Progress bar scroll, pita hiasan   |
| `gradient-sea`    | `#0F766E` → `#38BDF8`                   | Garis progres "Cara Pesan", hiasan |

**Pola pita warna per seksi:**

| Seksi       | Latar                                                   |
| ----------- | ------------------------------------------------------- |
| Hero        | `gradient-hero`                                         |
| Countdown   | `color-tint-lemon`                                      |
| Destinasi   | `color-bg`                                              |
| Cara Pesan  | `color-tint-sky`                                        |
| Tips Hemat  | `color-tint-mint`                                       |
| FAQ         | `color-bg`                                              |
| CTA Penutup | `color-navy` dengan aksen `color-accent` dan teks putih |
| Footer      | `color-navy`                                            |

> Angka kontras di atas adalah perkiraan. **Verifikasi dengan alat pemeriksa kontras** setelah warna final dipilih. Target ≥ 4,5:1 untuk teks biasa dan ≥ 3:1 untuk teks besar dan ikon. Jangan menumpuk lebih dari dua warna cerah dalam satu blok.

### 2.2 Mode gelap (opsional, fase lanjutan)

| Token              | Nilai                                       |
| ------------------ | ------------------------------------------- |
| `color-bg`         | `#0F172A`                                   |
| `color-surface`    | `#1E293B`                                   |
| `color-text`       | `#F1F5F9`                                   |
| `color-text-muted` | `#CBD5E1`                                   |
| `color-border`     | `#334155`                                   |
| `color-accent`     | `#FB923C` (teks di atasnya gelap `#1F2937`) |

### 2.3 Tipografi (ubah)

- **Font:** _Plus Jakarta Sans_ (Google Fonts), bobot 400, 500, 700. Fallback: `system-ui, -apple-system, "Segoe UI", sans-serif`.
- Maksimal **satu keluarga font**. Muat hanya bobot yang dipakai, `font-display: swap`.

| Gaya                   | Mobile | Desktop | Bobot                      | Line height |
| ---------------------- | ------ | ------- | -------------------------- | ----------- |
| `display` (judul hero) | 32 px  | 52 px   | 700                        | 1,15        |
| `h2` (judul seksi)     | 24 px  | 36 px   | 700                        | 1,25        |
| `h3` (judul kartu)     | 18 px  | 22 px   | 700                        | 1,3         |
| `body`                 | 16 px  | 17 px   | 400                        | 1,6         |
| `body-small`           | 14 px  | 14 px   | 400                        | 1,5         |
| `caption`              | 12 px  | 13 px   | 500                        | 1,4         |
| `button`               | 16 px  | 16 px   | 700                        | 1           |
| `code-promo`           | 28 px  | 36 px   | 700, letter-spacing 0,08em | 1           |

Teks isi tidak lebih kecil dari 14 px. Panjang baris maksimal sekitar 70 karakter.

### 2.4 Spasi

Skala kelipatan 4 px: `4, 8, 12, 16, 24, 32, 48, 64, 96`.

| Penggunaan                   | Mobile | Desktop                          |
| ---------------------------- | ------ | -------------------------------- |
| Padding horizontal halaman   | 16     | 24 (konten maks 1120 px, tengah) |
| Jarak antar seksi (vertikal) | 48     | 96                               |
| Padding dalam kartu          | 16     | 20                               |
| Jarak antar kartu            | 16     | 24                               |

### 2.5 Bentuk dan bayangan

| Token            | Nilai                                                         |
| ---------------- | ------------------------------------------------------------- |
| `radius-sm`      | 8 px (chip kecil, input)                                      |
| `radius-md`      | 12 px (tombol, kartu kecil)                                   |
| `radius-lg`      | 16 px (kartu destinasi, kotak promo)                          |
| `radius-pill`    | 999 px (filter chip)                                          |
| `shadow-card`    | `0 1px 2px rgba(15,23,42,.06), 0 4px 12px rgba(15,23,42,.06)` |
| `shadow-raised`  | `0 8px 24px rgba(15,23,42,.12)` (sticky CTA, hover kartu)     |
| `border-default` | 1 px `color-border`                                           |

### 2.6 Gerak (motion)

Aturan dasar gerak ada di **bagian 15 (Interaksi Scroll)**. Ringkasnya:

- Durasi mikro 150 ms, panel 250 ms, kemunculan seksi ±500 ms. Easing `cubic-bezier(.22, 1, .36, 1)`.
- Hanya animasikan `transform` dan `opacity`.
- Hormati `prefers-reduced-motion`.

---

## 3. Grid dan Breakpoint

| Perangkat | Lebar frame                                 | Kolom | Margin                | Gutter |
| --------- | ------------------------------------------- | ----- | --------------------- | ------ |
| Mobile    | 360 × 800 (cek juga 390 × 844, 320 minimum) | 4     | 16                    | 16     |
| Tablet    | 768 × 1024                                  | 8     | 24                    | 24     |
| Desktop   | 1280 × 800                                  | 12    | 24 (konten maks 1120) | 24     |

Aturan responsif:

- Tidak boleh ada scroll horizontal pada 320 px.
- Grid destinasi: 1 kolom (< 640), 2 kolom (640-1023), 3 kolom (≥ 1024).
- Target sentuh minimal **44 × 44 px**.

---

## 4. Komponen

Nama layer di FigCraft **harus sama** dengan nama komponen Vue agar handoff mulus.

### 4.1 `Button` (→ `AffiliateLink`)

| Variant     | Tampilan                                                                                       |
| ----------- | ---------------------------------------------------------------------------------------------- |
| `primary`   | Latar `color-accent`, **teks putih bobot 700**, radius-md, tinggi 48 px, lebar penuh di mobile |
| `secondary` | Latar putih, border `color-accent`, teks `color-accent-text`                                   |
| `ghost`     | Tanpa latar, teks `color-accent-text`, garis bawah saat hover                                  |

State: `default`, `hover`, `pressed`, `focus` (cincin 3 px `color-focus`), `disabled`.
Tombol afiliasi selalu berupa tautan keluar dan memiliki ikon panah keluar kecil.

### 4.2 `PromoBox` (→ `PromoBox.vue`)

Struktur: label "Kode Promo" → **kode besar** → ringkasan 1 baris → tombol Salin + tombol Cari Hotel → catatan syarat.

| State         | Perubahan                                                                              |
| ------------- | -------------------------------------------------------------------------------------- |
| `default`     | Tombol "Salin Kode" (secondary)                                                        |
| `tersalin`    | Tombol berubah "Tersalin ✓" warna `color-success`, kembali ke default setelah ±2 detik |
| `kedaluwarsa` | Kode dicoret, tombol disabled, teks "Promo berakhir"                                   |

- Latar `color-surface`, border putus-putus aksen, radius-lg.
- Kode memakai gaya `code-promo`, bisa dipilih (select) dengan satu ketukan.
- Catatan syarat di bawahnya memakai `caption` pada latar `color-warning-bg`.

### 4.3 `CountdownTimer` (→ `CountdownTimer.vue`)

- 4 kotak: Hari, Jam, Menit, Detik. Angka `h2` bobot 700, label `caption`.
- Latar `color-surface`, radius-md.
- State: `berjalan`, `selesai` (diganti pesan atau disembunyikan).

### 4.4 `FilterChip` (→ `DestinationFilter.vue`)

| State     | Tampilan                                                    |
| --------- | ----------------------------------------------------------- |
| `default` | Latar putih, border `color-border`, teks `color-text`       |
| `aktif`   | Latar `color-accent`, **teks putih**, `aria-pressed="true"` |
| `hover`   | Border `color-accent`                                       |

Tinggi 40 px (area sentuh 44 px). Di mobile, deret chip bisa digeser horizontal (scroll di dalam wadahnya, bukan seluruh halaman).

### 4.5 `DestinationCard` (→ `DestinationCard.vue`)

Struktur dari atas: foto 4:3 → nama kota (`h3`) → tagline → daftar 3-5 spot → label "cocok untuk" (chip kecil latar `color-tint-mint`, teks gelap; ikon pin `color-secondary`) → tombol "Lihat Hotel di [Kota]".

| State             | Perubahan                  |
| ----------------- | -------------------------- |
| `default`         | `shadow-card`              |
| `hover` (desktop) | `shadow-raised`, naik 2 px |

Radius-lg, foto ber-radius atas. Beri teks alternatif bermakna pada foto.

### 4.6 `StepItem` (→ `HowToBook.vue`)

Lingkaran angka (`color-accent`, angka `color-text`) + judul + deskripsi. Vertikal di mobile, horizontal 4 kolom di desktop.

### 4.7 `TipCard` (→ `TipsSection.vue`)

Ikon 24 px (`color-secondary`) + judul + deskripsi. Latar putih, border tipis, radius-md.

### 4.8 `FaqItem` (→ `FaqAccordion.vue`)

| State      | Tampilan                                        |
| ---------- | ----------------------------------------------- |
| `tertutup` | Pertanyaan + ikon `+`                           |
| `terbuka`  | Jawaban tampil, ikon `−`, latar `color-surface` |

Satu item terbuka pada satu waktu. Seluruh baris pertanyaan adalah area sentuh (minimal 48 px).

### 4.9 `NavBar` (→ `SiteHeader.vue`)

| Variant   | Isi                                                                                              |
| --------- | ------------------------------------------------------------------------------------------------ |
| `mobile`  | Logo di kiri, tombol hamburger di kanan; panel menu turun menutup layar                          |
| `desktop` | Logo di kiri, tautan Destinasi, Cara Pesan, Tips, FAQ di tengah/kanan, tombol "Cari Hotel" kecil |

Tinggi 56 px (mobile), 64 px (desktop). Sticky di atas dengan `shadow-card` setelah di-scroll.

### 4.10 `StickyCta` (→ `StickyCta.vue`)

Hanya di mobile. Menempel di bawah layar setelah melewati hero. Isi: kode promo (kiri) + tombol "Cari Hotel" (kanan). Tinggi 64 px, `shadow-raised`, menghormati safe area iPhone (`env(safe-area-inset-bottom)`).

### 4.11 `AffiliateDisclosure` (→ `AffiliateDisclosure.vue`)

Satu kalimat di dekat hero dan satu di footer. Teks minimal 14 px dengan kontras lulus AA, latar `color-warning-bg` atau sejenisnya. Tidak boleh disembunyikan atau terlalu kecil.

---

## 5. Tata Letak per Seksi

Urutan mengikuti `PRD.md` bagian 7.2. Semua tinggi hanyalah panduan.

| #   | Seksi               | Mobile                                                   | Desktop                                                    |
| --- | ------------------- | -------------------------------------------------------- | ---------------------------------------------------------- |
| 1   | **Header**          | Logo + hamburger                                         | Logo + menu + CTA kecil                                    |
| 2   | **Hero + PromoBox** | Judul, subjudul, PromoBox, disclosure, ditumpuk vertikal | Dua kolom: teks kiri, PromoBox kanan (atau di bawah judul) |
| 3   | **Countdown**       | 4 kotak sejajar, ukuran kecil                            | 4 kotak lebih besar, rata tengah                           |
| 4   | **Destinasi**       | Judul, deretan chip (scroll horizontal), kartu 1 kolom   | Judul, chip rata tengah, grid 3 kolom                      |
| 5   | **Cara Pesan**      | 4 langkah vertikal                                       | 4 langkah horizontal                                       |
| 6   | **Tips Hemat**      | 4 kartu 1 kolom                                          | 4 kartu dalam satu baris atau 2×2                          |
| 7   | **FAQ**             | Accordion lebar penuh                                    | Accordion lebar tengah (maks 720 px)                       |
| 8   | **CTA Penutup**     | Blok berlatar aksen, kode + tombol                       | Sama, lebih lebar                                          |
| 9   | **Footer**          | Disclaimer, tautan, kontak, ditumpuk                     | Tiga kolom                                                 |

Latar seksi memakai **pita warna** sesuai bagian 2.1. Batas antar seksi berupa pembatas gelombang SVG tipis (statis, bukan animasi) atau garis lengkung, bukan garis tebal.

---

## 6. Gambar dan Ikon

- **Foto kartu:** rasio 4:3, minimal 800 px lebar sumber. **Hero:** rasio 16:9 (desktop) atau 4:5 (mobile), minimal 1600 px.
- Format ekspor: WebP/AVIF. Sertakan dimensi eksplisit agar tidak menggeser layout.
- Gaya ikon: garis (outline) 1,5-2 px, 24 px, satu set konsisten (mis. Lucide).
- Gambar bagikan (`og:image`): 1200 × 630, memuat nama situs dan satu pesan inti.
- Simpan bukti lisensi setiap foto di `public/img/LICENSES.md`.

---

## 7. Gaya Bahasa dan Salinan (copy)

- Bahasa Indonesia, sapaan "Anda" atau netral, kalimat pendek.
- Tombol berisi kata kerja: "Salin Kode", "Cari Hotel", "Lihat Hotel di Yogyakarta".
- Klaim promo memakai "hingga" dan "syarat berlaku". **Jangan** menulis diskon pasti.
- Disclosure contoh (ubah): _"Halaman ini berisi tautan afiliasi. Kami dapat menerima komisi tanpa biaya tambahan bagi Anda."_

---

## 8. Aksesibilitas (target WCAG 2.1 AA)

- Kontras sesuai tabel warna; jangan memakai warna saja untuk menyampaikan makna.
- Semua kontrol bisa dioperasikan dengan keyboard; cincin fokus terlihat jelas.
- Umpan balik "Tersalin" dibacakan pembaca layar (`aria-live="polite"`).
- Hormati `prefers-reduced-motion`.
- Satu `h1` per halaman, urutan heading logis.

---

## 9. Alur Prototipe (yang harus bisa diklik di FigCraft)

1. **Navigasi:** buka hamburger → pilih menu → halaman bergulir ke seksi.
2. **Salin kode:** ketuk "Salin Kode" → PromoBox berpindah ke state `tersalin`.
3. **Filter:** ketuk tab wilayah atau ketik di kotak pencarian → daftar kartu berubah.
4. **FAQ:** buka satu item → item lain menutup.
5. **Sticky CTA:** gulir melewati hero → bar bawah muncul.
6. **Keluar ke mitra:** ketuk "Lihat Hotel" → layar penanda "Menuju situs mitra".

---

## 10. Struktur File di FigCraft

Halaman (page) yang dibuat berurutan:

1. `Inspiration`: tangkapan layar referensi + catatan.
2. `Foundations`: warna, tipografi, spasi, radius, bayangan (sesuai bagian 2).
3. `Components`: semua komponen bagian 4 beserta variant/state.
4. `Wireframe`: abu-abu, urutan seksi (Mobile, Tablet, Desktop).
5. `Mobile`, `Desktop`: high-fidelity.
6. `Prototype`: alur bagian 9.
7. `Scroll States`: kondisi awal dan akhir interaksi scroll per seksi, lengkap dengan anotasi (bagian 15).

Penamaan: komponen `PascalCase` (`PromoBox`), variant `state=tersalin`, token `color/accent`, `radius/card`, `space/16`.

---

## 11. Instruksi untuk Agen (Antigravity + FigCraft MCP)

**Koneksi:** FigCraft berjalan dengan `--control 7979`; server MCP `figcraft` memakai `figcraft-cli mcp --attach 7979`. Pastikan hanya **satu** jendela FigCraft yang aktif.

**Aturan kerja:**

1. Baca `PRD.md` dan `DESIGN.md` ini sebelum mulai.
2. Cek dulu daftar perintah yang tersedia (`engine.commands`), jangan menebak parameter.
3. Kerjakan **per langkah** sesuai urutan di bagian 12, lalu berhenti dan minta saya memeriksa hasilnya sebelum lanjut.
4. Gunakan nilai token dari dokumen ini; jangan menambah warna, font, atau radius baru tanpa izin.
5. Pakai **auto layout** untuk semua kartu dan susunan; atur constraints agar responsif.
6. Beri nama layer sesuai bagian 10.
7. Jika sebuah perintah gagal atau hasilnya tidak sesuai, laporkan apa adanya, jangan mengulang diam-diam berkali-kali.
8. Jangan menghapus atau menimpa elemen yang bukan dibuat dalam langkah saat ini.
9. Sebelum perubahan besar, ingatkan saya untuk menyimpan cadangan file (FigCraft masih alpha).
10. Teks di atas warna cerah selalu gelap (`color-text`). Teks putih hanya di atas `color-navy`.
11. Animasi scroll **tidak** disimulasikan lewat puluhan frame. Buat frame "Scroll States" (kondisi awal dan akhir) per seksi, tulis parameter animasinya sebagai anotasi (lihat bagian 15), dan buktikan geraknya di Nuxt.

---

## 12. Urutan Pengerjaan dan Prompt

Kirim satu per satu. Periksa hasil di FigCraft setiap selesai.

**Langkah 1: Foundations**

> Baca DESIGN.md bagian 2. Di FigCraft, buat halaman `Foundations` berisi style warna, tipografi, spasi, radius, dan bayangan sesuai token. Beri nama sesuai bagian 10.

**Langkah 2: Frame dan grid**

> Di halaman `Wireframe`, buat tiga frame berdampingan: Mobile 360×800, Tablet 768×1024, Desktop 1280×800, dengan grid sesuai bagian 3.

**Langkah 3: Wireframe mobile**

> Di frame Mobile, susun 9 seksi dari bagian 5 sebagai wireframe abu-abu (tanpa warna dan foto) memakai auto layout vertikal.

**Langkah 4: Komponen**

> Di halaman `Components`, buat komponen bagian 4 satu per satu, dimulai dari Button, PromoBox, FilterChip, lalu lanjut ke yang lain. Sertakan semua variant/state.

**Langkah 5: Wireframe tablet dan desktop**

> Terapkan susunan bagian 5 ke frame Tablet dan Desktop, gunakan komponen yang sudah dibuat.

**Langkah 6: High-fidelity**

> Terapkan token warna dan tipografi. Pakai kotak penanda foto (placeholder) berlabel rasio; foto asli menyusul.

**Langkah 7: Prototipe**

> Hubungkan layar sesuai alur bagian 9.

**Langkah 8: Ekspor dan catatan handoff**

> Ekspor ikon sebagai SVG, tuliskan ringkasan token dan nama komponen yang dipakai ke file `docs/handoff.md`.

**Langkah 9: Spesifikasi interaksi scroll**

> Baca DESIGN.md bagian 15. Di halaman `Scroll States`, untuk tiap seksi buat dua frame (awal dan akhir interaksi) dan tambahkan anotasi berisi pemicu, efek, durasi, dan perilaku mobile/desktop sesuai tabel 15.2. Jangan membuat animasi tambahan di luar tabel.

---

## 13. Handoff ke Nuxt

Token dipetakan ke variabel CSS agar bisa dipakai di Tailwind maupun Nuxt UI:

```css
:root {
  --color-accent: #0f766e;
  --color-accent-hover: #0e7e75;
  --color-accent-pressed: #0b5f57;
  --color-accent-text: #0f766e;
  --color-secondary: #d97706;
  --color-tertiary: #38bdf8;
  --color-highlight: #ffc93c;
  --color-navy: #0b1f3a;
  --color-text: #1f2937;
  --color-text-muted: #4b5563;
  --color-bg: #ffffff;
  --color-surface: #fff7ed;
  --color-tint-peach: #fff1e0;
  --color-tint-mint: #e6faf7;
  --color-tint-sky: #e8f6ff;
  --color-tint-lemon: #fff9db;
  --color-border: #e2e8f0;
  --color-success: #15803d;
  --color-focus: #1d4ed8;
  --radius-md: 12px;
  --radius-lg: 16px;
  --ease-out: cubic-bezier(0.22, 1, 0.36, 1);
  --gradient-hero: linear-gradient(160deg, #fff7ed, #e6faf7, #e8f6ff);
  --gradient-accent: linear-gradient(90deg, #0f766e, #2dd4bf);
  --gradient-sea: linear-gradient(90deg, #0f766e, #38bdf8);
}
```

| FigCraft          | Nuxt                               |
| ----------------- | ---------------------------------- |
| `Button`          | `components/AffiliateLink.vue`     |
| `PromoBox`        | `components/PromoBox.vue`          |
| `CountdownTimer`  | `components/CountdownTimer.vue`    |
| `FilterChip`      | `components/DestinationFilter.vue` |
| `DestinationCard` | `components/DestinationCard.vue`   |
| `StepItem`        | `components/HowToBook.vue`         |
| `TipCard`         | `components/TipsSection.vue`       |
| `FaqItem`         | `components/FaqAccordion.vue`      |
| `NavBar`          | `components/layout/SiteHeader.vue` |
| `StickyCta`       | `components/layout/StickyCta.vue`  |

Kode yang dihasilkan alat desain (mis. Dev Mode) dianggap **referensi**, bukan kode final. Tinjau dan tulis ulang sebagai komponen Vue.

---

## 14. Daftar Periksa Desain Selesai

- [ ] Semua token di bagian 2 diterapkan sebagai style; tidak ada nilai warna/ukuran acak.
- [ ] Semua komponen bagian 4 lengkap dengan state-nya.
- [ ] Mobile, Tablet, Desktop sudah dibuat dan tidak ada elemen terpotong.
- [ ] Kontras teks dan target sentuh lolos pemeriksaan.
- [ ] PromoBox dan CTA adalah elemen paling menonjol di tiap layar.
- [ ] Disclosure afiliasi terlihat jelas dan terbaca.
- [ ] Prototipe bagian 9 berjalan dari awal sampai akhir.
- [ ] Prototipe diuji di HP sungguhan oleh 3-5 orang.
- [ ] Nama layer dan komponen sesuai bagian 10 dan 13.
- [ ] Semua teks di atas `color-accent`/`color-navy` memakai teks putih (≥ 4,5:1); teks di atas warna cerah memakai teks gelap; kontras diverifikasi dengan alat.
- [ ] Frame "Scroll States" dan anotasi interaksi lengkap untuk setiap seksi (bagian 15).
- [ ] Dengan JavaScript mati dan dengan `prefers-reduced-motion`, semua konten tetap terlihat.
- [ ] Interaksi scroll hanya memakai `transform` dan `opacity`; tidak ada pergeseran layout.
- [ ] Scroll terasa mulus di HP Android kelas menengah dan Lighthouse Mobile tetap ≥ 90.
- [ ] Salinan cadangan file `.figcraft` tersimpan.

---

## 15. Interaksi Saat Scroll

Tujuan: halaman terasa hidup dan memandu pengunjung ke CTA, **tanpa** mengorbankan kecepatan di HP.

### 15.1 Prinsip

1. **Memandu, bukan menghibur.** Setiap gerak harus membantu: menunjukkan posisi, urutan, atau menarik mata ke CTA.
2. **Ringan.** Hanya `transform` dan `opacity`. Jangan menganimasikan `width`, `height`, `top`, atau `margin`.
3. **Konten selalu ada.** Tanpa JavaScript atau dengan `prefers-reduced-motion`, semua teks dan tombol langsung terlihat.
4. **Tidak membajak scroll.** Tidak ada scroll-jacking, scroll snap paksa, atau efek yang menunda pengguna mencapai konten.
5. **Sekali jalan.** Animasi kemunculan berjalan sekali, bukan setiap kali elemen keluar-masuk layar.
6. **Jangan sentuh elemen LCP.** Judul dan foto hero tampil tanpa animasi kemunculan.

### 15.2 Spesifikasi per elemen

| Elemen                        | Pemicu                | Efek                                                                                            | Durasi             | Mobile / Desktop                          |
| ----------------------------- | --------------------- | ----------------------------------------------------------------------------------------------- | ------------------ | ----------------------------------------- |
| **Header**                    | Scroll > 24 px        | Transparan menjadi putih + `shadow-card`; tinggi 64 → 56 px                                     | 200 ms             | Keduanya                                  |
| **Progress bar scroll**       | Posisi scroll         | Garis 3 px `gradient-accent` di bawah header, memanjang dari 0 sampai 100%                      | Mengikuti scroll   | Keduanya                                  |
| **Menu aktif (scrollspy)**    | Seksi masuk layar     | Tautan seksi yang sedang terlihat diberi garis bawah `color-accent`                             | 150 ms             | Desktop (menu); mobile di panel menu      |
| **Hero: hiasan**              | Scroll                | Bentuk dekoratif (blob, awan, ikon) bergeser lambat 20-40 px (parallax)                         | Mengikuti scroll   | **Desktop saja**; mobile statis           |
| **Hero: PromoBox**            | Muat halaman          | Tidak ada animasi masuk (agar LCP cepat); setelah 1,5 detik, tombol Salin berkedip halus sekali | 600 ms             | Keduanya                                  |
| **Countdown**                 | Masuk layar           | Kotak muncul naik 24 px + memudar masuk, berurutan                                              | 500 ms, jeda 70 ms | Keduanya; angka berganti tanpa animasi    |
| **Kartu destinasi**           | Masuk layar           | Naik 24 px + memudar masuk, berurutan per kartu                                                 | 500 ms, jeda 70 ms | Keduanya                                  |
| **Kartu destinasi: hover**    | Hover                 | Foto membesar 1,05×, kartu naik 2 px, `shadow-raised`                                           | 250 ms             | Desktop saja                              |
| **Filter wilayah**            | Tab diganti           | Kartu yang tersisa memudar masuk; yang hilang memudar keluar                                    | 200 ms             | Keduanya                                  |
| **Cara Pesan: garis langkah** | Scroll melewati seksi | Garis `gradient-sea` antar langkah "terisi" seiring scroll; angka langkah menyala satu per satu | Mengikuti scroll   | Vertikal di mobile, horizontal di desktop |
| **Tips Hemat**                | Masuk layar           | Kartu naik + memudar masuk berurutan; ikon membesar sedikit sekali (1 → 1,15 → 1)               | 500 ms             | Keduanya                                  |
| **FAQ**                       | Klik                  | Tinggi jawaban membuka/menutup halus; ikon `+` berputar menjadi `−`                             | 250 ms             | Keduanya                                  |
| **CTA Penutup**               | Masuk layar           | Blok navy memudar masuk; kode promo dan tombol muncul berurutan                                 | 500 ms             | Keduanya                                  |
| **Sticky CTA**                | Hero keluar layar     | Meluncur naik dari bawah; menyingkir ketika footer terlihat                                     | 250 ms             | Mobile saja                               |
| **Tombol kembali ke atas**    | Scroll > 1 layar      | Muncul memudar masuk di pojok kanan bawah (di atas Sticky CTA)                                  | 200 ms             | Keduanya                                  |
| **Pembatas seksi**            |                       | Gelombang SVG statis, tanpa animasi                                                             |                    | Keduanya                                  |

**Parameter bawaan:** jarak 24 px, durasi 500 ms, jeda antar-item 70 ms (maksimal 6 item berurutan), ambang masuk layar 15%, easing `cubic-bezier(.22, 1, .36, 1)`.

### 15.3 Aturan teknis dan performa

- Gunakan `IntersectionObserver` untuk kemunculan dan penanda menu aktif. Jangan memakai `scroll` event dengan perhitungan berat.
- Untuk progress bar dan garis langkah, pakai **CSS scroll-driven animations** (`animation-timeline`) sebagai peningkatan bertahap, dengan cadangan `IntersectionObserver` atau tanpa efek bila tidak didukung browser.
- Tambahkan `will-change: transform` hanya pada elemen yang sedang dianimasikan, lalu lepas setelah selesai.
- Anggaran: tambahan JavaScript untuk interaksi sebaiknya di bawah ±5 KB. Hindari pustaka animasi besar kecuali benar-benar perlu.
- Parallax hanya pada hiasan dekoratif, bukan teks atau foto utama, dan hanya di layar ≥ 1024 px.
- Matikan seluruh gerak saat `prefers-reduced-motion: reduce`.
- Uji pada HP Android kelas menengah (bukan hanya laptop) dan periksa panel Performance untuk memastikan tidak ada jank.

### 15.4 Implementasi di Nuxt (kerangka)

Tambahkan class `js` ke `<html>` lewat skrip inline kecil di `<head>` (`useHead`), **sebelum** halaman tampil, agar elemen tidak berkedip. Konten tetap terlihat bila JS gagal.

```css
/* app/assets/css/reveal.css */
.js [data-reveal] {
  opacity: 0;
  transform: translateY(24px);
  transition:
    opacity 0.5s var(--ease-out),
    transform 0.5s var(--ease-out);
  transition-delay: var(--reveal-delay, 0ms);
}
.js [data-reveal].is-visible {
  opacity: 1;
  transform: none;
}

@media (prefers-reduced-motion: reduce) {
  .js [data-reveal] {
    opacity: 1;
    transform: none;
    transition: none;
  }
}

/* Progress bar scroll (peningkatan bertahap) */
@supports (animation-timeline: scroll()) {
  .scroll-progress {
    transform-origin: 0 50%;
    animation: progress-grow linear both;
    animation-timeline: scroll(root block);
  }
  @keyframes progress-grow {
    from {
      transform: scaleX(0);
    }
    to {
      transform: scaleX(1);
    }
  }
}
```

```ts
// app/composables/useReveal.ts
export function useReveal() {
  onMounted(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.classList.add('is-visible')
            io.unobserve(e.target)
          }
        }
      },
      { threshold: 0.15 },
    )
    document.querySelectorAll('[data-reveal]').forEach((el) => io.observe(el))
    onBeforeUnmount(() => io.disconnect())
  })
}
```

Pemakaian: `<DestinationCard data-reveal :style="{ '--reveal-delay': `${i * 70}ms` }" />`. Cuplikan ini kerangka awal, uji dan sesuaikan di proyek.

Opsi tambahan: VueUse (`useIntersectionObserver`, `useScroll`) untuk header dan tombol kembali ke atas. Pustaka seperti GSAP ScrollTrigger hanya dipertimbangkan bila ada kebutuhan yang tidak bisa dipenuhi cara di atas, karena menambah ukuran JavaScript.

### 15.5 Catatan untuk FigCraft

Prototipe FigCraft cocok untuk interaksi klik (menu, salin kode, filter, FAQ), tetapi jangan mengandalkannya untuk mensimulasikan animasi yang terikat posisi scroll. Cukup buat frame **Scroll States** (awal dan akhir) dengan anotasi parameter dari tabel 15.2. Geraknya diuji langsung di Nuxt.

---

_Perbarui versi dan tanggal setiap kali token atau komponen berubah._
