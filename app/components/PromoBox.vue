<script setup lang="ts">
import { destinations } from '~/data/destinations'
import type { Destination } from '~/types'

const { promo, buildAffiliateUrl } = useAffiliateUrl()
const { trackAffiliateClick, trackPromoCopy } = useTrack()

const copied = ref(false)
const citySlug = ref('semua')
let timeout: ReturnType<typeof setTimeout> | undefined
let blinkTimeout: ReturnType<typeof setTimeout> | undefined
const blink = ref(false)

const isExpired = computed(
  () => !!promo.validUntil && new Date(promo.validUntil).getTime() < Date.now(),
)

const validUntilLabel = computed(() =>
  promo.validUntil
    ? new Intl.DateTimeFormat('id-ID', { day: 'numeric', month: 'long', year: 'numeric' }).format(
        new Date(promo.validUntil),
      )
    : '',
)

const selectedCity = computed<Destination | null>(
  () => destinations.find((d) => d.slug === citySlug.value) ?? null,
)

const href = computed(() => buildAffiliateUrl(selectedCity.value))

onMounted(() => {
  blinkTimeout = setTimeout(() => {
    blink.value = true
    setTimeout(() => (blink.value = false), 700)
  }, 1500)
})

onBeforeUnmount(() => {
  clearTimeout(timeout)
  clearTimeout(blinkTimeout)
})

async function copy() {
  try {
    await navigator.clipboard.writeText(promo.code)
  } catch {
    const el = document.createElement('textarea')
    el.value = promo.code
    el.setAttribute('readonly', '')
    el.style.position = 'absolute'
    el.style.left = '-9999px'
    document.body.appendChild(el)
    el.select()
    document.execCommand('copy')
    document.body.removeChild(el)
  }
  copied.value = true
  trackPromoCopy(promo.code, 'promo_box')
  clearTimeout(timeout)
  timeout = setTimeout(() => (copied.value = false), 2000)
}

function onGo() {
  trackAffiliateClick('hero', citySlug.value, 'Cari Hotel')
}
</script>

<template>
  <div
    class="mx-auto w-full rounded-[24px] border border-line bg-white/95 p-4 shadow-raised backdrop-blur lg:rounded-pill lg:p-2.5 lg:pl-6"
    role="group"
    aria-labelledby="promo-title"
  >
    <h2 id="promo-title" class="sr-only">Kode promo dan pencarian hotel</h2>

    <div class="flex flex-col gap-3 lg:flex-row lg:items-center lg:gap-2">
      <!-- 1. Kode promo -->
      <div
        class="flex items-center justify-between gap-2 rounded-md bg-surface px-4 py-2 lg:min-w-[260px] lg:bg-transparent lg:px-0"
      >
        <div class="text-left">
          <p id="kode-label" class="t-caption text-ink-muted">Kode Promo</p>
          <p
            class="t-h3 tabular-nums tracking-[0.1em]"
            :class="isExpired ? 'text-ink-muted line-through' : 'text-ink'"
            :aria-describedby="'kode-label'"
          >
            {{ promo.code }}
          </p>
        </div>
        <button
          type="button"
          class="t-small inline-flex min-h-11 items-center gap-1.5 rounded-pill border border-accent px-3 font-bold text-accent-text transition-colors duration-150 hover:bg-surface"
          :class="[
            copied ? 'border-success text-success' : '',
            blink ? 'animate-[tap-blink_0.6s_var(--ease-out)_1]' : '',
          ]"
          :disabled="isExpired"
          :aria-label="copied ? 'Kode tersalin' : 'Salin kode promo ' + promo.code"
          @click="copy"
        >
          <AppIcon :name="copied ? 'check' : 'copy'" :size="16" />
          {{ copied ? 'Tersalin' : 'Salin Kode' }}
        </button>
      </div>

      <!-- 2. Kota tujuan -->
      <div
        class="flex items-center gap-2 rounded-md bg-surface px-4 py-2 lg:flex-1 lg:bg-transparent lg:px-0"
      >
        <div class="w-full text-left">
          <label for="kota-promo" class="t-caption text-ink-muted">Kota Tujuan</label>
          <select
            id="kota-promo"
            v-model="citySlug"
            class="t-small w-full appearance-none bg-transparent font-semibold text-ink focus:outline-none"
          >
            <option value="semua">Semua kota</option>
            <option v-for="d in destinations" :key="d.slug" :value="d.slug">
              {{ d.name }}, {{ d.country }}
            </option>
          </select>
        </div>
        <AppIcon name="chevron-up" :size="16" class="shrink-0 rotate-180 text-ink-muted" />
      </div>

      <!-- 3. Berlaku sampai -->
      <div
        v-if="validUntilLabel"
        class="rounded-md bg-surface px-4 py-2 text-left lg:bg-transparent lg:px-0"
      >
        <p class="t-caption text-ink-muted">Berlaku sampai</p>
        <p class="t-small font-semibold text-ink">{{ validUntilLabel }}</p>
      </div>

      <!-- Tombol utama -->
      <a
        :href="href"
        target="_blank"
        rel="sponsored noopener noreferrer"
        class="t-body inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-pill bg-accent px-6 font-bold text-white shadow-card transition-colors duration-150 hover:bg-accent-hover active:bg-accent-pressed lg:w-auto"
        :class="isExpired ? 'pointer-events-none opacity-50' : ''"
        @click="onGo"
      >
        <AppIcon name="search" :size="18" :stroke-width="2.25" />
        Cari Hotel
      </a>
    </div>

    <p v-if="isExpired" class="t-caption mt-3 rounded-sm bg-warning px-3 py-2 text-ink lg:sr-only">
      Promo berakhir.
    </p>
    <p class="sr-only" aria-live="polite">{{ copied ? 'Kode promo tersalin ke clipboard' : '' }}</p>
  </div>
</template>

<style>
@keyframes tap-blink {
  50% {
    transform: scale(1.04);
  }
}
</style>
