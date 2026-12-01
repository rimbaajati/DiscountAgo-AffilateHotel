<script setup lang="ts">
import type { Tip } from '~/types'

const props = defineProps<{ tips: Tip[] }>()

const { promo, buildAffiliateUrl } = useAffiliateUrl()
const { trackAffiliateClick, trackPromoCopy } = useTrack()

const checkedIds = ref<string[]>([])
const copied = ref(false)
let copyTimeout: ReturnType<typeof setTimeout> | undefined

onBeforeUnmount(() => {
  clearTimeout(copyTimeout)
})

const affiliateHref = computed(() => buildAffiliateUrl())

const checkedCount = computed(() => checkedIds.value.length)
const progressPct = computed(() =>
  props.tips.length > 0 ? Math.round((checkedCount.value / props.tips.length) * 100) : 0,
)
const allChecked = computed(() => props.tips.length > 0 && checkedCount.value === props.tips.length)

function isChecked(id: string) {
  return checkedIds.value.includes(id)
}

function toggleTip(id: string) {
  if (isChecked(id)) {
    checkedIds.value = checkedIds.value.filter((item) => item !== id)
    return
  }
  checkedIds.value = [...checkedIds.value, id]
}

async function copyCode() {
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
  trackPromoCopy(promo.code, 'kartu')
  clearTimeout(copyTimeout)
  copyTimeout = setTimeout(() => (copied.value = false), 2000)
}

function onPartnerGo() {
  trackAffiliateClick('kartu', 'semua', 'Cek Harga di Mitra')
}

const tipLabels: Record<string, string> = {
  'pesan-awal': 'Waktu Pesan',
  'fleksibel-tanggal': 'Pilih Tanggal',
  'pembatalan-gratis': 'Fleksibilitas',
  'ulasan-terbaru': 'Kualitas Kamar',
}

function getTipLabel(id: string): string {
  return tipLabels[id] ?? 'Tips Hemat'
}
</script>

<template>
  <div
    class="relative overflow-hidden rounded-[24px] border border-[#134e4a]/40 bg-linear-to-br from-[#062328] via-[#0a363c] to-[#0f4c4c] p-3.5 shadow-raised sm:rounded-[28px] sm:p-6 lg:p-7"
  >
    <!-- Aksen cincin geometris lembut di balik panel kaca gelap agar efek frosted refraction menonjol -->
    <div
      class="pointer-events-none absolute -top-20 -left-16 size-72 rounded-full border-[22px] border-white/10 bg-[#2dd4bf]/15"
      aria-hidden="true"
    />
    <div
      class="pointer-events-none absolute right-6 -bottom-24 size-80 rounded-full border-[24px] border-white/10 bg-[#ffc93c]/10"
      aria-hidden="true"
    />

    <div class="relative grid gap-5 lg:grid-cols-[1.25fr_0.95fr] lg:items-stretch lg:gap-6">
      <!-- Kiri: 4 kartu tips tersusun vertikal (stack horizontal, beda dari grid 2x2 Cara Pesan) -->
      <div class="flex flex-col justify-between gap-3">
        <button
          v-for="(tip, i) in tips"
          :key="tip.id"
          type="button"
          :aria-pressed="isChecked(tip.id)"
          class="group flex w-full items-start gap-4 rounded-[18px] border p-4 text-left shadow-[0_8px_24px_rgba(0,0,0,0.22),inset_0_1px_0_rgba(255,255,255,0.22)] backdrop-blur-xl transition-all duration-200 hover:bg-white/16 sm:items-center sm:p-4.5"
          :class="
            isChecked(tip.id) ? 'border-[#5eead4]/60 bg-white/18' : 'border-white/20 bg-white/10'
          "
          @click="toggleTip(tip.id)"
        >
          <span
            class="flex size-11 shrink-0 items-center justify-center rounded-xl border border-white/25 bg-white/15 text-[#5eead4] shadow-[inset_0_1px_0_rgba(255,255,255,0.25)] backdrop-blur-md"
          >
            <AppIcon :name="tip.icon ?? 'sparkles'" :size="20" />
          </span>

          <div class="min-w-0 flex-1">
            <div class="flex flex-wrap items-center justify-between gap-2">
              <span class="text-[11px] font-bold tracking-wider text-[#5eead4] uppercase">
                0{{ i + 1 }} · {{ getTipLabel(tip.id) }}
              </span>
              <span
                class="inline-flex items-center gap-1 rounded-pill border px-2 py-0.5 text-[11px] font-semibold sm:hidden"
                :class="
                  isChecked(tip.id)
                    ? 'border-[#5eead4]/50 bg-[#2dd4bf]/25 text-[#99f6e4]'
                    : 'border-white/25 bg-white/10 text-white/80'
                "
              >
                <AppIcon
                  :name="isChecked(tip.id) ? 'check' : 'plus'"
                  :size="11"
                  :stroke-width="2.5"
                />
                {{ isChecked(tip.id) ? 'Dicek' : 'Tandai' }}
              </span>
            </div>
            <h3 class="t-body mt-0.5 font-bold text-white">{{ tip.title }}</h3>
            <p class="t-small mt-1 text-white/80">{{ tip.description }}</p>
          </div>

          <span
            class="mt-1 hidden shrink-0 items-center gap-1.5 rounded-pill border px-3 py-1 text-[12px] font-semibold backdrop-blur-md sm:mt-0 sm:inline-flex"
            :class="
              isChecked(tip.id)
                ? 'border-[#5eead4]/50 bg-[#2dd4bf]/25 text-[#99f6e4]'
                : 'border-white/25 bg-white/10 text-white/85'
            "
          >
            <AppIcon :name="isChecked(tip.id) ? 'check' : 'plus'" :size="13" :stroke-width="2.5" />
            {{ isChecked(tip.id) ? 'Dicek' : 'Tandai' }}
          </span>
        </button>
      </div>

      <!-- Kanan: Ringkasan checklist interaktif & promo cepat bergaya dark glass -->
      <div
        class="flex flex-col justify-between rounded-[22px] border border-white/25 bg-white/12 p-5 shadow-[0_14px_36px_rgba(0,0,0,0.26),inset_0_1px_0_rgba(255,255,255,0.28)] backdrop-blur-xl lg:p-6"
      >
        <div>
          <div class="flex items-center justify-between gap-3">
            <span
              class="t-caption inline-flex items-center gap-1.5 rounded-pill border border-white/25 bg-white/15 px-3 py-1 font-bold tracking-wide text-[#5eead4] uppercase backdrop-blur-md"
            >
              <AppIcon name="list-checks" :size="14" />
              Checklist Hemat
            </span>

            <span
              class="t-caption rounded-pill border px-3 py-1 font-bold tabular-nums backdrop-blur-md transition-colors duration-200"
              :class="
                allChecked
                  ? 'border-[#5eead4]/60 bg-[#2dd4bf] text-[#062328]'
                  : 'border-white/25 bg-white/10 text-white'
              "
            >
              {{ checkedCount }}/{{ tips.length }} siap
            </span>
          </div>

          <h3 class="t-h3 mt-4 text-white">Checklist sebelum bayar</h3>
          <p class="t-small mt-1 text-white/80">
            {{
              allChecked
                ? 'Semua kebiasaan hemat sudah dicek. Anda siap membandingkan harga di situs mitra.'
                : 'Tandai kebiasaan yang sudah dicek sebelum lanjut ke situs mitra.'
            }}
          </p>

          <!-- Bar progres checklist -->
          <div
            class="mt-4 h-2 w-full overflow-hidden rounded-full border border-white/15 bg-white/10 backdrop-blur-sm"
            role="progressbar"
            :aria-valuenow="checkedCount"
            aria-valuemin="0"
            :aria-valuemax="tips.length"
            aria-label="Progres checklist tips hemat"
          >
            <div
              class="h-full rounded-full bg-[#2dd4bf] transition-[width] duration-300"
              :style="{ width: progressPct + '%' }"
            />
          </div>

          <ul class="mt-4 space-y-2">
            <li v-for="tip in tips" :key="tip.id">
              <button
                type="button"
                :aria-pressed="isChecked(tip.id)"
                class="flex min-h-11 w-full items-center gap-3 rounded-[12px] border px-3.5 py-2 text-left backdrop-blur-md transition-all duration-150"
                :class="
                  isChecked(tip.id)
                    ? 'border-[#5eead4]/55 bg-white/18 text-white'
                    : 'border-white/15 bg-white/8 text-white/85 hover:border-white/30 hover:bg-white/14'
                "
                @click="toggleTip(tip.id)"
              >
                <span
                  class="flex size-5 shrink-0 items-center justify-center rounded-full border transition-colors duration-150"
                  :class="
                    isChecked(tip.id)
                      ? 'border-[#2dd4bf] bg-[#2dd4bf] text-[#062328]'
                      : 'border-white/40 bg-transparent text-transparent'
                  "
                >
                  <AppIcon name="check" :size="12" :stroke-width="2.75" />
                </span>
                <span class="t-small flex-1 font-semibold">{{ tip.title }}</span>
              </button>
            </li>
          </ul>
        </div>

        <!-- Pengingat kode promo cepat -->
        <div
          class="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-[16px] border border-white/25 bg-black/25 px-4 py-3 backdrop-blur-md"
        >
          <div>
            <p class="text-[11px] font-semibold tracking-wide text-white/70 uppercase">
              Kode Promo Mitra
            </p>
            <p class="t-body font-extrabold tracking-wider text-[#fcd34d] tabular-nums">
              {{ promo.code }}
            </p>
          </div>

          <div class="flex items-center gap-2">
            <button
              type="button"
              class="t-caption inline-flex min-h-11 items-center gap-1.5 rounded-pill border px-3.5 font-bold backdrop-blur-sm transition-colors sm:min-h-10"
              :class="
                copied
                  ? 'border-[#5eead4] bg-[#2dd4bf]/20 text-[#99f6e4]'
                  : 'border-white/30 bg-white/15 text-white hover:bg-white/25'
              "
              @click="copyCode"
            >
              <AppIcon :name="copied ? 'check' : 'copy'" :size="14" />
              {{ copied ? 'Tersalin' : 'Salin' }}
            </button>

            <a
              :href="affiliateHref"
              target="_blank"
              rel="sponsored noopener noreferrer"
              class="t-caption inline-flex min-h-11 items-center gap-1 rounded-pill bg-[#2dd4bf] px-3.5 font-bold text-[#062328] shadow-card transition-colors hover:bg-[#5eead4] sm:min-h-10"
              @click="onPartnerGo"
            >
              Cek Harga
              <AppIcon name="arrow-up-right" :size="14" :stroke-width="2.25" />
            </a>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
