<script setup lang="ts" generic="T">
const props = withDefaults(
  defineProps<{
    items: T[]
    label: string
    itemWidth?: 'kartu' | 'tip' | 'lebar'
    loading?: boolean
    error?: string | null
    scrollDirection?: 'left' | 'right'
  }>(),
  {
    itemWidth: 'kartu',
    loading: false,
    error: null,
    scrollDirection: undefined,
  },
)

defineSlots<{
  header?(): unknown
  default(props: { item: T; index: number }): unknown
}>()

const track = ref<HTMLElement | null>(null)
const atStart = ref(true)
const atEnd = ref(false)
const loopReady = ref(false)
const loopPeriod = ref(0)
const canScroll = computed(() => !atStart.value || !atEnd.value)

const SCROLL_SPEED = 0.6

let dragStartX = 0
let dragStartScrollLeft = 0
let lastPointerX = 0
let lastPointerTime = 0
let velocity = 0
let momentumRaf = 0
let pageScrollRaf = 0
let lastPageY = 0
let smoothStepTimer: ReturnType<typeof setTimeout> | undefined
let isSmoothStepping = false
let isDragging = false
let suppressClick = false

function stopMomentum() {
  if (!momentumRaf) return
  cancelAnimationFrame(momentumRaf)
  momentumRaf = 0
}

function runMomentum() {
  const el = track.value
  if (!el || Math.abs(velocity) < 0.2) {
    velocity = 0
    momentumRaf = 0
    return
  }
  el.scrollLeft -= velocity
  velocity *= 0.93
  momentumRaf = requestAnimationFrame(runMomentum)
}

function onPointerDown(event: PointerEvent) {
  if (event.pointerType === 'touch' || event.button !== 0) return
  const el = track.value
  if (!el) return
  stopMomentum()
  isDragging = true
  suppressClick = false
  velocity = 0
  dragStartX = event.clientX
  lastPointerX = event.clientX
  lastPointerTime = performance.now()
  dragStartScrollLeft = el.scrollLeft
}

function onPointerMove(event: PointerEvent) {
  if (!isDragging || event.pointerType === 'touch') return
  const el = track.value
  if (!el) return
  const now = performance.now()
  const dt = Math.max(now - lastPointerTime, 1)
  const dx = event.clientX - lastPointerX
  velocity = (dx / dt) * 16
  lastPointerX = event.clientX
  lastPointerTime = now

  const delta = event.clientX - dragStartX
  if (Math.abs(delta) > 6) suppressClick = true
  el.scrollLeft = dragStartScrollLeft - delta
}

function onPointerUp() {
  if (!isDragging) return
  isDragging = false
  if (Math.abs(velocity) > 0.6 && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    momentumRaf = requestAnimationFrame(runMomentum)
  }
}

function onClickCapture(event: MouseEvent) {
  if (!suppressClick) return
  event.preventDefault()
  event.stopPropagation()
  suppressClick = false
}
const skeletonCount = computed(() =>
  props.itemWidth === 'kartu' ? 6 : props.itemWidth === 'lebar' ? 3 : 4,
)

const itemSizeClass = computed(() => {
  if (props.itemWidth === 'kartu') {
    return 'w-[46%] sm:w-[calc((100%-1.75rem)/3.2)] md:w-[calc((100%-2.625rem)/4.3)] lg:w-[calc((100%-4.375rem)/6)]'
  }
  if (props.itemWidth === 'lebar') {
    return 'w-[84%] sm:w-[calc((100%-0.875rem)/2)] lg:w-[calc((100%-1.75rem)/3)]'
  }
  return 'w-[76%] sm:w-[46%] lg:w-[calc((100%-3rem)/4)]'
})

const hasArrows = computed(
  () => props.itemWidth === 'kartu' || props.itemWidth === 'lebar' || canScroll.value,
)

const navButtonClass = computed(() => [
  'absolute z-10 hidden size-10 -translate-y-1/2 items-center justify-center rounded-full border border-line/60 bg-white text-ink shadow-[0_2px_10px_rgba(15,23,42,0.12)] transition-[color,border-color,box-shadow,transform] duration-150 hover:border-accent hover:text-accent hover:shadow-raised active:scale-95 disabled:opacity-35 disabled:shadow-none disabled:hover:border-line/60 disabled:hover:text-ink lg:flex',
  props.itemWidth === 'kartu' ? 'top-[46%]' : 'top-1/2',
])

function normalizeLoop(el: HTMLElement) {
  const period = loopPeriod.value
  if (!loopReady.value || period <= 0) return
  const maxScroll = el.scrollWidth - el.clientWidth
  if (el.scrollLeft <= 12) {
    el.scrollLeft += period
  } else if (el.scrollLeft >= maxScroll - 12) {
    el.scrollLeft -= period
  }
}

function update() {
  const el = track.value
  if (!el) return
  if (loopReady.value && loopPeriod.value > 0) {
    if (!isSmoothStepping) normalizeLoop(el)
    atStart.value = false
    atEnd.value = false
    return
  }
  atStart.value = el.scrollLeft <= 4
  atEnd.value = el.scrollLeft + el.clientWidth >= el.scrollWidth - 4
}

function initCarousel() {
  const el = track.value
  if (!el) return
  if (!props.scrollDirection || props.items.length === 0) {
    loopReady.value = false
    loopPeriod.value = 0
    update()
    return
  }

  // Ukur pada render tunggal terlebih dulu untuk memastikan daftar melampaui lebar wadah
  loopReady.value = false
  nextTick(() => {
    const target = track.value
    if (!target) return
    if (target.scrollWidth <= target.clientWidth + 4) {
      loopPeriod.value = 0
      update()
      return
    }
    loopReady.value = true
    nextTick(() => {
      const looped = track.value
      if (!looped) return
      const first = looped.children[0] as HTMLElement | undefined
      const secondStart = looped.children[props.items.length] as HTMLElement | undefined
      if (!first || !secondStart) return
      const period = secondStart.offsetLeft - first.offsetLeft
      if (period <= looped.clientWidth) {
        loopReady.value = false
        loopPeriod.value = 0
        update()
        return
      }
      loopPeriod.value = period
      // Mulai tepat di awal salinan kedua agar kartu pertama tetap di tepi kiri dan kedua arah bebas bergerak
      looped.scrollLeft = period
      update()
    })
  })
}

function applyPageScroll() {
  pageScrollRaf = 0
  const el = track.value
  const dir = props.scrollDirection
  if (!el || !dir) return
  const currentY = window.scrollY
  const dy = currentY - lastPageY
  lastPageY = currentY
  if (dy === 0 || isDragging) return
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

  const rect = el.getBoundingClientRect()
  if (rect.bottom <= 0 || rect.top >= window.innerHeight) return

  stopMomentum()
  isSmoothStepping = false
  const sign = dir === 'left' ? 1 : -1
  el.scrollLeft += dy * SCROLL_SPEED * sign
  normalizeLoop(el)
}

function onPageScroll() {
  if (!props.scrollDirection || pageScrollRaf) return
  pageScrollRaf = requestAnimationFrame(applyPageScroll)
}

function step(direction: 1 | -1) {
  const el = track.value
  if (!el) return
  stopMomentum()
  const distance = Math.round(el.clientWidth * 0.85)
  if (loopReady.value && loopPeriod.value > 0) {
    if (direction < 0 && el.scrollLeft < distance + 24) {
      el.scrollLeft += loopPeriod.value
    } else if (direction > 0 && el.scrollLeft + el.clientWidth + distance + 24 > el.scrollWidth) {
      el.scrollLeft -= loopPeriod.value
    }
  }
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  if (!reduced) {
    isSmoothStepping = true
    clearTimeout(smoothStepTimer)
    smoothStepTimer = setTimeout(() => {
      isSmoothStepping = false
      if (track.value) normalizeLoop(track.value)
    }, 500)
  }
  el.scrollBy({
    left: direction * distance,
    behavior: reduced ? 'auto' : 'smooth',
  })
}

watch(
  () => props.items,
  () => {
    stopMomentum()
    if (track.value) track.value.scrollLeft = 0
    initCarousel()
  },
)

onMounted(() => {
  lastPageY = window.scrollY
  initCarousel()
  const el = track.value
  el?.addEventListener('scroll', update, { passive: true })
  const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(update) : null
  if (el && ro) ro.observe(el)
  let lastWindowWidth = window.innerWidth
  const onResize = () => {
    const w = window.innerWidth
    if (props.scrollDirection && w !== lastWindowWidth) {
      lastWindowWidth = w
      initCarousel()
    } else {
      update()
    }
  }
  window.addEventListener('resize', onResize)
  window.addEventListener('scroll', onPageScroll, { passive: true })
  onBeforeUnmount(() => {
    stopMomentum()
    if (pageScrollRaf) cancelAnimationFrame(pageScrollRaf)
    clearTimeout(smoothStepTimer)
    el?.removeEventListener('scroll', update)
    ro?.disconnect()
    window.removeEventListener('resize', onResize)
    window.removeEventListener('scroll', onPageScroll)
  })
})
</script>

<template>
  <div>
    <div v-if="$slots.header" :class="hasArrows ? 'lg:px-11' : ''">
      <slot name="header" />
    </div>

    <div
      v-if="props.error"
      role="alert"
      class="t-small rounded-md border border-line bg-surface px-4 py-3 text-ink"
      :class="hasArrows ? 'lg:mx-11' : ''"
    >
      {{ props.error }}
    </div>

    <div
      v-else-if="props.loading"
      class="flex gap-3.5 overflow-hidden py-1"
      :class="hasArrows ? 'lg:px-11' : ''"
      role="status"
      :aria-label="'Memuat ' + props.label"
    >
      <div
        v-for="n in skeletonCount"
        :key="n"
        class="shrink-0 animate-pulse bg-line/60"
        :class="[
          itemSizeClass,
          itemWidth === 'kartu'
            ? 'aspect-3/4 rounded-full'
            : itemWidth === 'lebar'
              ? 'h-72 rounded-lg'
              : 'h-36 rounded-md',
        ]"
      />
    </div>

    <p
      v-else-if="props.items.length === 0"
      class="t-small py-4 text-ink-muted"
      :class="hasArrows ? 'lg:px-11' : ''"
    >
      Belum ada item untuk ditampilkan.
    </p>

    <div v-else class="relative" :class="hasArrows ? 'lg:px-11' : ''">
      <button
        v-if="hasArrows"
        type="button"
        class="left-0"
        :class="navButtonClass"
        :disabled="atStart"
        :aria-label="'Geser ' + props.label + ' ke kiri'"
        @click="step(-1)"
      >
        <AppIcon name="chevron-left" :size="18" />
      </button>

      <ul
        ref="track"
        class="no-scrollbar flex snap-none gap-3.5 overflow-x-auto overflow-y-hidden overscroll-x-contain py-1 will-change-scroll select-none [touch-action:pan-x_pan-y] [-webkit-overflow-scrolling:touch]"
        :class="props.scrollDirection ? '' : 'lg:snap-x lg:snap-proximity'"
        :aria-label="props.label"
        :tabindex="canScroll ? 0 : undefined"
        @pointerdown="onPointerDown"
        @pointermove="onPointerMove"
        @pointerup="onPointerUp"
        @pointercancel="onPointerUp"
        @pointerleave="onPointerUp"
        @click.capture="onClickCapture"
        @keydown.left.prevent="step(-1)"
        @keydown.right.prevent="step(1)"
      >
        <template v-if="loopReady">
          <li
            v-for="(item, index) in props.items"
            :key="'clone-' + index"
            aria-hidden="true"
            class="shrink-0 snap-start"
            :class="itemSizeClass"
          >
            <slot :item="item" :index="index" />
          </li>
        </template>
        <li
          v-for="(item, index) in props.items"
          :key="index"
          class="shrink-0 snap-start"
          :class="itemSizeClass"
        >
          <slot :item="item" :index="index" />
        </li>
      </ul>

      <button
        v-if="hasArrows"
        type="button"
        class="right-0"
        :class="navButtonClass"
        :disabled="atEnd"
        :aria-label="'Geser ' + props.label + ' ke kanan'"
        @click="step(1)"
      >
        <AppIcon name="chevron-right" :size="18" />
      </button>
    </div>
  </div>
</template>
