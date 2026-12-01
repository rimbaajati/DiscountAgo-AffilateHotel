<script setup lang="ts">
import type { Tip } from '~/types'

defineProps<{ tips: Tip[] }>()

const panelRef = ref<HTMLElement | null>(null)
const progress = useScrollProgress(panelRef)

const panelP = computed(() => clamp01(progress.value / 0.72))

function tipP(idx: number): number {
  return clamp01((progress.value - idx * 0.08) / 0.68)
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
    ref="panelRef"
    class="relative overflow-hidden rounded-[24px] border border-[#134e4a]/40 bg-linear-to-br from-[#062328] via-[#0a363c] to-[#0f4c4c] p-4 shadow-raised will-change-[transform,opacity] sm:rounded-[28px] sm:p-6"
    :style="{
      opacity: panelP,
      transform: `translate3d(0, ${((1 - panelP) * 24).toFixed(1)}px, 0)`,
    }"
  >
    <!-- Aksen cincin geometris di balik panel kaca gelap agar efek frosted tetap terlihat -->
    <div
      class="pointer-events-none absolute -top-20 -left-16 size-64 rounded-full border-[20px] border-white/10 bg-[#2dd4bf]/15"
      aria-hidden="true"
    />
    <div
      class="pointer-events-none absolute right-6 -bottom-24 size-72 rounded-full border-[22px] border-white/10 bg-[#ffc93c]/10"
      aria-hidden="true"
    />

    <ul class="relative grid gap-3 md:grid-cols-2 lg:gap-4">
      <li
        v-for="(tip, i) in tips"
        :key="tip.id"
        class="flex items-start gap-3.5 rounded-[18px] border border-white/20 bg-white/10 p-4 shadow-[0_8px_24px_rgba(0,0,0,0.2),inset_0_1px_0_rgba(255,255,255,0.22)] backdrop-blur-xl will-change-[transform,opacity] sm:p-4.5"
        :style="{
          opacity: tipP(i),
          transform: `translate3d(0, ${((1 - tipP(i)) * 18).toFixed(1)}px, 0)`,
        }"
      >
        <span
          class="flex size-10 shrink-0 items-center justify-center rounded-xl border border-white/25 bg-white/15 text-[#5eead4] shadow-[inset_0_1px_0_rgba(255,255,255,0.25)] backdrop-blur-md"
        >
          <AppIcon :name="tip.icon ?? 'sparkles'" :size="20" />
        </span>

        <div class="min-w-0 flex-1">
          <p class="text-[11px] font-bold tracking-wider text-[#5eead4] uppercase">
            0{{ i + 1 }} · {{ getTipLabel(tip.id) }}
          </p>
          <h3 class="t-body mt-0.5 font-bold text-white">{{ tip.title }}</h3>
          <p class="t-small mt-1 text-white/80">{{ tip.description }}</p>
        </div>
      </li>
    </ul>
  </div>
</template>
