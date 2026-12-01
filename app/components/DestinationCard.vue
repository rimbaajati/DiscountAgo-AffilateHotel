<script setup lang="ts">
import type { Destination } from '~/types'

const props = withDefaults(defineProps<{ destination: Destination; variant?: 'arch' | 'card' }>(), {
  variant: 'arch',
})

const emit = defineEmits<{
  select: [Destination]
}>()

const { buildAffiliateUrl } = useAffiliateUrl()

const href = computed(() => buildAffiliateUrl(props.destination))
const actionLabel = computed(() => 'Lihat landmark & hotel di ' + props.destination.name)
const imageStyle = computed(() => {
  const { objectPosition, scale } = props.destination.image
  if (!objectPosition && !scale) return undefined
  return {
    ...(objectPosition ? { objectPosition } : {}),
    ...(scale ? { transform: `scale(${scale})`, transformOrigin: '50% 100%' } : {}),
  }
})

function onSelect() {
  emit('select', props.destination)
}
</script>

<template>
  <button
    v-if="variant === 'arch'"
    type="button"
    class="group relative block w-full text-left select-none [touch-action:pan-x_pan-y] focus-visible:rounded-2xl"
    :aria-label="actionLabel + ', ' + destination.country"
    @click="onSelect"
  >
    <div
      class="relative aspect-3/4 w-full overflow-hidden rounded-full bg-[#072654] transition-transform duration-250 ease-out group-hover:-translate-y-0.5"
    >
      <div class="size-full transition-transform duration-250 ease-out group-hover:scale-105">
        <img
          :src="destination.image.src"
          :alt="destination.image.alt"
          :width="destination.image.width"
          :height="destination.image.height"
          loading="lazy"
          decoding="async"
          draggable="false"
          referrerpolicy="no-referrer"
          :style="imageStyle"
          class="size-full object-cover"
        />
      </div>
      <div class="arch-shade pointer-events-none absolute inset-0" aria-hidden="true" />
      <div
        class="pointer-events-none absolute inset-0 rounded-full border-[4.5px] border-white/45"
        aria-hidden="true"
      />

      <div class="absolute inset-x-0 bottom-11 flex flex-col items-center px-3 text-center">
        <span
          class="max-w-full truncate text-[11px] font-medium leading-snug text-white/95 sm:text-[12px]"
        >
          {{ destination.country }}
        </span>
        <h3
          class="mt-0.5 line-clamp-2 text-[14px] font-bold leading-tight text-white sm:text-[15px] lg:text-[16px]"
        >
          {{ destination.name }}
        </h3>
      </div>
    </div>

    <!-- Potongan putih di kiri bawah persis gaya kartu referensi -->
    <div class="pointer-events-none relative z-10 -mt-11 flex flex-col items-start">
      <span
        class="max-w-[68%] truncate rounded-tr-[14px] bg-white pl-1.5 pr-3 pt-1.5 pb-0.5 text-[11px] font-medium leading-tight text-ink-muted"
      >
        {{ destination.spots[0] ?? destination.country }}
      </span>
      <div
        class="max-w-[90%] truncate rounded-tr-[10px] bg-white pl-1.5 pr-2.5 pt-0.5 pb-1 text-[12px] leading-snug sm:text-[13px]"
      >
        <span class="font-bold text-[#c2410c] group-hover:underline">Lihat hotel</span>
        <span class="text-[11px] text-ink-muted">/Agoda</span>
      </div>
    </div>
  </button>

  <article v-else class="group flex h-full flex-col [touch-action:pan-x_pan-y]">
    <div class="relative aspect-4/3 overflow-hidden rounded-md bg-surface">
      <div class="size-full transition-transform duration-250 ease-out group-hover:scale-105">
        <img
          :src="destination.image.src"
          :alt="destination.image.alt"
          :width="destination.image.width"
          :height="destination.image.height"
          loading="lazy"
          decoding="async"
          draggable="false"
          :style="imageStyle"
          class="size-full object-cover"
        />
      </div>
      <span
        class="t-caption absolute top-3 left-3 rounded-pill bg-white/90 px-2.5 py-0.5 font-bold text-ink backdrop-blur"
      >
        {{ destination.country }}
      </span>
    </div>

    <div class="flex flex-1 flex-col px-1 pt-3">
      <h3 class="t-h3">{{ destination.name }}</h3>
      <p class="t-small mt-1 text-ink-muted">{{ destination.tagline }}</p>

      <div class="mt-auto pt-3">
        <AffiliateLink
          :href="href"
          :label="'Lihat hotel di ' + destination.name"
          placement="kartu"
          :destination="destination.slug"
          variant="tertiary"
          size="sm"
          block
        />
      </div>
    </div>
  </article>
</template>

<style scoped>
.arch-shade {
  background: linear-gradient(
    180deg,
    rgba(7, 38, 84, 0) 0%,
    rgba(7, 38, 84, 0) 52%,
    rgba(7, 38, 84, 0.55) 64%,
    rgba(7, 38, 84, 0.92) 76%,
    #072654 100%
  );
}
</style>
