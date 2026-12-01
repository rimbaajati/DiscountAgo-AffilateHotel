<script setup lang="ts">
import type { Reason } from '~/types'

defineProps<{ reasons: Reason[] }>()

const listRef = ref<HTMLElement | null>(null)
const progress = useScrollProgress(listRef)

// Urutan muncul dari tengah keluar lalu berlawanan arah horizontal saat masuk/keluar
const cardOffsets = [
  { delay: 0.08, xMobile: -26, xDesktop: -42, tilt: -2.4 },
  { delay: 0.0, xMobile: 26, xDesktop: -16, tilt: -1.1 },
  { delay: 0.0, xMobile: -26, xDesktop: 16, tilt: 1.1 },
  { delay: 0.08, xMobile: 26, xDesktop: 42, tilt: 2.4 },
]

function cardStyle(idx: number) {
  const cfg = cardOffsets[idx] ?? { delay: idx * 0.05, xMobile: 0, xDesktop: 0, tilt: 0 }
  const p = clamp01((progress.value - cfg.delay) / 0.78)
  const inv = 1 - p
  return {
    opacity: p,
    '--why-x-sm': `${(inv * cfg.xMobile).toFixed(1)}px`,
    '--why-x-lg': `${(inv * cfg.xDesktop).toFixed(1)}px`,
    '--why-tilt': `${(inv * cfg.tilt).toFixed(2)}deg`,
    '--why-scale': (0.9 + p * 0.1).toFixed(4),
  }
}
</script>

<template>
  <ul ref="listRef" class="grid gap-4 overflow-x-clip sm:grid-cols-2 lg:grid-cols-4">
    <li
      v-for="(reason, idx) in reasons"
      :key="reason.id"
      class="why-card rounded-[18px] border border-white/25 bg-[#071f1d]/45 p-5 shadow-[0_10px_30px_rgba(0,0,0,0.22),inset_0_1px_0_rgba(255,255,255,0.22)] backdrop-blur-xl transition-[background-color,border-color] duration-200 will-change-[transform,opacity] hover:border-white/40 hover:bg-[#071f1d]/55"
      :style="cardStyle(idx)"
    >
      <span
        class="flex size-10 items-center justify-center rounded-full border border-white/25 bg-white/15 text-[#ecc064] shadow-[inset_0_1px_0_rgba(255,255,255,0.25)] backdrop-blur-md"
      >
        <AppIcon :name="reason.icon" :size="20" />
      </span>
      <h3 class="t-body mt-3.5 font-bold text-white">{{ reason.title }}</h3>
      <p class="t-small mt-1.5 text-white/80">{{ reason.description }}</p>
    </li>
  </ul>
</template>

<style scoped>
.why-card {
  transform: translate3d(var(--why-x-sm, 0px), 0, 0) scale(var(--why-scale, 1))
    rotate(var(--why-tilt, 0deg));
}

@media (min-width: 1024px) {
  .why-card {
    transform: translate3d(var(--why-x-lg, 0px), 0, 0) scale(var(--why-scale, 1))
      rotate(var(--why-tilt, 0deg));
  }
}
</style>
