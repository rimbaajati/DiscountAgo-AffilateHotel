<script setup lang="ts">
import { categories, destinations } from '~/data/destinations'
import { flights } from '~/data/flights'
import { steps } from '~/data/steps'
import { tips } from '~/data/tips'
import type { CategoryId, Destination } from '~/types'

const appConfig = useAppConfig()
const reasons = appConfig.reasons
const { track } = useTrack()
const siteUrl = useRuntimeConfig().public.siteUrl

const alasanHeaderRef = ref<HTMLElement | null>(null)
const alasanHeaderP = useScrollProgress(alasanHeaderRef)
const alasanHeaderStyle = computed(() => {
  const p = clamp01(alasanHeaderP.value / 0.72)
  return {
    opacity: p,
    transform: `translate3d(${((1 - p) * -28).toFixed(1)}px, 0, 0)`,
  }
})

const activeCategory = ref<CategoryId | 'semua'>('semua')
const search = ref('')
const selectedDestination = ref<Destination | null>(null)

const normalized = computed(() => search.value.trim().toLowerCase())

const byCategory = computed(() =>
  activeCategory.value === 'semua'
    ? destinations
    : destinations.filter((d) => d.categories.includes(activeCategory.value as CategoryId)),
)

const filtered = computed(() => {
  const needle = normalized.value
  if (!needle) return byCategory.value
  return byCategory.value.filter((d) =>
    [d.name, d.country, d.tagline, ...d.spots].join(' ').toLowerCase().includes(needle),
  )
})

const domesticDestinations = computed(() => filtered.value.filter((d) => d.region === 'indonesia'))
const internationalDestinations = computed(() =>
  filtered.value.filter((d) => d.region !== 'indonesia'),
)

watch([activeCategory, search], () => {
  if (!normalized.value) return
  track('search_destination', {
    query_length: normalized.value.length,
    results: filtered.value.length,
  })
})

useSeoMeta({
  title: 'DISCOUNTAGO: Hotel Pilihan untuk Liburan Anda',
  description:
    'Kode promo hotel, panduan memesan, dan 67 kota tujuan di Indonesia serta mancanegara. Transaksi selesai di situs mitra.',
  ogTitle: 'DISCOUNTAGO: Hotel Pilihan untuk Liburan Anda',
  ogDescription:
    'Salin kode promo, pilih kota, lalu pesan hotel langsung di situs mitra. Indonesia dan mancanegara.',
  ogType: 'website',
})

useHead({
  link: [{ rel: 'canonical', href: siteUrl + '/' }],
})
</script>

<template>
  <div>
    <HeroSection />

    <!-- Countdown -->
    <section class="bg-white py-5 lg:py-6" aria-labelledby="countdown-title">
      <div class="mx-auto flex max-w-[1320px] flex-col items-center gap-2.5 px-4 lg:px-6">
        <h2
          id="countdown-title"
          class="t-caption font-bold tracking-wider text-ink-muted uppercase"
        >
          {{ appConfig.countdown.label }}
        </h2>
        <CountdownTimer />
      </div>
    </section>

    <!-- Destinasi -->
    <section id="destinasi" class="bg-white py-8 lg:py-10" aria-labelledby="destinasi-title">
      <div class="mx-auto max-w-[1320px] px-4 lg:px-6">
        <div class="max-w-2xl">
          <p
            class="t-caption inline-flex items-center gap-1.5 rounded-pill bg-mint px-3 py-1 font-bold tracking-wide text-accent-text uppercase"
          >
            <AppIcon name="compass" :size="14" />
            Eksplorasi Destinasi
          </p>
          <h2 id="destinasi-title" class="t-h2 mt-2.5 text-navy">Mau menginap di mana?</h2>
          <p class="t-body mt-1.5 text-ink-muted">
            {{ destinations.length }} kota di Indonesia dan mancanegara. Pilih suasana liburan atau
            cari langsung kota tujuan Anda.
          </p>
        </div>

        <div class="mt-5">
          <DestinationFilter
            v-model="activeCategory"
            v-model:query="search"
            :categories="categories"
            :filtered="filtered.length"
            :total="destinations.length"
          />
        </div>

        <p v-if="filtered.length === 0" class="t-body mt-6 text-ink-muted">
          Tidak ada kota yang cocok. Coba kata lain atau pilih "Semua".
        </p>

        <div v-else class="mt-6 space-y-8">
          <ScrollCarousel
            v-if="domesticDestinations.length > 0"
            :items="domesticDestinations"
            label="Destinasi pilihan di Indonesia"
            scroll-direction="left"
          >
            <template #header>
              <h3 class="mb-3 text-[18px] font-bold text-navy lg:text-[20px]">
                Jelajahi pilihan kota di Indonesia
              </h3>
            </template>
            <template #default="{ item }">
              <DestinationCard :destination="item" @select="selectedDestination = $event" />
            </template>
          </ScrollCarousel>

          <ScrollCarousel
            v-if="internationalDestinations.length > 0"
            :items="internationalDestinations"
            label="Destinasi pilihan mancanegara"
            scroll-direction="right"
          >
            <template #header>
              <h3 class="mb-3 text-[18px] font-bold text-navy lg:text-[20px]">
                Temukan tujuan baru di mancanegara
              </h3>
            </template>
            <template #default="{ item }">
              <DestinationCard :destination="item" @select="selectedDestination = $event" />
            </template>
          </ScrollCarousel>
        </div>

        <DestinationLandmarkModal
          :destination="selectedDestination"
          @close="selectedDestination = null"
        />
      </div>
    </section>

    <!-- Tiket pesawat pilihan -->
    <section id="tiket-pesawat" class="bg-white py-8 lg:py-10" aria-labelledby="tiket-title">
      <div class="mx-auto max-w-[1320px] px-4 lg:px-6">
        <ScrollCarousel
          :items="flights"
          item-width="lebar"
          label="Rute tiket pesawat pilihan"
          scroll-direction="left"
        >
          <template #header>
            <div class="mb-4 max-w-2xl">
              <h2 id="tiket-title" class="t-h2 text-navy">Tiket Pesawat Pilihan</h2>
              <p class="t-body mt-1.5 text-ink-muted">
                Rute penerbangan populer dari Jakarta. Cek jadwal dan tarif terbaru langsung di
                situs mitra.
              </p>
            </div>
          </template>
          <template #default="{ item }">
            <FlightTicketCard :route="item" />
          </template>
        </ScrollCarousel>
      </div>
    </section>

    <!-- Cara pesan -->
    <section id="cara-pesan" class="bg-white py-8 lg:py-10" aria-labelledby="cara-title">
      <div class="mx-auto max-w-[1320px] px-4 lg:px-6">
        <HowToBook :steps="steps">
          <template #header>
            <div class="flex flex-wrap items-start justify-between gap-2">
              <div class="max-w-2xl">
                <h2
                  id="cara-title"
                  class="text-[20px] leading-snug font-bold text-navy lg:text-[26px]"
                >
                  Cara pesan dalam 4 langkah
                </h2>
                <p class="t-small mt-0.5 text-ink-muted">
                  Semua transaksi diselesaikan di situs mitra. Kami hanya membantu menemukan
                  pilihan.
                </p>
              </div>
              <p
                class="t-caption inline-flex shrink-0 items-center gap-1.5 rounded-pill border border-white bg-white/80 px-2.5 py-0.5 font-bold tracking-wide text-accent-text uppercase backdrop-blur-sm"
              >
                <AppIcon name="list-checks" :size="13" />
                Panduan Singkat
              </p>
            </div>
          </template>
        </HowToBook>
      </div>
    </section>

    <!-- Tips -->
    <section id="tips" class="bg-white py-8 lg:py-10" aria-labelledby="tips-title">
      <div class="mx-auto max-w-[1320px] px-4 lg:px-6">
        <div class="max-w-2xl">
          <h2 id="tips-title" class="t-h2 text-navy">Tips hemat saat memesan</h2>
          <p class="t-body mt-1.5 text-ink-muted">
            Empat kebiasaan kecil yang sering menghemat lebih banyak.
          </p>
        </div>

        <div class="mt-5">
          <TipsSection :tips="tips" />
        </div>
      </div>
    </section>

    <!-- Mengapa halaman ini & Siap Berangkat dalam 1 latar foto terpadu -->
    <ClosingCta>
      <template #top>
        <section id="alasan" class="scroll-mt-20" aria-labelledby="alasan-title">
          <div class="mx-auto max-w-[1320px] px-4 lg:px-6">
            <div
              ref="alasanHeaderRef"
              class="max-w-2xl will-change-[transform,opacity]"
              :style="alasanHeaderStyle"
            >
              <h2
                id="alasan-title"
                class="t-h2 text-white drop-shadow-[0_2px_10px_rgba(0,0,0,0.45)]"
              >
                Mengapa halaman ini ada
              </h2>
              <p class="t-body mt-1.5 text-white/85 drop-shadow-[0_1px_6px_rgba(0,0,0,0.45)]">
                Tanpa akun, tanpa formulir. Kami hanya merangkum informasi yang biasanya tersebar.
              </p>
            </div>

            <div class="mt-6">
              <WhyUs :reasons="reasons" />
            </div>
          </div>
        </section>
      </template>
    </ClosingCta>
  </div>
</template>
