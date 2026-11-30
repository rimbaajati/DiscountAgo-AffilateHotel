# PRD: Website Afiliasi Hotel (Nuxt)

|                      |                                          |
| -------------------- | ---------------------------------------- |
| **Nama proyek**      | Website Afiliasi Hotel (nama final: TBD) |
| **Versi dokumen**    | 1.0 (Draft)                              |
| **Tanggal**          | 30 November 2026                         |
| **Status**           | Siap dikerjakan (MVP)                    |
| **Tech stack**       | Nuxt, TypeScript, Tailwind CSS / Nuxt UI |
| **Target rilis MVP** | 2 minggu sejak kickoff (lihat bagian 14) |

---

## 1. Ringkasan

### 1.1 Latar belakang

Musim liburan (Natal, Tahun Baru, libur sekolah, tanggal kembar, Lebaran) mendorong lonjakan pencarian hotel. Banyak landing page afiliasi sederhana berhasil mengarahkan pengunjung ke platform pemesanan (contoh: Agoda) dengan kode promo, hitung mundur, katalog kota, panduan pesan, tips, dan FAQ.

Produk ini adalah **website afiliasi hotel yang responsif (web dan mobile)**, dibangun dengan Nuxt, dan dirancang agar bisa berkembang dari landing page statis menjadi situs konten SEO dan, kelak, aplikasi dinamis.

### 1.2 Pernyataan masalah

Calon wisatawan kesulitan memilih kota dan hotel serta tidak tahu promo apa yang sedang berlaku. Mereka butuh satu tempat yang cepat dibuka di HP, jelas, terpercaya, dan langsung mengarahkan ke halaman pemesanan dengan promo yang valid.

### 1.3 Solusi singkat

Website kurasi destinasi dengan kode promo yang menonjol, filter kategori, panduan singkat, dan tombol ajakan (CTA) ke situs mitra afiliasi. Konten SEO (halaman per kota, artikel) menjadi mesin trafik jangka panjang.

### 1.4 Apa yang BUKAN produk ini

- Bukan situs pemesanan. Tidak ada pembayaran, stok kamar, atau konfirmasi booking.
- Bukan agregator harga real-time (tahap MVP).
- Tidak menyimpan data pribadi pengunjung (tahap MVP).

---

## 2. Tujuan dan Metrik Keberhasilan

### 2.1 Tujuan bisnis

1. Menghasilkan klik keluar (outbound click) ke mitra afiliasi dengan konversi sehat.
2. Membangun aset trafik organik jangka panjang lewat SEO.
3. Membangun fondasi teknis yang mudah dikembangkan tanpa menulis ulang.

### 2.2 Tujuan produk (MVP)

1. Halaman utama cepat dan nyaman di HP.
2. Kode promo mudah ditemukan, disalin, dan dipakai.
3. Pengunjung bisa menemukan kota yang cocok dalam kurang dari 30 detik.
4. Kepatuhan: disclosure afiliasi dan klaim promo yang jujur.

### 2.3 Metrik (KPI)

| Metrik                                                                   | Target 30 hari pertama | Alat ukur                              |
| ------------------------------------------------------------------------ | ---------------------- | -------------------------------------- |
| Click-through rate ke mitra (klik CTA / sesi)                            | ≥ 15%                  | Analitik (event `cta_click_affiliate`) |
| Tingkat salin kode promo (salin / sesi)                                  | ≥ 20%                  | Event `promo_copy`                     |
| Bounce rate (mobile)                                                     | ≤ 60%                  | Analitik                               |
| LCP (mobile, 75th percentile)                                            | ≤ 2,5 detik            | PageSpeed / CrUX                       |
| Skor Lighthouse Mobile (Performance, SEO, Accessibility, Best Practices) | ≥ 90                   | Lighthouse CI                          |
| Halaman terindeks Google                                                 | ≥ 90% dari sitemap     | Google Search Console                  |

> Angka target adalah asumsi awal dan perlu disesuaikan setelah ada data nyata. Metrik komisi dan konversi booking hanya terlihat di dashboard program afiliasi.

---

## 3. Pengguna Sasaran

### 3.1 Persona

**Persona A: Rina, 28, pekerja kantoran (pasangan muda)**

- Mencari hotel untuk long weekend atau liburan Nataru berdua.
- Datang dari TikTok/Instagram lewat HP.
- Butuh: rekomendasi cepat, promo, pembatalan gratis.

**Persona B: Budi, 38, kepala keluarga**

- Merencanakan liburan keluarga 4-6 orang, sensitif terhadap harga.
- Butuh: kota ramah keluarga, tips hemat, kejelasan syarat promo.

**Persona C: Sinta, 24, pencari staycation/dadakan**

- Mencari hotel dekat kota, pesan mendadak.
- Butuh: kode promo valid, proses sederhana.

### 3.2 Perangkat dan sumber trafik

- Mobile ≥ 75% (asumsi), desktop ≤ 25%.
- Sumber: media sosial, WhatsApp, Google (organik), tautan bio.

### 3.3 User stories utama (MVP)

- Sebagai pengunjung, saya ingin **menyalin kode promo dengan satu ketukan** agar bisa langsung memakainya.
- Sebagai pengunjung, saya ingin **memfilter kota berdasarkan jenis liburan** agar menemukan yang cocok.
- Sebagai pengunjung, saya ingin **melihat cara memakai kode promo** agar tidak salah langkah.
- Sebagai pengunjung, saya ingin **membaca FAQ** untuk mengerti syarat dan pembatalan.
- Sebagai pengunjung, saya ingin **membuka halaman hotel di kota tertentu** dengan satu ketukan.
- Sebagai pengelola, saya ingin **mengganti kode promo dan link afiliasi di satu tempat** agar tidak mengedit banyak file.
- Sebagai pengelola, saya ingin **melihat tombol mana yang paling sering diklik** agar bisa mengoptimalkan halaman.

---

## 4. Ruang Lingkup

### 4.1 Prioritas fitur (MoSCoW)

| Prioritas                         | Fitur                                                                                                                                                                                                                                     |
| --------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Must (MVP)**                    | Hero + kotak promo, salin kode, countdown, katalog destinasi + filter, cara pesan, tips hemat, FAQ, navigasi responsif, CTA berulang, sticky CTA mobile, disclosure afiliasi, SEO dasar, analitik event, config terpusat, deploy + domain |
| **Should (MVP jika waktu cukup)** | Halaman per kota (`/hotel/[kota]`), dark mode, halaman kebijakan privasi, `og:image` per halaman                                                                                                                                          |
| **Could (pasca-MVP)**             | Blog (@nuxt/content), redirect tracking `/go/*`, newsletter, testimoni, wishlist lokal                                                                                                                                                    |
| **Won't (belum)**                 | Akun pengguna, harga real-time, pembayaran, multi-mitra, fitur AI                                                                                                                                                                         |

### 4.2 Di dalam ruang lingkup MVP

Satu halaman utama dengan 7 seksi, komponen reusable, data terpusat, SEO dasar, analitik, dan deploy statis.

### 4.3 Di luar ruang lingkup MVP

Backend/database, autentikasi, API harga mitra, CMS, multi-bahasa, PWA, A/B testing.

---

## 5. Kebutuhan Fungsional (MVP)

Setiap kebutuhan punya ID agar mudah dilacak di tiket/issue.

### FR-01 Navigasi

- Bar atas tetap (sticky) berisi logo/nama dan tautan anchor: Destinasi, Cara Pesan, Tips, FAQ.
- Mobile: menu hamburger yang membuka panel; menutup otomatis setelah tautan dipilih.
- Desktop: menu horizontal.
- Scroll halus ke seksi (`scroll-behavior: smooth`), dengan offset agar judul tidak tertutup bar.

**Kriteria penerimaan**

- [ ] Semua tautan anchor berfungsi di mobile dan desktop.
- [ ] Menu dapat dioperasikan dengan keyboard (Tab, Enter, Esc).
- [ ] Tidak ada scroll horizontal pada lebar 320px.

### FR-02 Hero dan kotak kode promo

- Judul, subjudul singkat, dan **kotak promo** menampilkan: kode, ringkasan promo, tanggal berlaku (jika ada), tombol **Salin Kode**, dan tombol **Cari Hotel** (menuju link afiliasi).
- Tombol Salin memakai Clipboard API, dengan fallback (`document.execCommand` atau pilih teks otomatis).
- Setelah disalin: label berubah menjadi "Tersalin ✓" selama ±2 detik, dan dibacakan screen reader (`aria-live="polite"`).
- Teks "Syarat & ketentuan berlaku" tampil dekat kotak promo.

**Kriteria penerimaan**

- [ ] Salin berhasil di Chrome Android, Safari iOS, Chrome/Firefox/Safari desktop.
- [ ] Kode dan link diambil dari config terpusat (FR-12), bukan ditulis ulang di komponen.
- [ ] Tombol "Cari Hotel" membuka link afiliasi di tab baru dengan `rel="sponsored noopener noreferrer"`.
- [ ] Event `promo_copy` terkirim saat salin.

### FR-03 Hitung mundur (Countdown)

- Menampilkan hari, jam, menit, detik menuju tanggal target yang dikonfigurasi (default: 25 Desember).
- Berjalan hanya di sisi klien (hindari hydration mismatch; render placeholder di server).
- Setelah target lewat, tampilkan pesan alternatif atau sembunyikan seksi (konfigurasi `countdown.enabled`).
- Target dan label dapat diubah lewat config (agar bisa dipakai untuk Tahun Baru, Lebaran, dll.).

**Kriteria penerimaan**

- [ ] Tidak ada peringatan hydration di konsol.
- [ ] Tidak menampilkan angka negatif.
- [ ] Interval dibersihkan saat komponen dilepas (tidak ada kebocoran memori).

### FR-04 Katalog destinasi dan filter kategori

- **67 kota**: 33 di Indonesia + 34 mancanegara (Asia, Eropa, Amerika, Afrika, Oseania).
- Kartu menampilkan: gambar, nama kota, tagline, daftar spot wisata (3-5), label kecocokan (pasangan, keluarga, staycation), dan tombol "Lihat Hotel di [Kota]".
- Filter: **tab wilayah** (Semua, Indonesia, Asia, Eropa, Amerika, Afrika, Oseania) + **kotak pencarian** nama kota/negara. Satu kota boleh punya lebih dari satu kategori.
- Filter dihitung di klien dengan `ref` + `computed`, tanpa library tambahan.
- Grid: 1 kolom (<640px), 2 kolom (640-1023px), 3 kolom (≥1024px).
- Keadaan kosong: pesan ramah jika tidak ada hasil.

**Kriteria penerimaan**

- [ ] Mengganti filter memperbarui daftar tanpa reload dan tanpa lompatan layout yang mengganggu.
- [ ] Chip filter punya `aria-pressed` dan dapat diakses keyboard.
- [ ] Gambar memakai lazy loading dan dimensi eksplisit (mencegah CLS).
- [ ] Tombol hotel membuka link afiliasi dengan deep link kota (lihat 8.4).
- [ ] Event `filter_change` dan `cta_click_affiliate` terkirim.

### FR-05 Panduan Cara Pesan

- 4 langkah: (1) pilih hotel, (2) isi tanggal dan tamu, (3) masukkan kode promo di halaman pembayaran, (4) selesaikan pembayaran di situs mitra.
- Tampil sebagai langkah bernomor, vertikal di mobile, horizontal di desktop.
- Penekanan jelas bahwa transaksi dilakukan di situs mitra.

**Kriteria penerimaan**

- [ ] Teks langkah diambil dari data, bukan di-hardcode di template.
- [ ] Tidak ada klaim yang menyesatkan (mis. "diskon pasti").

### FR-06 Tips Hemat

- 4 tips: pesan jauh hari, fleksibel soal tanggal, cek kebijakan pembatalan gratis, baca ulasan terbaru.
- Kartu/ikon sederhana, mudah dipindai.

**Kriteria penerimaan**

- [ ] Konten dari data terpusat; mudah ditambah/dikurangi.

### FR-07 FAQ (Accordion)

- Topik: cara memakai kode promo, syarat berlaku, waktu terbaik memesan, pembatalan/refund, pemesanan rombongan.
- Satu atau beberapa item boleh terbuka bersamaan (keputusan: **satu terbuka sekaligus**).
- Memakai markup yang dapat diakses (`button` dengan `aria-expanded` dan `aria-controls`).
- Menyertakan **schema.org FAQPage** (JSON-LD).

**Kriteria penerimaan**

- [ ] Dapat dibuka/tutup dengan keyboard.
- [ ] JSON-LD FAQ valid di Rich Results Test.
- [ ] Event `faq_open` terkirim (dengan ID pertanyaan).

### FR-08 CTA berulang dan sticky CTA mobile

- CTA "Pesan di [Mitra]" dan pengingat kode promo di bagian bawah halaman.
- Mobile: bar CTA menempel di bawah layar setelah pengguna melewati hero, berisi "Cari Hotel" dan kode promo. Harus tidak menutupi konten penting dan menghormati safe area (iPhone).

**Kriteria penerimaan**

- [ ] Sticky CTA muncul/hilang dengan mulus dan tidak menutupi tombol lain.
- [ ] Tidak tampil di desktop (atau tampil dalam bentuk berbeda).

### FR-09 Disclosure dan footer

- Pernyataan afiliasi yang **jelas dan terlihat** (dekat hero dan di footer), mis.: "Halaman ini berisi tautan afiliasi. Kami dapat menerima komisi tanpa biaya tambahan bagi Anda."
- Footer: disclaimer, tautan ke Kebijakan Privasi, kontak, tahun.
- Catatan bahwa situs bukan situs resmi mitra.

**Kriteria penerimaan**

- [ ] Disclosure terlihat tanpa harus scroll jauh dan tidak disembunyikan di teks kecil berkontras rendah.

### FR-10 SEO dasar

- `<title>` dan meta description unik per halaman (`useSeoMeta`).
- Open Graph dan Twitter Card, termasuk gambar bagikan (1200×630).
- `sitemap.xml`, `robots.txt`, canonical URL.
- Heading hierarkis (satu `h1`).
- Bahasa dokumen `lang="id"`.
- Favicon dan manifest dasar.

**Kriteria penerimaan**

- [ ] Skor SEO Lighthouse ≥ 90.
- [ ] Pratinjau bagikan tampil benar di WhatsApp/Facebook debugger.

### FR-11 Analitik

- Pasang analitik ramah privasi (Plausible, Umami) atau Google Analytics 4.
- Event wajib (lihat bagian 9): `promo_copy`, `cta_click_affiliate`, `filter_change`, `faq_open`, `nav_click`.
- Bila memakai cookie/pelacak, tampilkan pemberitahuan sesuai kebutuhan hukum.

**Kriteria penerimaan**

- [ ] Event terlihat di dashboard analitik saat diuji.
- [ ] Setiap klik afiliasi menyertakan properti `placement` (hero, kartu, sticky, footer) dan `destination`.

### FR-12 Konfigurasi terpusat

- Satu sumber kebenaran untuk: kode promo, tanggal berlaku, link afiliasi dasar, target countdown, nama mitra.
- Data konten di `app/data/` (destinasi, FAQ, langkah, tips) dengan tipe TypeScript.
- Mengganti kode promo = mengubah satu berkas atau satu variabel lingkungan.

**Kriteria penerimaan**

- [ ] Mengganti kode di config otomatis memperbarui semua tempat tampil.
- [ ] Tidak ada kode promo atau URL afiliasi yang ditulis langsung di komponen.

### FR-13 Halaman per kota (Should)

- Rute `/hotel/[kota]` di-prerender untuk 67 kota.
- Isi: gambar, deskripsi 150-300 kata, daftar spot, tips area menginap, FAQ kota, CTA ke mitra, tautan ke kota lain.
- Meta SEO unik dan schema breadcrumb.

**Kriteria penerimaan**

- [ ] Semua 6 halaman muncul di sitemap dan memiliki konten unik (bukan duplikat).

---

## 6. Kebutuhan Non-Fungsional

### 6.1 Performa

- LCP ≤ 2,5 detik, CLS ≤ 0,1, INP ≤ 200 ms pada profil mobile 4G.
- Gambar WebP/AVIF lewat `@nuxt/image`, ukuran sesuai breakpoint, lazy loading kecuali gambar hero.
- Hindari library JS berat; target JS awal sekecil mungkin.
- Font: maksimal 2 keluarga, `font-display: swap`, subset bila memungkinkan.
- Anggaran halaman (page weight) ≤ 1 MB untuk muat awal.

### 6.2 Responsif dan kompatibilitas

- Breakpoint: 360 (mobile kecil), 640, 768, 1024, 1280.
- Browser: 2 versi terbaru Chrome, Safari, Firefox, Edge; Chrome Android dan Safari iOS.
- Target sentuh ≥ 44×44 px; tidak ada scroll horizontal pada 320px.
- Hormati `env(safe-area-inset-*)` untuk bar menempel.

### 6.3 Aksesibilitas (target WCAG 2.1 AA)

- Kontras teks ≥ 4,5:1.
- Navigasi penuh dengan keyboard dan indikator fokus jelas.
- Alt text bermakna untuk gambar; `aria-live` untuk umpan balik salin.
- Hormati `prefers-reduced-motion` (matikan animasi berlebihan).

### 6.4 Keamanan dan privasi

- HTTPS wajib; header keamanan dasar (CSP yang wajar, `X-Content-Type-Options`, `Referrer-Policy`).
- Kunci API (jika ada kelak) hanya di `runtimeConfig` sisi server, tidak pernah di klien.
- Tidak mengumpulkan data pribadi di MVP. Bila ada analitik, jelaskan di Kebijakan Privasi.

### 6.5 Keandalan dan operasional

- Hosting statis (CDN) dengan ketersediaan tinggi.
- Deploy otomatis dari branch `main`; pratinjau untuk setiap pull request.
- Pemantauan uptime sederhana (mis. UptimeRobot).

### 6.6 Kualitas kode

- TypeScript strict, ESLint + Prettier, commit terstruktur.
- Komponen kecil dan reusable; tidak ada logika bisnis di template.

---

## 7. Desain dan UX

### 7.1 Peta situs (MVP)

```
/                       Beranda (7 seksi)
/hotel/[kota]           Halaman kota (Should)
/kebijakan-privasi      Kebijakan privasi
/404                    Halaman tidak ditemukan
```

### 7.2 Urutan seksi beranda

1. **Header / Navigasi**
2. **Hero + Kotak Promo** (kode, Salin, Cari Hotel, disclosure ringkas)
3. **Countdown**
4. **Destinasi** (filter + kartu)
5. **Cara Pesan** (4 langkah)
6. **Tips Hemat** (4 kartu)
7. **FAQ** (accordion)
8. **CTA Penutup + Pengingat Kode**
9. **Footer** (disclaimer, privasi, kontak)

### 7.3 Wireframe teks (mobile)

```
┌──────────────────────────┐
│ Logo              ☰      │
├──────────────────────────┤
│ Liburan Nataru Hemat     │
│ Hotel pilihan + promo    │
│ ┌──────────────────────┐ │
│ │ KODE PROMO           │ │
│ │ DISCOUNTAGO   [Salin]  │ │
│ │ [   Cari Hotel   ]   │ │
│ │ S&K berlaku          │ │
│ └──────────────────────┘ │
│ ⓘ Tautan afiliasi        │
├──────────────────────────┤
│ Menuju Natal: 25h 03j... │
├──────────────────────────┤
│ Destinasi                │
│ (Semua)(Pantai)(Kota)... │
│ ┌──────────────────────┐ │
│ │ [foto]  Yogyakarta   │ │
│ │ spot • cocok untuk   │ │
│ │ [Lihat Hotel]        │ │
│ └──────────────────────┘ │
│ ...                      │
├──────────────────────────┤
│ Cara Pesan (1-2-3-4)     │
│ Tips Hemat               │
│ FAQ ▾                    │
│ CTA penutup              │
│ Footer                   │
├──────────────────────────┤
│ [Cari Hotel] DISCOUNTAGO   │ ← sticky
└──────────────────────────┘
```

### 7.4 Prinsip desain

- **Mobile-first**, hierarki visual jelas: kode promo dan CTA adalah elemen paling menonjol.
- Satu warna aksen untuk CTA; warna sekunder lembut untuk latar seksi.
- Kartu dengan sudut membulat, bayangan ringan, ruang putih lega.
- Bahasa: Indonesia, nada ramah dan jujur, kalimat pendek.
- Dukungan mode gelap (Should) lewat token warna.

### 7.5 Token desain (usulan, dapat disesuaikan)

| Token             | Nilai awal                                              |
| ----------------- | ------------------------------------------------------- |
| Warna aksen (CTA) | Oranye hangat atau biru pekat (pilih satu, uji kontras) |
| Teks utama        | Abu gelap `#1F2937`                                     |
| Latar             | Putih / abu sangat muda                                 |
| Radius            | 12-16 px                                                |
| Spasi dasar       | Kelipatan 4 px                                          |
| Font              | 1 sans-serif modern (mis. Inter/Plus Jakarta Sans)      |

### 7.6 Mikro-interaksi

- Salin kode: perubahan label + ikon centang.
- Filter: transisi halus (hormati reduced motion).
- Accordion: animasi tinggi singkat.
- Sticky CTA: slide-in saat melewati hero.

---

## 8. Arsitektur Teknis

### 8.1 Stack

| Lapisan     | Pilihan                                                              |
| ----------- | -------------------------------------------------------------------- |
| Framework   | Nuxt (Vue 3, TypeScript)                                             |
| Styling     | Tailwind CSS atau Nuxt UI _(keputusan: lihat bagian 16)_             |
| Gambar      | `@nuxt/image`                                                        |
| SEO         | `@nuxtjs/seo` (sitemap, robots, schema, og) atau `useSeoMeta` manual |
| Utilitas    | VueUse (`useClipboard`, `useIntervalFn`)                             |
| Analitik    | Plausible/Umami (disarankan) atau `nuxt-gtag`                        |
| Hosting     | Cloudflare Pages / Netlify / Vercel                                  |
| Mode render | **Prerender penuh** (`nuxt generate`)                                |

### 8.2 Struktur proyek

```
.
├─ app/
│  ├─ app.vue
│  ├─ app.config.ts            # kode promo, link afiliasi, countdown, nama mitra
│  ├─ assets/css/main.css
│  ├─ components/
│  │  ├─ layout/ (SiteHeader.vue, SiteFooter.vue, StickyCta.vue)
│  │  ├─ PromoBox.vue
│  │  ├─ CountdownTimer.vue
│  │  ├─ DestinationFilter.vue
│  │  ├─ DestinationCard.vue
│  │  ├─ HowToBook.vue
│  │  ├─ TipsSection.vue
│  │  ├─ FaqAccordion.vue
│  │  ├─ AffiliateLink.vue     # satu-satunya cara membuat tautan afiliasi
│  │  └─ AffiliateDisclosure.vue
│  ├─ composables/
│  │  ├─ useTrack.ts           # pembungkus analitik
│  │  └─ useAffiliateUrl.ts    # membangun deep link per kota
│  ├─ data/
│  │  ├─ destinations.ts
│  │  ├─ faq.ts
│  │  ├─ steps.ts
│  │  └─ tips.ts
│  ├─ pages/
│  │  ├─ index.vue
│  │  ├─ hotel/[kota].vue      # Should
│  │  └─ kebijakan-privasi.vue
│  └─ types/index.ts
├─ public/ (favicon, og-default.jpg, robots.txt)
├─ nuxt.config.ts
├─ .env.example
├─ PRD.md
└─ README.md
```

### 8.3 Model data (TypeScript)

```ts
// app/types/index.ts
export type CategoryId = 'pantai-alam' | 'kota' | 'budaya-sejarah' | 'sejuk-kuliner'
export type Audience = 'pasangan' | 'keluarga' | 'staycation' | 'rombongan'

export interface Destination {
  slug: string // 'yogyakarta'
  name: string // 'Yogyakarta'
  tagline: string
  categories: CategoryId[]
  audiences: Audience[]
  spots: string[] // 3-5 spot wisata
  image: { src: string; alt: string; width: number; height: number }
  agodaCityId?: string // untuk deep link (opsional)
  description?: string // untuk halaman kota
}

export interface PromoConfig {
  code: string // 'DISCOUNTAGO'
  summary: string // ringkasan singkat promo
  validFrom?: string // ISO date
  validUntil?: string // ISO date
  termsNote: string // 'Syarat & ketentuan berlaku'
  baseUrl: string // link afiliasi dasar
}

export interface FaqItem {
  id: string
  question: string
  answer: string
}
export interface Step {
  order: number
  title: string
  description: string
}
export interface Tip {
  id: string
  title: string
  description: string
  icon?: string
}
```

```ts
// app/app.config.ts (contoh)
export default defineAppConfig({
  partner: { name: 'Agoda' },
  promo: {
    code: 'DISCOUNTAGO',
    summary: 'Kode promo untuk pemesanan hotel. Syarat berlaku.',
    validUntil: '2027-01-05',
    termsNote: 'Syarat & ketentuan berlaku.',
    baseUrl: 'https://ago-da.co/DISCOUNTAGO',
  },
  countdown: { enabled: true, label: 'Menuju Natal', target: '2026-12-25T00:00:00+07:00' },
})
```

> Pastikan kode promo, tautan, dan tanggal berlaku **diverifikasi manual** dari dashboard afiliasi sebelum rilis. Data di atas hanya contoh struktur.

### 8.4 Tautan afiliasi

- Seluruh tautan afiliasi dibuat lewat komponen `AffiliateLink` yang otomatis menambahkan `target="_blank"`, `rel="sponsored noopener noreferrer"`, dan memanggil `useTrack`.
- Deep link kota: pakai parameter pencarian dari mitra bila tersedia; jika tidak, fallback ke `baseUrl`. Cek dokumentasi program afiliasi untuk format parameter yang diizinkan.
- Untuk MVP, tautan langsung ke mitra. Redirect `/go/*` ditunda ke fase 2.

### 8.5 Aturan render dan cache

```ts
// nuxt.config.ts (cuplikan)
export default defineNuxtConfig({
  routeRules: { '/**': { prerender: true } },
  app: { head: { htmlAttrs: { lang: 'id' } } },
})
```

- Countdown dibungkus `<ClientOnly>` atau dimulai di `onMounted`.
- Aset statis di-cache panjang di CDN; HTML di-cache pendek atau divalidasi ulang.

### 8.6 CI/CD

- GitHub (atau sejenis) → deploy otomatis ke hosting statis.
- Pipeline minimal: `lint` → `typecheck` → `build` → `lighthouse-ci` (opsional).
- Variabel lingkungan di dashboard hosting; `.env.example` di repositori.

---

## 9. Rencana Analitik

| Event                 | Dipicu saat            | Properti                                                       |
| --------------------- | ---------------------- | -------------------------------------------------------------- |
| `promo_copy`          | Tombol Salin diklik    | `code`, `placement`                                            |
| `cta_click_affiliate` | Tautan afiliasi diklik | `placement` (hero/kartu/sticky/footer), `destination`, `label` |
| `filter_change`       | Chip filter dipilih    | `category`                                                     |
| `faq_open`            | Item FAQ dibuka        | `faq_id`                                                       |
| `nav_click`           | Menu navigasi diklik   | `target`                                                       |
| `scroll_depth`        | 25/50/75/100%          | `percent`                                                      |

**Pertanyaan yang ingin dijawab:** posisi CTA mana yang terbaik? Kota mana paling diminati? Apakah sticky CTA menaikkan klik? Seksi mana yang paling sering ditinggalkan?

---

## 10. Konten, Kepatuhan, dan Risiko Hukum

### 10.1 Kebutuhan konten MVP

- Teks hero dan ringkasan promo.
- 6 destinasi: tagline, 3-5 spot, label kecocokan, kategori.
- 6 foto berlisensi aman (milik sendiri, Unsplash, atau Pexels). **Jangan memakai foto dari situs mitra tanpa izin.**
- 4 langkah, 4 tips, 5-8 FAQ.
- Kebijakan privasi dan teks disclosure.

### 10.2 Kepatuhan afiliasi

- Baca dan patuhi syarat program afiliasi terbaru (penggunaan merek, kode promo, iklan berbayar, atribusi).
- Jangan mengiklankan kata kunci merek mitra bila dilarang.
- Disclosure afiliasi tampil jelas.
- Klaim promo memakai kata seperti "hingga" dan "syarat berlaku"; hindari janji diskon pasti.
- Pantau masa berlaku kode promo; kode kedaluwarsa wajib diganti atau disembunyikan.

### 10.3 Privasi

- MVP tidak menyimpan data pribadi. Jika memakai analitik dengan cookie, cantumkan di Kebijakan Privasi dan sediakan pemberitahuan bila diperlukan.
- Patuhi UU Pelindungan Data Pribadi (UU PDP) bila kelak mengumpulkan email atau data akun.

---

## 11. Risiko dan Mitigasi

| #   | Risiko                              | Dampak                            | Kemungkinan   | Mitigasi                                                           |
| --- | ----------------------------------- | --------------------------------- | ------------- | ------------------------------------------------------------------ |
| R1  | Kode promo kedaluwarsa atau berubah | Kepercayaan turun, konversi turun | Tinggi        | Config terpusat; `validUntil` dengan pengingat; checklist mingguan |
| R2  | Pelanggaran aturan program afiliasi | Akun dibekukan, komisi hilang     | Sedang        | Baca syarat; disclosure jelas; tinjau sebelum rilis                |
| R3  | Performa buruk di jaringan seluler  | Bounce tinggi                     | Sedang        | Anggaran performa, gambar dioptimalkan, Lighthouse CI              |
| R4  | Trafik organik lambat tumbuh        | Hasil rendah di awal              | Tinggi        | Konten halaman kota + blog; promosi media sosial paralel           |
| R5  | Hydration mismatch (countdown)      | Bug visual/konsol                 | Sedang        | `ClientOnly` / `onMounted`                                         |
| R6  | Pelanggaran hak cipta gambar        | Tuntutan/penghapusan              | Rendah-sedang | Hanya foto berlisensi; simpan bukti lisensi                        |
| R7  | Ketergantungan pada satu mitra      | Pendapatan rentan                 | Sedang        | Arsitektur provider untuk multi-mitra (fase 4)                     |
| R8  | Link afiliasi rusak                 | Klik hilang tanpa disadari        | Sedang        | Uji tautan berkala (skrip/monitor)                                 |

---

## 12. Rencana Rilis

### 12.1 Fase

| Fase             | Fokus                                                                     | Hasil                                    |
| ---------------- | ------------------------------------------------------------------------- | ---------------------------------------- |
| **MVP (Fase 1)** | Landing page lengkap, SEO dasar, analitik, deploy                         | Situs live dengan domain sendiri         |
| **Fase 2**       | Halaman per kota, blog (@nuxt/content), redirect `/go/*` + pelacakan klik | Mesin trafik SEO + data klik lebih rinci |
| **Fase 3**       | CMS (Nuxt Studio/Decap), newsletter, testimoni                            | Konten dikelola tanpa edit kode          |
| **Fase 4**       | Data hotel dinamis (jika API disetujui), multi-mitra, perbandingan        | Nilai tambah dan konversi lebih tinggi   |
| **Fase 5**       | Akun, wishlist lintas perangkat, i18n, PWA, A/B test, fitur AI            | Diferensiasi jangka panjang              |

### 12.2 Kriteria masuk ke fase berikutnya

- **Fase 1 → 2:** MVP live ≥ 2 minggu, event analitik berjalan, tidak ada bug kritis.
- **Fase 2 → 3:** Frekuensi pembaruan konten tinggi (mis. kode promo diganti ≥ 2×/bulan) atau ada >1 pengelola.
- **Fase 3 → 4:** Trafik rutin dan persetujuan akses API/mitra tambahan.
- **Fase 4 → 5:** Bukti kebutuhan (retensi, pengunjung berulang) dan kesiapan biaya perawatan.

---

## 13. Definisi Selesai (Definition of Done) MVP

- [ ] Semua kebutuhan FR-01 s.d. FR-12 memenuhi kriteria penerimaan.
- [ ] Lighthouse Mobile ≥ 90 pada semua kategori.
- [ ] Diuji pada minimal: 1 Android (Chrome), 1 iPhone (Safari), 1 desktop (Chrome/Firefox).
- [ ] Tidak ada scroll horizontal pada 320px; target sentuh ≥ 44px.
- [ ] Disclosure afiliasi dan Kebijakan Privasi tayang.
- [ ] Kode promo dan link afiliasi sudah diverifikasi dari dashboard mitra.
- [ ] Semua tautan afiliasi memakai `rel="sponsored noopener noreferrer"`.
- [ ] Event analitik terverifikasi di dashboard.
- [ ] Sitemap dan robots terkirim ke Google Search Console.
- [ ] Domain dan HTTPS aktif; pratinjau bagikan WhatsApp/OG benar.
- [ ] README berisi cara menjalankan, mengganti kode promo, dan deploy.

---

## 14. Rencana Kerja MVP (± 2 minggu)

| Hari | Pekerjaan                                                                                  |
| ---- | ------------------------------------------------------------------------------------------ |
| 1    | Setup Nuxt, TypeScript, Tailwind/Nuxt UI, ESLint, struktur folder, `app.config`, tipe data |
| 2    | Layout: header, footer, navigasi responsif, token desain                                   |
| 3    | Hero + `PromoBox` (salin kode) + `AffiliateLink` + `useTrack`                              |
| 4    | `CountdownTimer` (client-only) + disclosure                                                |
| 5-6  | Data destinasi + `DestinationCard` + filter + grid responsif                               |
| 7    | `HowToBook` + `TipsSection`                                                                |
| 8    | `FaqAccordion` + JSON-LD FAQ                                                               |
| 9    | Sticky CTA mobile + CTA penutup                                                            |
| 10   | SEO (meta, OG, sitemap, robots), optimasi gambar, Kebijakan Privasi                        |
| 11   | Analitik + pengujian event                                                                 |
| 12   | QA lintas perangkat, aksesibilitas, Lighthouse, perbaikan bug                              |
| 13   | Deploy, domain, HTTPS, Search Console                                                      |
| 14   | Verifikasi kode promo/link, soft launch, pantau                                            |

> Bila ingin rilis sebelum momen Nataru, prioritaskan: FR-01 s.d. FR-05, FR-08, FR-09, FR-11, FR-12 lebih dulu; FR-06, FR-07 dan FR-10 lanjutan menyusul.

---

## 15. Checklist Operasional Pasca-Rilis

**Mingguan**

- [ ] Cek kode promo masih valid dan tanggal berlaku benar.
- [ ] Uji sampel tautan afiliasi (tidak rusak/redirect salah).
- [ ] Tinjau laporan klik dan salin kode.

**Bulanan**

- [ ] Tinjau Search Console (kueri, indeks, error).
- [ ] Periksa Core Web Vitals.
- [ ] Perbarui konten musiman (Nataru, libur sekolah, Lebaran, tanggal kembar).
- [ ] Baca ulang syarat program afiliasi untuk perubahan.

---

## 16. Pertanyaan Terbuka dan Asumsi

**Pertanyaan terbuka**

1. Nama merek dan domain final?
2. Styling: **Tailwind murni** atau **Nuxt UI**? (rekomendasi: Nuxt UI bila ingin cepat, Tailwind bila ingin kontrol penuh).
3. Analitik: Plausible/Umami (privasi, berbayar/self-host) atau Google Analytics 4 (gratis)?
4. Hosting: Cloudflare Pages, Netlify, atau Vercel?
5. Apakah ada akses API/data feed mitra, atau hanya tautan afiliasi biasa?
6. Sumber foto destinasi: milik sendiri atau stok gratis?
7. Apakah mitra tambahan (Traveloka, Tiket.com, dll.) akan didaftarkan lebih awal?

**Asumsi**

- Mayoritas trafik berasal dari perangkat seluler di Indonesia.
- Konten berbahasa Indonesia saja pada MVP.
- Satu pengelola konten; perubahan lewat edit berkas dan deploy ulang.
- Syarat program afiliasi memperbolehkan penayangan kode promo dan tautan seperti dijelaskan; **harus diverifikasi** sebelum rilis.

---

## 17. Lampiran

### 17.1 Contoh data destinasi

```ts
// app/data/destinations.ts (cuplikan)
import type { Destination } from '~/types'

export const destinations: Destination[] = [
  {
    slug: 'yogyakarta',
    name: 'Yogyakarta',
    tagline: 'Budaya, kuliner, dan suasana santai',
    categories: ['budaya-sejarah', 'kota', 'sejuk-kuliner'],
    audiences: ['pasangan', 'keluarga'],
    spots: ['Malioboro', 'Keraton Yogyakarta', 'Candi Prambanan', 'Taman Sari'],
    image: {
      src: '/img/yogyakarta.jpg',
      alt: 'Suasana Malioboro, Yogyakarta',
      width: 1200,
      height: 800,
    },
  },
  // Bali, Solo, Jakarta, Bandung, Semarang ...
]
```

### 17.2 Perintah awal

```bash
npx nuxi@latest init hotel-affiliate
cd hotel-affiliate
npm install
npm i -D @nuxt/image @vueuse/nuxt @nuxtjs/seo
# pilih salah satu: @nuxt/ui  ATAU  @nuxtjs/tailwindcss
npm run dev
```

> Nama paket/modul dan versi dapat berubah. Periksa dokumentasi resmi Nuxt sebelum instalasi.

### 17.3 Glosarium

- **CTA**: Call to Action, tombol ajakan bertindak.
- **MVP**: Minimum Viable Product, versi minimum yang sudah bernilai.
- **SSG/Prerender**: halaman dibuat saat build menjadi file statis.
- **SWR/ISR**: strategi cache yang menyajikan data lama sambil memperbarui di latar belakang.
- **Deep link**: tautan langsung ke hasil pencarian/halaman spesifik di situs mitra.
- **LCP/CLS/INP**: metrik Core Web Vitals (kecepatan muat, kestabilan layout, responsivitas).

---

_Dokumen ini hidup. Perbarui versi dan tanggal setiap kali ruang lingkup berubah._
