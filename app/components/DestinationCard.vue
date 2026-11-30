<script setup lang="ts">
import type { Destination } from '~/types'

const props = withDefaults(defineProps<{ destination: Destination; variant?: 'arch' | 'card' }>(), {
  variant: 'arch',
})

const { buildAffiliateUrl } = useAffiliateUrl()
const { trackAffiliateClick } = useTrack()

const href = computed(() => buildAffiliateUrl(props.destination))
const actionLabel = computed(() => 'Lihat hotel di ' + props.destination.name)

function onArchClick() {
  trackAffiliateClick('kartu', props.destination.slug, actionLabel.value)
}
</script>

<template>
  <a
    v-if="variant === 'arch'"
    :href="href"
    target="_blank"
    rel="noopener sponsored nofollow"
    class="group block select-none focus-visible:rounded-2xl active:scale-[0.99]"
    :aria-label="actionLabel + ', ' + destination.country + ' di situs mitra'"
    @click="onArchClick"
  >
    <div
      class="relative aspect-3/4 w-full overflow-hidden rounded-full bg-navy transition-transform duration-250 ease-out group-hover:-translate-y-0.5"
    >
      <img
        :src="destination.image.src"
        :alt="destination.image.alt"
        :width="destination.image.width"
        :height="destination.image.height"
        loading="lazy"
        decoding="async"
        class="size-full object-cover transition-transform duration-250 ease-out group-hover:scale-105"
      />
      <div class="arch-shade pointer-events-none absolute inset-0" aria-hidden="true" />
      <div
        class="pointer-events-none absolute inset-0 rounded-full border-[3.5px] border-white/40"
        aria-hidden="true"
      />

      <div class="absolute inset-x-0 bottom-7 flex flex-col items-center px-2.5 text-center">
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

    <div class="relative z-10 -mt-6 flex flex-col items-start">
      <span
        class="max-w-[78%] truncate rounded-tl-[6px] rounded-tr-[12px] bg-white px-2 pt-1 pb-0.5 text-[11px] font-medium leading-tight text-ink-muted"
      >
        {{ destination.spots[0] ?? destination.country }}
      </span>
      <div class="w-full bg-white px-2 pt-0.5 pb-0.5 text-[12px] leading-snug sm:text-[13px]">
        <span class="font-bold text-secondary-text group-hover:underline">Lihat hotel</span>
        <span class="text-[11px] text-ink-muted"> · mitra</span>
      </div>
    </div>
  </a>

  <article v-else class="group flex h-full flex-col">
    <div class="relative overflow-hidden rounded-md bg-surface">
      <img
        :src="destination.image.src"
        :alt="destination.image.alt"
        :width="destination.image.width"
        :height="destination.image.height"
        loading="lazy"
        decoding="async"
        class="aspect-4/3 w-full object-cover transition-transform duration-250 ease-out group-hover:scale-105"
      />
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
          :label="actionLabel"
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
    rgba(11, 31, 58, 0) 0%,
    rgba(11, 31, 58, 0.12) 36%,
    rgba(8, 32, 74, 0.84) 54%,
    rgba(7, 37, 84, 0.96) 72%,
    #072554 100%
  );
}
</style>
