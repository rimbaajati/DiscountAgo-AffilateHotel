# Afiliasi Hotel

Landing page afiliasi hotel berbahasa Indonesia. Nuxt 4 + TypeScript + Tailwind CSS,
dirender sebagai situs statis (prerender). Mengikuti `PRD.md` (kebutuhan) dan `DESIGN.md`
(sistem visual).

![Pratinjau desktop](docs/preview-desktop.png)

![Pratinjau mobile](docs/preview-mobile.png)

## Status

| Bagian                                           | Status                          |
| ------------------------------------------------ | ------------------------------- |
| Kerangka proyek, token desain, tooling           | selesai                         |
| Beranda hasil desain ulang (DESIGN-bookcabin.md) | selesai                         |
| Halaman kebijakan privasi & kredit gambar        | selesai                         |
| Halaman `/hotel/[kota]`                          | belum                           |
| Analitik aktif (skrip)                           | belum dipasang, `useTrack` siap |

Urutan seksi beranda: bar promo → header → hero foto Keraton Solo → hitung mundur →
destinasi (tab + karosel kartu lengkung) → petak kategori → cara pesan → tips (karosel) →
mengapa halaman ini → FAQ → CTA penutup → footer navy berlengkung.

## Menjalankan

```bash
npm install
cp .env.example .env      # isi NUXT_PUBLIC_SITE_URL
npm run dev               # http://localhost:3000
```

| Perintah                     | Fungsi                     |
| ---------------------------- | -------------------------- |
| `npm run dev`                | Server pengembangan        |
| `npm run build` / `generate` | Build produksi (prerender) |
| `npm run preview`            | Pratinjau hasil build      |
| `npm run typecheck`          | Pemeriksaan TypeScript     |
| `npm run lint` / `format`    | ESLint / Prettier          |

## Sistem desain

Token ada di `app/assets/css/main.css` (Tailwind v4 `@theme`), mengikuti DESIGN.md:

- **Warna**: accent `#FF7A1A` (aksen), accent-text `#C2410C` (teks tautan), ink `#1F2937`,
  surface `#FFF7ED`, pastel peach/mint/sky/lemon, navy `#0B1F3A` untuk footer & CTA penutup.
- **Tipografi**: Plus Jakarta Sans (self-host via `@fontsource-variable`), skala
  `.t-display` 32/52, `.t-h2` 24/36, `.t-h3` 18/22, `.t-body` 16/17, `.t-code` 28/36.
- **Bentuk**: radius 8/12/16/pill, shadow card & raised, jarak 4/8/12/16/24/32/48/64/96.
- **Interaksi**: header sticky + progress bar scroll, hover elevasi kartu, filter chip,
  FAQ accordion, _reveal_ bertahap, sticky CTA mobile, back-to-top. Semua gerak mati saat
  `prefers-reduced-motion`.

## Struktur

```
app/
├─ app.vue                 # NuxtLayout + NuxtPage
├─ app.config.ts           # kop hero, kode promo, menu, pintasan, alasan, footer
├─ assets/css/main.css     # token + skala tipografi + utilitas (rounded-arch, fog)
├─ components/
│  ├─ HeroSection.vue      # foto LCP + overlay + pintasan bulat + PromoBox
│  ├─ PromoBox.vue         # pil: kode, kota, berlaku sampai, Cari Hotel
│  ├─ DestinationFilter.vue, DestinationCard.vue (varian arch/kardus)
│  ├─ CategoryTiles.vue, WhyUs.vue, ClosingCta.vue
│  ├─ HowToBook.vue, TipsSection.vue, FaqAccordion.vue
│  ├─ ui/ScrollCarousel.vue (generic, scroll-snap + panah desktop)
│  ├─ AppIcon.vue, AffiliateLink.vue, AffiliateDisclosure.vue, CountdownTimer.vue, BackToTop.vue
│  └─ layout/ (PromoBar, SiteHeader, SiteFooter, StickyCta)
├─ composables/            # useTrack, useAffiliateUrl, useCountdown, useReveal
├─ data/                   # destinations (+categories), faq, steps, tips, imageCredits
├─ layouts/default.vue
├─ pages/                  # index.vue, kebijakan-privasi.vue, kredit-gambar.vue
└─ types/index.ts
docs/                      # pratinjau, skrip FigCraft, kredit gambar
public/img/                # hero Keraton Solo (desktop + potret mobile) + 67 foto kota
```

## Latar hero

`public/img/hero-keraton-solo.jpg` (1600 px, lintang) dan `hero-keraton-solo-mobile.jpg`
(1080×1350, potret 4:5) berasal dari foto Keraton Kasunanan Surakarta di Wikimedia Commons
(CC BY-SA 4.0). Sumber tercatat di `app/data/imageCredits.ts`. Ganti keduanya bila memakai foto
sendiri, lalu perbarui `hero.image` di `app/app.config.ts`.

## Mengubah promo

Semua di `app/app.config.ts`: `promo.code`, `promo.baseUrl`, `promo.validUntil`,
`countdown.target`. Tidak ada kode promo yang ditulis di komponen (FR-12), dan tautan
afiliasi hanya dibangun lewat `useAffiliateUrl`.

> Kode promo saat ini `DISCOUNTAGO`; `promo.baseUrl` masih **contoh**
> (`https://example.com/affiliate`) dan harus diganti dengan tautan final dari dashboard afiliasi.

## Katalog kota

**67 kota**: 33 di Indonesia (semua pulau besar, dari Banda Aceh sampai Jayapura) dan 34 di
mancanegara (Asia, Eropa, Amerika, Afrika, Oseania). Data di `app/data/destinations.ts`,
satu objek per kota: `slug, name, country, region, tagline, spots[], image`.

Filter di beranda: **tab wilayah** (Semua/Indonesia/Asia/Eropa/Amerika/Afrika/Oseania) plus
**kotak pencarian** yang cocok pada nama kota, negara, tagline, dan nama tempat.

Menambah kota: tambahkan objek baru di array `destinations`, taruh foto `public/img/<slug>.jpg`
(rasio 3:2, lebar 800 px), lalu catat sumbernya di `app/data/imageCredits.ts`.

## Gambar

68 foto dari **Wikimedia Commons** (CC BY-SA / CC BY), semuanya diunduh lokal — tanpa hotlink.
Hero 1800 px, kartu 800 px, total ±5 MB. Sumber, pemilik, dan lisensi tercatat di
`app/data/imageCredits.ts`, ditampilkan di `/kredit-gambar`, dan diarsipkan di
`docs/image-credits.json`.

> Catatan: pemilihan foto dilakukan otomatis berdasarkan judul berkas dan lisensi di Commons.
> Sebelum rilis produksi, tinjau sekali secara visual — beberapa kota kecil bisa dapat foto yang
> kurang representatif.

## Aset yang perlu diganti

- `public/og-default.jpg` (1200×630) — belum ada.
- Domain `contoh-domain.com` dan email di footer.

## Deploy

Hosting statis (Cloudflare Pages / Netlify / Vercel):

- Build: `npm run generate`
- Output: `.output/public`
- Env: `NUXT_PUBLIC_SITE_URL` (wajib), `NUXT_PUBLIC_ANALYTICS_*` (opsional)
