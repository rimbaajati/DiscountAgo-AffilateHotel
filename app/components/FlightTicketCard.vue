<script setup lang="ts">
import type { FlightRoute } from '~/types'

const props = defineProps<{ route: FlightRoute }>()

const { promo, flightPromo } = useAffiliateUrl()
const { trackAffiliateClick, trackPromoCopy } = useTrack()

const copied = ref(false)
let copyTimeout: ReturnType<typeof setTimeout> | undefined

onBeforeUnmount(() => clearTimeout(copyTimeout))

const flightCode = computed(() => flightPromo.code)
const href = computed(() => flightPromo.baseUrl || promo.baseUrl)
const routeTitle = computed(() => `${props.route.origin} ke ${props.route.destination}`)

async function copyFlightCode() {
  try {
    await navigator.clipboard.writeText(flightCode.value)
  } catch {
    const el = document.createElement('textarea')
    el.value = flightCode.value
    el.setAttribute('readonly', '')
    el.style.position = 'absolute'
    el.style.left = '-9999px'
    document.body.appendChild(el)
    el.select()
    document.execCommand('copy')
    document.body.removeChild(el)
  }
  copied.value = true
  trackPromoCopy(flightCode.value, 'kartu')
  clearTimeout(copyTimeout)
  copyTimeout = setTimeout(() => (copied.value = false), 3000)
}

function onBookClick() {
  void copyFlightCode()
  trackAffiliateClick('kartu', props.route.slug, 'Pesan tiket pesawat ' + routeTitle.value)
}
</script>

<template>
  <article
    class="group flex h-full flex-col overflow-hidden rounded-lg border border-line/80 bg-white shadow-card transition-shadow duration-200 [touch-action:pan-x_pan-y] hover:shadow-raised"
  >
    <div class="aspect-16/10 w-full overflow-hidden bg-surface">
      <img
        :src="route.image.src"
        :alt="route.image.alt"
        :width="route.image.width"
        :height="route.image.height"
        loading="lazy"
        decoding="async"
        draggable="false"
        referrerpolicy="no-referrer"
        class="size-full object-cover transition-transform duration-250 ease-out group-hover:scale-105"
      />
    </div>

    <div class="flex flex-1 flex-col p-4">
      <p class="text-[12px] font-medium text-ink-muted">{{ route.country }}</p>
      <h3 class="mt-0.5 text-[17px] font-bold leading-snug text-navy lg:text-[18px]">
        {{ routeTitle }}
      </h3>
      <p class="mt-1 text-[13px] text-ink-muted">{{ route.subtitle }}</p>

      <div
        class="mt-auto flex flex-col items-stretch gap-2.5 pt-4 sm:flex-row sm:items-end sm:justify-between sm:gap-2"
      >
        <div class="min-w-0">
          <span class="block text-[11px] font-medium text-ink-muted">
            {{ copied ? 'Tinggal tempel di Agoda' : 'Kode promo tiket' }}
          </span>
          <button
            type="button"
            class="inline-flex max-w-full items-center gap-1.5 text-[14px] font-bold tracking-wide transition-colors hover:underline"
            :class="copied ? 'text-success' : 'text-[#c2410c]'"
            :aria-label="'Salin kode promo ' + flightCode"
            @click="copyFlightCode"
          >
            <span>{{ copied ? 'Tersalin!' : flightCode }}</span>
            <AppIcon :name="copied ? 'check' : 'copy'" :size="13" class="shrink-0" />
          </button>
        </div>

        <a
          :href="href"
          target="_blank"
          rel="sponsored noopener noreferrer"
          :aria-label="'Pesan tiket pesawat ' + routeTitle + ' di situs mitra'"
          class="inline-flex min-h-11 w-full shrink-0 items-center justify-center rounded-pill bg-[#4B9892] px-4 text-[13.5px] font-bold whitespace-nowrap text-white transition-colors duration-150 hover:bg-[#9a3412] active:bg-[#7c2d12] sm:w-auto sm:px-4"
          @click="onBookClick"
        >
          Pesan Sekarang
        </a>
      </div>
    </div>
  </article>
</template>
