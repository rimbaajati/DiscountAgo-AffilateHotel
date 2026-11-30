<script setup lang="ts">
import { categories, destinations } from '~/data/destinations'
import { faqs } from '~/data/faq'
import { steps } from '~/data/steps'
import { tips } from '~/data/tips'
import type { CategoryId } from '~/types'

const appConfig = useAppConfig()
const { track } = useTrack()
const siteUrl = useRuntimeConfig().public.siteUrl

const activeCategory = ref<CategoryId | 'semua'>('semua')
const search = ref('')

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

function selectCategory(id: CategoryId) {
  activeCategory.value = id
  track('filter_change', { category: id })
  document.getElementById('destinasi')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

useSeoMeta({
  title: 'Afiliasi Hotel: Hotel Pilihan untuk Liburan Anda',
  description:
    'Kode promo hotel, panduan memesan, dan 67 kota tujuan di Indonesia serta mancanegara. Transaksi selesai di situs mitra.',
  ogTitle: 'Afiliasi Hotel: Hotel Pilihan untuk Liburan Anda',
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
    <section class="bg-white py-8 lg:py-10" aria-labelledby="countdown-title">
      <div class="mx-auto flex max-w-[1200px] flex-col items-center gap-3 px-4 lg:px-6">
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
    <section id="destinasi" class="bg-white py-12 lg:py-16" aria-labelledby="destinasi-title">
      <div class="mx-auto max-w-[1200px] px-4 lg:px-6">
        <div class="max-w-2xl">
          <h2 id="destinasi-title" class="t-h2 text-navy">Mau menginap di mana?</h2>
          <p class="t-body mt-2 text-ink-muted">
            {{ destinations.length }} kota di Indonesia dan mancanegara. Pilih kategori, atau cari
            langsung nama kotanya.
          </p>
        </div>

        <div class="mt-6">
          <DestinationFilter
            v-model="activeCategory"
            v-model:query="search"
            :categories="categories"
            :filtered="filtered.length"
            :total="destinations.length"
          />
        </div>

        <p v-if="filtered.length === 0" class="t-body mt-8 text-ink-muted">
          Tidak ada kota yang cocok. Coba kata lain atau pilih "Semua".
        </p>

        <div v-else class="mt-8 space-y-10">
          <div v-if="domesticDestinations.length > 0">
            <h3 class="mb-4 text-[18px] font-bold text-navy lg:text-[20px]">
              Jelajahi pilihan kota di Indonesia
            </h3>
            <ScrollCarousel :items="domesticDestinations" label="Destinasi pilihan di Indonesia">
              <template #default="{ item }">
                <DestinationCard :destination="item" />
              </template>
            </ScrollCarousel>
          </div>

          <div v-if="internationalDestinations.length > 0">
            <h3 class="mb-4 text-[18px] font-bold text-navy lg:text-[20px]">
              Temukan tujuan baru di mancanegara
            </h3>
            <ScrollCarousel
              :items="internationalDestinations"
              label="Destinasi pilihan mancanegara"
            >
              <template #default="{ item }">
                <DestinationCard :destination="item" />
              </template>
            </ScrollCarousel>
          </div>
        </div>
      </div>
    </section>

    <!-- Petak kategori -->
    <section class="bg-surface py-12 lg:py-16" aria-labelledby="kategori-title">
      <div class="mx-auto max-w-[1200px] px-4 lg:px-6">
        <div class="max-w-2xl">
          <h2 id="kategori-title" class="t-h2 text-navy">Pilih suasana liburan</h2>
          <p class="t-body mt-2 text-ink-muted">
            Empat kategori untuk mempersempit pilihan sebelum melihat daftar kota.
          </p>
        </div>

        <div class="mt-6">
          <CategoryTiles :categories="categories" @select="selectCategory" />
        </div>
      </div>
    </section>

    <!-- Cara pesan -->
    <section id="cara-pesan" class="bg-white py-12 lg:py-16" aria-labelledby="cara-title">
      <div class="mx-auto max-w-[1200px] px-4 lg:px-6">
        <div class="max-w-2xl">
          <h2 id="cara-title" class="t-h2 text-navy">Cara pesan dalam 4 langkah</h2>
          <p class="t-body mt-2 text-ink-muted">
            Semua transaksi diselesaikan di situs mitra. Kami hanya membantu menemukan pilihan.
          </p>
        </div>

        <div class="mt-8 lg:mt-10">
          <HowToBook :steps="steps" />
        </div>
      </div>
    </section>

    <!-- Tips -->
    <section id="tips" class="bg-mint py-12 lg:py-16" aria-labelledby="tips-title">
      <div class="mx-auto max-w-[1200px] px-4 lg:px-6">
        <div class="max-w-2xl">
          <h2 id="tips-title" class="t-h2 text-navy">Tips hemat saat memesan</h2>
          <p class="t-body mt-2 text-ink-muted">
            Empat kebiasaan kecil yang sering menghemat lebih banyak.
          </p>
        </div>

        <div class="mt-6">
          <TipsSection :tips="tips" />
        </div>
      </div>
    </section>

    <!-- Mengapa halaman ini -->
    <section class="bg-white py-12 lg:py-16" aria-labelledby="alasan-title">
      <div class="mx-auto max-w-[1200px] px-4 lg:px-6">
        <div class="max-w-2xl">
          <h2 id="alasan-title" class="t-h2 text-navy">Mengapa halaman ini ada</h2>
          <p class="t-body mt-2 text-ink-muted">
            Tanpa akun, tanpa formulir. Kami hanya merangkum informasi yang biasanya tersebar.
          </p>
        </div>

        <div class="mt-6">
          <WhyUs :reasons="appConfig.reasons" />
        </div>
      </div>
    </section>

    <!-- FAQ -->
    <section id="faq" class="bg-surface py-12 lg:py-16" aria-labelledby="faq-title">
      <div class="mx-auto max-w-3xl px-4 lg:px-6">
        <h2 id="faq-title" class="t-h2 text-navy">Pertanyaan yang sering muncul</h2>
        <p class="t-body mt-2 text-ink-muted">Hal-hal yang perlu Anda tahu sebelum memesan.</p>

        <div class="mt-6 rounded-md bg-white px-5 shadow-card">
          <FaqAccordion :items="faqs" />
        </div>
      </div>
    </section>

    <div class="bg-surface pt-12">
      <ClosingCta />
    </div>
  </div>
</template>
