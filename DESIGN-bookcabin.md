# DESIGN-bookcabin.md: Spesifikasi Desain Turunan dari Halaman Referensi

> Dokumen ini menguraikan **pola desain** halaman hotel sebuah situs pemesanan (referensi: `bookcabin.com/hotel`) dan **mengadaptasinya** untuk website afiliasi hotel kita.
> Ini bukan salinan. Yang diambil hanya pola tata letak, ritme, dan gaya. Logo, foto, teks, ikon, dan aset mereka **tidak** dipakai.

|                     |                                                                                                                                                                                 |
| ------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Versi**           | 1.0 (Draft)                                                                                                                                                                     |
| **Tanggal**         | 30 November 2026                                                                                                                                                                |
| **Sumber analisis** | Screenshot halaman penuh (desktop dan hero) + struktur konten halaman yang berhasil dibaca                                                                                      |
| **Keterbatasan**    | CSS asli halaman tidak terbaca. Semua warna, ukuran, dan font di bawah adalah **estimasi dari screenshot**. Verifikasi dengan color picker sebelum dipakai sebagai nilai final. |

---

## 0. Cara Memakai Dokumen Ini

**Urutan prioritas (jika ada bentrok):**

1. `PRD.md`: fungsi, ruang lingkup, kepatuhan afiliasi. **Selalu menang.**
2. `DESIGN.md`: token warna, tipografi, komponen, interaksi scroll proyek kita.
3. `DESIGN-bookcabin.md` (file ini): referensi tata letak dan gaya visual.

**Aturan untuk agen:**

- Gunakan file ini untuk **komposisi dan nuansa**. Jangan menambah fitur yang tidak ada di PRD.
- Token (warna, font, radius) tetap dari `DESIGN.md`. Nilai estimasi referensi hanya untuk perbandingan.
- Jangan mengambil teks, nama seksi persis, foto, logo, atau ikon dari situs referensi.

---

## 1. Karakter Visual Referensi

- **Kombinasi warna:** biru navy tua sebagai warna "kepercayaan" (header, judul, footer) berpasangan dengan oranye terang sebagai warna aksi (tombol, harga, tab aktif). Latar konten putih bersih.
- **Bentuk:** serba membulat. Tombol dan kolom pencarian berbentuk pil, kartu bersudut membulat, ada kartu berbentuk lengkung (arch).
- **Foto:** besar, hangat, dominan. Hero memakai foto pemandangan lebar penuh dengan kabut yang memudar menjadi putih.
- **Ritme halaman:** hero → deretan karosel horizontal bertema → blok petak foto → blok keunggulan → banner unduh aplikasi → footer navy. Setiap seksi dibuka judul kiri berwarna navy.
- **Kepadatan:** informasi padat di kartu hotel, tetapi jarak antar seksi lega.
- **Kesan:** ramah, jelas, "siap pesan". Banyak jalan pintas ke tombol aksi.

---

## 2. Peta Struktur Halaman dan Adaptasi

Tabel ini adalah inti dokumen: apa yang ada di referensi, apa padanannya di proyek kita.

| #   | Seksi referensi                         | Isi                                                           | Nasib di proyek kita                                                                                               | Padanan di PRD   |
| --- | --------------------------------------- | ------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------ | ---------------- |
| 1   | Bar promo tipis di atas                 | Ajakan unduh aplikasi + tautan bantuan, pesanan, bahasa       | **Ganti:** bar tipis berisi kode promo + tombol Salin                                                              | FR-02            |
| 2   | Header                                  | Logo, 7 menu layanan, lencana, Masuk, Daftar                  | **Adaptasi:** logo + 4 menu + 1 tombol. **Tanpa Masuk/Daftar**                                                     | FR-01            |
| 3   | Hero                                    | Foto latar, baris ikon layanan, kartu pencarian pil           | **Adaptasi:** latar Keraton Solo, ikon = pintasan seksi, kartu = PromoBox                                          | FR-02            |
| 4   | "Promo, Tips & Info Perjalanan"         | Karosel banner lebar (3 terlihat)                             | **Adaptasi:** karosel **Tips Hemat** dan banner promo musiman                                                      | FR-06            |
| 5   | Karosel hotel per kota (tab kota)       | Kartu hotel: foto, nama, bintang, rating, harga coret + harga | **Adaptasi:** karosel **kartu destinasi** dengan tab kategori. **Tanpa harga, rating, ulasan**                     | FR-04            |
| 6   | Karosel hotel per jenis akomodasi       | Tab jenis properti yang panjang                               | **Tunda** (fase 2)                                                                                                 | tidak ada di MVP |
| 7   | Kartu lengkung "Jelajahi Indonesia"     | Foto, rute, "Mulai dari" harga                                | **Adaptasi:** kartu lengkung untuk 6 kota. **Tanpa harga**                                                         | FR-04            |
| 8   | Kartu lengkung internasional            | Sama seperti di atas                                          | **Hapus**                                                                                                          | di luar cakupan  |
| 9   | Kartu paket pesawat + hotel             | Foto, rute, harga, tombol "Pesan Sekarang"                    | **Hapus**                                                                                                          | di luar cakupan  |
| 10  | Petak foto "Akomodasi sesuai keinginan" | 6 petak (vila, apartemen, dll.)                               | **Tunda** (fase 2)                                                                                                 | tidak ada di MVP |
| 11  | Petak foto "Inspirasi libur lainnya"    | 6 petak tema liburan                                          | **Adaptasi:** petak **kategori** (Pantai & Alam, Kota, Budaya & Sejarah, Sejuk & Kuliner) yang menyaring destinasi | FR-04            |
| 12  | "Mengapa memesan di sini?"              | 5 poin keunggulan beri ikon                                   | **Adaptasi:** 3-4 poin jujur (lihat 6.9)                                                                           | FR-05, FR-09     |
| 13  | Banner unduh aplikasi                   | Mockup ponsel, tombol toko, QR                                | **Ganti:** banner **CTA penutup** + pengingat kode promo                                                           | FR-08            |
| 14  | Footer                                  | 4 kolom tautan, logo pembayaran, sosial                       | **Adaptasi:** disclaimer afiliasi, tautan privasi, kontak                                                          | FR-09            |
| 15  | Widget chat melayang                    | Tombol chat pojok kanan bawah                                 | **Hapus**                                                                                                          | tidak ada        |

**Urutan halaman final (mengikuti PRD, bergaya referensi):**
Bar promo → Header → **Hero (PromoBox)** → Countdown → **Destinasi (tab + karosel kartu lengkung)** → **Petak kategori** → Cara Pesan → Tips Hemat (karosel) → Mengapa halaman ini → FAQ → CTA Penutup → Footer.

---

## 3. Token: Estimasi Referensi dan Keputusan Proyek

Nilai referensi diperkirakan dari screenshot. Kolom kanan adalah yang **dipakai** (dari `DESIGN.md`).

| Peran                        | Estimasi referensi          | Token proyek (dipakai)                           |
| ---------------------------- | --------------------------- | ------------------------------------------------ |
| Navy (header, judul, footer) | ≈ `#0B2A5C`                 | `color-navy` `#0B1F3A`                           |
| Oranye aksi                  | ≈ `#F26A0F`                 | `color-accent` `#FF7A1A` (teks gelap di atasnya) |
| Teks judul seksi             | navy                        | `color-navy`                                     |
| Teks isi                     | abu gelap                   | `color-text` `#1F2937`                           |
| Tab aktif: latar             | ≈ `#E3EFFF`                 | `color-tint-sky` `#E8F6FF`                       |
| Tab aktif: teks              | ≈ biru `#1D5FC4`            | `color-navy` bobot 700                           |
| Lencana hijau ("Baru")       | ≈ `#1FB58A`                 | tidak dipakai                                    |
| Harga coret                  | abu ≈ `#9CA3AF`             | tidak dipakai                                    |
| Latar halaman                | putih                       | `color-bg`                                       |
| Gradien banner unduh         | biru muda → persik          | `gradient-hero`                                  |
| Kabut pemudaran hero         | transparan → persik → putih | `#FFF7ED` → `#FFFFFF`                            |

**Catatan kontras:** referensi memakai teks putih di atas tombol oranye. Di proyek kita, tombol oranye memakai **teks gelap** (aturan emas `DESIGN.md`). Teks putih hanya di atas navy atau foto beroverlay gelap.

---

## 4. Tipografi

- **Gaya referensi:** sans-serif bulat dan ramah (ujung huruf membulat), bobot medium sampai bold. Terlihat mirip keluarga seperti Nunito, tetapi **tidak terkonfirmasi** karena CSS tidak terbaca.
- **Di proyek:** pakai font dari `DESIGN.md` (Plus Jakarta Sans) atau satu font bulat sejenis. Hanya **satu keluarga font**.
- Judul seksi: rata kiri, navy, bobot 700, ±22-24 px desktop, 20 px mobile.
- Label kolom kecil (di kartu pil): ±12-13 px, abu, bobot 400-500; nilai di bawahnya ±16 px, gelap, bobot 500-700.
- Teks kartu: nama 16 px bobot 700, keterangan 13-14 px.

---

## 5. Grid, Jarak, dan Bentuk

| Aspek                  | Pola referensi                                                | Aturan proyek                      |
| ---------------------- | ------------------------------------------------------------- | ---------------------------------- |
| Lebar konten desktop   | Sekitar 80% lebar layar, margin samping ±9%                   | Maks **1120-1200 px**, rata tengah |
| Judul → konten         | ±16 px                                                        | 16 px                              |
| Antar seksi            | Lega, ±64-96 px                                               | 48 px mobile, 96 px desktop        |
| Radius tombol/kolom    | Pil penuh (999 px)                                            | `radius-pill`                      |
| Radius kartu           | ±12-16 px                                                     | `radius-lg` 16 px                  |
| Radius kartu pencarian | Sangat besar (pil lebar)                                      | 999 px desktop, 20-24 px mobile    |
| Bayangan               | Lembut dan tipis                                              | `shadow-card`                      |
| Panah karosel          | Lingkaran putih ±40 px, bayangan, menempel di tepi kiri/kanan | Sama, 44 px (area sentuh)          |

Breakpoint dan kolom tetap mengikuti `DESIGN.md` bagian 3.

---

## 6. Pola Komponen

### 6.1 Bar Promo Atas

- **Referensi:** bar sangat tipis (±28 px), teks kecil kiri, tautan utilitas kanan, latar gelap menyatu dengan header.
- **Proyek:** satu baris: "Kode promo: **AGODASALE**" + tombol kecil "Salin". Latar `color-navy`, teks putih, tombol `color-accent` berteks gelap.
- Tinggi 32-36 px desktop. Mobile: tetap tampil, satu baris, tombol Salin di kanan. Bisa ditutup (opsional).
- Data dari config, state tersalin sama dengan PromoBox.

### 6.2 Header

- **Referensi:** transparan di atas foto; logo wordmark huruf kapital berspasi lebar; menu teks putih; item aktif berwarna oranye; kanan: Masuk (outline pil) dan Daftar (oranye pil).
- **Proyek:** logo kiri; menu **Destinasi, Cara Pesan, Tips, FAQ**; kanan hanya tombol **Cari Hotel** (primary pil). Item menu aktif (scrollspy) berwarna `color-accent` dengan garis bawah.
- Setelah scroll > 24 px: putih solid, `shadow-card`, tinggi 64 → 56 px, teks gelap.
- Mobile: logo + hamburger; panel menu layar penuh.

### 6.3 Hero

Spesifikasi rinci hero ada di prompt hero terpisah. Ringkasan pola dari referensi:

1. Latar foto lebar penuh dengan gradasi navy pekat di atas.
2. Baris ikon bulat (referensi: layanan; proyek: pintasan Destinasi, Cara Pesan, Tips Hemat, FAQ).
3. Kartu pil putih besar (referensi: pencarian; proyek: **PromoBox**).
4. Kabut yang memudar ke putih di bawah, menyatu dengan seksi berikut.

Latar proyek: **Keraton Surakarta (Keraton Solo)**.

### 6.4 Judul Seksi dengan Karosel

- Pola: judul rata kiri → (opsional) tab pil → deretan kartu horizontal.
- Implementasi: `overflow-x: auto` + `scroll-snap-type: x mandatory`, kartu `scroll-snap-align: start`, scrollbar disembunyikan.
- Desktop: panah kiri/kanan lingkaran putih di tepi, panah disembunyikan saat di ujung. Mobile: geser dengan jari, tanpa panah, kartu berikutnya **terlihat sebagian** (±20%) sebagai petunjuk.
- Jumlah kartu terlihat: desktop 4 (kartu persegi) atau 3 (banner lebar); tablet 2-3; mobile 1,2.
- Akses: panah punya `aria-label`, area karosel bisa difokus dan digeser dengan keyboard.

### 6.5 Tab Pil

- **Referensi:** deret pil kecil; yang aktif berlatar biru muda dengan teks biru tebal; sisanya tanpa latar. Untuk daftar panjang, deret bisa digeser horizontal.
- **Proyek:** tab untuk kategori atau kota. Aktif: `color-tint-sky` + teks `color-navy` bobot 700 + border `color-secondary`. Hover: border `color-accent`. `aria-pressed`, tinggi 40 px (area sentuh 44).
- Mengganti tab menyaring kartu di bawahnya (FR-04), kartu memudar masuk 200 ms.

### 6.6 Kartu Destinasi Gaya Lengkung (Arch)

- **Referensi:** kartu potret dengan sisi atas berbentuk lengkung penuh (setengah lingkaran), foto memenuhi kartu, gradasi gelap di bagian bawah, teks putih di atasnya (nama tujuan, keterangan harga).
- **Proyek (komponen `DestinationCard`, varian `arch`):**
  - Rasio ±3:4, `border-radius: 999px 999px 16px 16px`.
  - Gradasi bawah (transparan → navy 70%) agar teks putih terbaca.
  - Isi: nama kota (h3 putih), tagline satu baris, 2-3 chip "cocok untuk" kecil, tombol/area tap "Lihat Hotel di [Kota]".
  - **Tanpa harga, rating, atau ulasan.** PRD tidak menyediakan data itu.
  - Hover desktop: naik 2 px, foto membesar 1,05×.
- Sediakan juga varian `card` (foto atas, teks di bawah, mirip kartu hotel referensi) sebagai cadangan di mobile bila kartu lengkung terlalu sempit.

### 6.7 Petak Foto Kategori

- **Referensi:** grid 3 kolom × 2 baris, tiap petak berupa foto lebar-pendek (±3:1) dengan overlay gelap dan label putih tebal di tengah. Sudut membulat ±12 px, jarak ±8-12 px.
- **Proyek:** 4 petak kategori (Pantai & Alam, Kota, Budaya & Sejarah, Sejuk & Kuliner) dalam grid 2×2 di mobile dan 4×1 atau 2×2 di desktop.
- Klik = menyaring daftar destinasi (sama dengan tab) dan menggulir ke seksi Destinasi.
- Overlay minimal 40% gelap, label putih bobot 700, kontras ≥ 4,5:1.
- Foto berlisensi aman, WebP, lazy loading, dimensi eksplisit.

### 6.8 Karosel Tips Hemat / Banner Promo

- **Referensi:** banner lebar (rasio ±16:7), 3 terlihat, bergambar ilustratif dengan teks besar dan tombol "KLIK DISINI".
- **Proyek:** kartu tips berukuran sama, satu ide per kartu: ikon, judul, 1-2 kalimat, tautan opsional. Banner promo musiman (Nataru, libur sekolah) boleh ditambahkan dari konfigurasi, satu gaya tombol saja.
- Jangan menjanjikan "diskon pasti"; pakai kata "hingga" dan "syarat berlaku".

### 6.9 Blok "Mengapa Halaman Ini"

- **Referensi:** judul tengah, lalu 5 butir (3 + 2) rata tengah; tiap butir berupa ikon dalam lingkaran bergaris + satu kalimat.
- **Proyek:** 3-4 butir, **hanya klaim yang benar** untuk situs afiliasi, misalnya:
  1. "Kode promo diperiksa berkala" (hanya bila Anda memang memeriksa).
  2. "Panduan langkah demi langkah memakai kode".
  3. "Tautan resmi ke situs mitra, pembayaran aman di sana".
  4. "Rekomendasi kota untuk berbagai gaya liburan".
- Dilarang mengklaim sebagai penyedia layanan, "harga terendah", atau hal yang tidak bisa dibuktikan.
- Ikon garis Lucide 24 px di lingkaran 48 px, `color-secondary` pada latar `color-tint-mint`.

### 6.10 Banner Besar Berlatar Gradien (CTA Penutup)

- **Referensi:** kartu besar bersudut membulat ±24 px dengan gradien lembut, gambar ponsel di kiri, judul dan tombol di tengah, QR di kanan.
- **Proyek:** kartu lebar penuh konten, radius 24 px. Kiri: judul "Siap menginap? Salin kodenya, lalu pesan." Tengah: kode promo + Salin. Kanan: tombol "Cari Hotel". Latar `color-navy` atau `gradient-hero`; ikuti aturan kontras. Mobile: ditumpuk vertikal.
- Tanpa QR dan tombol toko aplikasi.

### 6.11 Footer

- **Referensi:** latar navy dengan tepi atas melengkung dan lengkung dekoratif lebih terang; 4 kolom tautan; deretan logo pembayaran dan ikon sosial; baris hak cipta dan tautan hukum.
- **Proyek:** latar `color-navy`, tepi atas melengkung (SVG statis). Kolom: **Tentang**, **Bantuan** (FAQ, cara pesan), **Kebijakan** (privasi, disclosure), **Kontak/Sosial** (hanya jika ada). Tanpa logo pembayaran dan tanpa tautan toko aplikasi.
- **Wajib:** pernyataan afiliasi dan catatan bahwa situs bukan situs resmi mitra (`PRD.md` FR-09).

---

## 7. Pola Interaksi dari Referensi

| Pola                       | Perilaku                    | Catatan proyek                                                     |
| -------------------------- | --------------------------- | ------------------------------------------------------------------ |
| Panah karosel              | Geser satu "halaman" kartu  | Ikuti 6.4; hormati reduced motion                                  |
| Tab pil                    | Ganti isi karosel           | Kartu memudar 200 ms                                               |
| Hover kartu                | Sedikit naik, bayangan naik | Desktop saja                                                       |
| Header berubah saat scroll | Transparan → solid          | Sama, lihat `DESIGN.md` bagian 15                                  |
| Tombol melayang (chat)     | Pojok kanan bawah           | **Hapus.** Pojok itu dipakai Sticky CTA dan tombol kembali ke atas |

Efek scroll tambahan (progress bar, kemunculan bertahap, garis langkah) tetap mengikuti **`DESIGN.md` bagian 15**.

---

## 8. Yang Sengaja TIDAK Diambil

- Login, daftar, akun, program keanggotaan, dan poin.
- Widget chat.
- Harga, harga coret, rating, bintang, dan jumlah ulasan. Data real-time hanya dari API resmi mitra (fase lanjutan).
- Paket pesawat, eSIM, check-in, layanan lain di luar hotel.
- Banner dan tombol unduh aplikasi, QR, logo toko aplikasi.
- Logo pembayaran (Visa, Mastercard) dan klaim kemitraan.
- Lencana "Baru".
- Logo, foto, ilustrasi, ikon, dan teks salinan dari situs referensi.

---

## 9. Daftar Periksa Kemiripan yang Sehat

- [ ] Komposisi hero mirip: header transparan, baris ikon bulat, kartu pil putih, kabut ke putih.
- [ ] Ritme halaman mirip: judul kiri navy → tab → karosel.
- [ ] Kartu destinasi bergaya lengkung tersedia (varian `arch`) tanpa harga dan rating.
- [ ] Petak kategori berfungsi menyaring destinasi.
- [ ] Footer navy melengkung dengan disclosure afiliasi.
- [ ] Tidak ada aset, logo, atau teks yang disalin dari situs referensi.
- [ ] Kontras: teks di atas oranye gelap, teks putih hanya di atas navy/overlay.
- [ ] Semua teks, kode promo, tautan, dan data berasal dari config atau `app/data`.
- [ ] Karosel dapat dipakai dengan keyboard dan layar sentuh; tidak ada scroll horizontal pada halaman (hanya di dalam karosel).

---

## 10. Pemetaan Komponen ke Nuxt

| Pola referensi              | Komponen proyek                                           |
| --------------------------- | --------------------------------------------------------- |
| Bar promo atas              | `layout/PromoBar.vue`                                     |
| Header                      | `layout/SiteHeader.vue`                                   |
| Hero + kartu pil            | `HeroSection.vue` + `PromoBox.vue`                        |
| Karosel horizontal          | `ui/ScrollCarousel.vue` (CSS scroll-snap, panah opsional) |
| Tab pil                     | `DestinationFilter.vue`                                   |
| Kartu destinasi (arch/card) | `DestinationCard.vue` (prop `variant`)                    |
| Petak kategori              | `CategoryTiles.vue`                                       |
| Blok keunggulan             | `WhyUs.vue`                                               |
| Banner besar                | `ClosingCta.vue`                                          |
| Footer                      | `layout/SiteFooter.vue`                                   |

---

_Dokumen ini hidup. Jika warna dan font referensi sudah diverifikasi dengan color picker, perbarui bagian 3 dan 4._
