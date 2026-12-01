<script setup lang="ts">
const appConfig = useAppConfig()
const year = new Date().getFullYear()
const { buildAffiliateUrl } = useAffiliateUrl()
const { track } = useTrack()

const affiliateHref = computed(() => buildAffiliateUrl())

function onFooterCtaClick() {
  track('cta_click_affiliate', {
    placement: 'footer',
    destination: 'semua',
    label: 'Gunakan Kode Promo',
  })
}
</script>

<template>
  <footer class="relative overflow-hidden bg-[#082f68] text-white">
    <!-- Aksen cincin melengkung halus di sisi kanan bawah seperti di referensi -->
    <div
      class="pointer-events-none absolute -right-24 -bottom-24 hidden size-[340px] rounded-full border-[28px] border-white/[0.06] sm:block"
      aria-hidden="true"
    />

    <div
      class="relative mx-auto max-w-[1320px] px-4 pt-10 pb-24 sm:pb-20 lg:px-6 lg:pt-14 lg:pb-10"
    >
      <div class="grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
        <!-- Kolom 1: Tentang DISCOUNTAGO -->
        <div>
          <h2 class="t-body font-bold text-white">Tentang {{ appConfig.site.wordmark }}</h2>
          <ul class="mt-4 space-y-2.5">
            <li>
              <a href="/#hero" class="t-small text-white/85 transition-colors hover:text-white">
                Kode Promo
              </a>
            </li>
            <li>
              <a
                href="/#destinasi"
                class="t-small text-white/85 transition-colors hover:text-white"
              >
                Destinasi Pilihan
              </a>
            </li>
            <li>
              <a
                href="/#tiket-pesawat"
                class="t-small text-white/85 transition-colors hover:text-white"
              >
                Tiket Pesawat
              </a>
            </li>
            <li>
              <a
                href="/#cara-pesan"
                class="t-small text-white/85 transition-colors hover:text-white"
              >
                Cara Pesan
              </a>
            </li>
            <li>
              <a
                href="/kredit-gambar"
                class="t-small text-white/85 transition-colors hover:text-white"
              >
                Informasi Lainnya
              </a>
            </li>
          </ul>
        </div>

        <!-- Kolom 2: Panduan & Informasi -->
        <div>
          <h2 class="t-body font-bold text-white">Panduan &amp; Informasi</h2>
          <ul class="mt-4 space-y-2.5">
            <li>
              <a href="/#tips" class="t-small text-white/85 transition-colors hover:text-white">
                Tips Hemat
              </a>
            </li>
            <li>
              <a
                href="/#cara-pesan"
                class="t-small text-white/85 transition-colors hover:text-white"
              >
                Cara Memakai Kode
              </a>
            </li>
            <li>
              <a href="/#hero" class="t-small text-white/85 transition-colors hover:text-white">
                Syarat Promo Mitra
              </a>
            </li>
            <li>
              <a href="/#alasan" class="t-small text-white/85 transition-colors hover:text-white">
                Tentang Halaman Ini
              </a>
            </li>
            <li>
              <a
                href="/kebijakan-privasi"
                class="t-small text-white/85 transition-colors hover:text-white"
              >
                Kebijakan Data
              </a>
            </li>
          </ul>
        </div>

        <!-- Kolom 3: Hubungi Kami & Partner Pembayaran -->
        <div class="space-y-6">
          <div>
            <h2 class="t-body font-bold text-white">Hubungi Kami</h2>
            <ul class="mt-4 space-y-2">
              <li>
                <a
                  :href="'mailto:' + appConfig.footer.email"
                  class="t-small text-white/85 transition-colors hover:text-white"
                >
                  Cara Menghubungi Kami
                </a>
              </li>
              <li>
                <p class="t-caption text-white/70">{{ appConfig.footer.email }}</p>
              </li>
            </ul>
          </div>

          <div>
            <h2 class="t-body font-bold text-white">Partner Pembayaran</h2>
            <p class="t-caption mt-1.5 text-white/70">Diproses di situs resmi mitra</p>
            <div class="mt-3 flex items-center gap-2.5">
              <!-- Badge VISA -->
              <span
                class="inline-flex h-9 w-14 items-center justify-center rounded-sm bg-white px-2 shadow-card"
                aria-label="Visa"
              >
                <svg viewBox="0 0 60 20" class="h-4 w-auto" aria-hidden="true">
                  <text
                    x="30"
                    y="16"
                    text-anchor="middle"
                    fill="#1434CB"
                    font-family="sans-serif"
                    font-size="16"
                    font-weight="900"
                    font-style="italic"
                    letter-spacing="0.5"
                  >
                    VISA
                  </text>
                </svg>
              </span>
              <!-- Badge Mastercard -->
              <span
                class="inline-flex h-9 w-14 items-center justify-center rounded-sm bg-white px-2 shadow-card"
                aria-label="Mastercard"
              >
                <svg viewBox="0 0 40 24" class="h-5 w-auto" aria-hidden="true">
                  <circle cx="14" cy="12" r="9" fill="#EB001B" />
                  <circle cx="26" cy="12" r="9" fill="#F79E1B" fill-opacity="0.9" />
                </svg>
              </span>
            </div>
          </div>
        </div>

        <!-- Kolom 4: Akses Cepat & Temukan Kami -->
        <div class="space-y-6">
          <div>
            <h2 class="t-body font-bold text-white">Akses Cepat</h2>
            <div class="mt-4 flex max-w-[200px] flex-col gap-2.5">
              <a
                :href="affiliateHref"
                target="_blank"
                rel="sponsored noopener noreferrer"
                class="flex items-center gap-2.5 rounded-sm border border-white/25 bg-black/55 px-3 py-2 text-left transition-colors hover:bg-black/75"
                @click="onFooterCtaClick"
              >
                <span
                  class="flex size-7 shrink-0 items-center justify-center rounded-full bg-accent text-white"
                >
                  <AppIcon name="ticket" :size="15" />
                </span>
                <span class="leading-tight">
                  <span class="block text-[10px] text-white/75">Gunakan Kode Promo</span>
                  <span class="block text-[13px] font-bold text-white">{{
                    appConfig.promo.code
                  }}</span>
                </span>
              </a>

              <a
                href="/#destinasi"
                class="flex items-center gap-2.5 rounded-sm border border-white/25 bg-black/55 px-3 py-2 text-left transition-colors hover:bg-black/75"
              >
                <span
                  class="flex size-7 shrink-0 items-center justify-center rounded-full bg-secondary text-white"
                >
                  <AppIcon name="hotel" :size="15" />
                </span>
                <span class="leading-tight">
                  <span class="block text-[10px] text-white/75">Cari Penginapan</span>
                  <span class="block text-[13px] font-bold text-white">Pilihan Kota</span>
                </span>
              </a>

              <a
                href="/#tiket-pesawat"
                class="flex items-center gap-2.5 rounded-sm border border-white/25 bg-black/55 px-3 py-2 text-left transition-colors hover:bg-black/75"
              >
                <span
                  class="flex size-7 shrink-0 items-center justify-center rounded-full bg-[#15803d] text-white"
                >
                  <AppIcon name="compass" :size="15" />
                </span>
                <span class="leading-tight">
                  <span class="block text-[10px] text-white/75">Rute Populer</span>
                  <span class="block text-[13px] font-bold text-white">Tiket Pesawat</span>
                </span>
              </a>
            </div>
          </div>

          <div>
            <h2 class="t-body font-bold text-white">Temukan Kami</h2>
            <div class="mt-3 flex items-center gap-4 text-white/90">
              <a
                href="/#hero"
                aria-label="Promo utama"
                class="transition-colors hover:text-highlight"
              >
                <AppIcon name="sparkles" :size="18" />
              </a>
              <a
                href="/#destinasi"
                aria-label="Destinasi wisata"
                class="transition-colors hover:text-highlight"
              >
                <AppIcon name="map-pin" :size="18" />
              </a>
              <a
                href="/#cara-pesan"
                aria-label="Cara memesan"
                class="transition-colors hover:text-highlight"
              >
                <AppIcon name="list-checks" :size="18" />
              </a>
              <a
                href="/#tips"
                aria-label="Tips hemat"
                class="transition-colors hover:text-highlight"
              >
                <AppIcon name="piggy-bank" :size="18" />
              </a>
              <a
                href="/#alasan"
                aria-label="Mengapa halaman ini ada"
                class="transition-colors hover:text-highlight"
              >
                <AppIcon name="shield" :size="18" />
              </a>
            </div>
          </div>
        </div>
      </div>

      <!-- Baris bawah dipisah garis tipis seperti di referensi -->
      <div
        class="mt-12 flex flex-col gap-3 border-t border-white/15 pt-6 sm:flex-row sm:items-center sm:justify-between"
      >
        <p class="t-caption text-white/80">
          © Copyright by {{ appConfig.site.wordmark }} {{ year }}, All Rights Reserved.
          {{ appConfig.disclosure.notOfficial }}
        </p>
        <div class="flex shrink-0 items-center gap-6">
          <a
            href="/kredit-gambar"
            class="t-caption text-white/85 transition-colors hover:text-white"
          >
            Kredit Gambar
          </a>
          <a
            href="/kebijakan-privasi"
            class="t-caption text-white/85 transition-colors hover:text-white"
          >
            Kebijakan Privasi
          </a>
        </div>
      </div>
    </div>
  </footer>
</template>
