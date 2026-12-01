<script setup lang="ts">
import type { Category, CategoryId } from '~/types'

const props = defineProps<{
  categories: Category[]
  modelValue: CategoryId | 'semua'
  query: string
  filtered: number
  total: number
}>()

const emit = defineEmits<{
  'update:modelValue': [CategoryId | 'semua']
  'update:query': [string]
}>()

const { track } = useTrack()

const categoryIcons: Record<CategoryId | 'semua', string> = {
  semua: 'compass',
  'pantai-alam': 'waves',
  kota: 'hotel',
  'budaya-sejarah': 'landmark',
  'sejuk-kuliner': 'mountain',
}

function select(id: CategoryId | 'semua') {
  emit('update:modelValue', id)
  track('filter_change', { category: id })
}

function onSearch(event: Event) {
  emit('update:query', (event.target as HTMLInputElement).value)
}

function clearSearch() {
  emit('update:query', '')
}

function resetAll() {
  emit('update:modelValue', 'semua')
  emit('update:query', '')
}

const hasActiveFilter = computed(
  () => props.modelValue !== 'semua' || props.query.trim().length > 0,
)

const options = computed<{ id: CategoryId | 'semua'; label: string; icon: string }[]>(() => [
  { id: 'semua', label: 'Semua', icon: categoryIcons.semua },
  ...props.categories.map((c) => ({
    id: c.id,
    label: c.label,
    icon: categoryIcons[c.id] ?? 'sparkles',
  })),
])
</script>

<template>
  <div class="flex flex-col gap-3">
    <div
      class="flex max-w-full flex-col gap-2.5 overflow-hidden rounded-[20px] border border-navy/10 bg-linear-to-r from-sky/50 via-white/65 to-mint/50 p-1.5 shadow-[0_8px_28px_rgba(11,31,58,0.07),inset_0_1px_0_rgba(255,255,255,0.95)] backdrop-blur-xl lg:flex-row lg:items-center lg:justify-between lg:gap-3 lg:overflow-visible lg:rounded-pill"
    >
      <div
        class="no-scrollbar flex min-w-0 items-center gap-1.5 overflow-x-auto py-0.5 lg:flex-wrap lg:overflow-visible"
        role="tablist"
        aria-label="Saring destinasi"
      >
        <button
          v-for="option in options"
          :key="option.id"
          type="button"
          role="tab"
          class="t-small inline-flex min-h-11 shrink-0 items-center gap-2 rounded-pill border px-4 font-semibold transition-all duration-150"
          :class="
            modelValue === option.id
              ? 'border-white/30 bg-accent/95 text-white shadow-card backdrop-blur-md'
              : 'border-white/90 bg-white/70 text-ink shadow-[inset_0_1px_0_rgba(255,255,255,0.9)] backdrop-blur-md hover:bg-white/95 hover:text-navy'
          "
          :aria-selected="modelValue === option.id"
          @click="select(option.id)"
        >
          <AppIcon
            :name="option.icon"
            :size="16"
            :stroke-width="2.1"
            :class="modelValue === option.id ? 'text-white' : 'text-accent'"
          />
          {{ option.label }}
        </button>
      </div>

      <div class="relative w-full shrink-0 lg:w-72 xl:w-80">
        <label for="cari-kota" class="sr-only">Cari kota atau negara</label>
        <input
          id="cari-kota"
          type="search"
          :value="query"
          placeholder="Cari kota atau negara..."
          autocomplete="off"
          class="t-small h-11 w-full rounded-pill border border-white/90 bg-white/75 pr-10 pl-10 text-ink shadow-[inset_0_1px_0_rgba(255,255,255,0.9)] backdrop-blur-md transition-colors duration-150 placeholder:text-ink-muted focus:border-accent focus:bg-white focus:ring-2 focus:ring-accent/20 focus:outline-none"
          @input="onSearch"
        />
        <span class="pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 text-accent">
          <AppIcon name="search" :size="17" />
        </span>
        <button
          v-if="query.trim().length > 0"
          type="button"
          class="absolute top-1/2 right-2 flex size-7 -translate-y-1/2 items-center justify-center rounded-full text-ink-muted transition-colors hover:bg-white hover:text-ink"
          aria-label="Hapus pencarian"
          @click="clearSearch"
        >
          <AppIcon name="close" :size="15" />
        </button>
      </div>
    </div>

    <div class="flex flex-wrap items-center justify-between gap-2 px-1">
      <p class="t-caption inline-flex items-center gap-1.5 text-ink-muted" aria-live="polite">
        <AppIcon name="map-pin" :size="14" class="text-accent" />
        <span>
          Menampilkan <strong class="font-bold text-navy">{{ filtered }}</strong> dari {{ total }}
          kota tujuan
        </span>
      </p>

      <button
        v-if="hasActiveFilter"
        type="button"
        class="t-caption inline-flex items-center gap-1 font-semibold text-accent-text underline underline-offset-4 hover:text-accent-hover"
        @click="resetAll"
      >
        <AppIcon name="close" :size="13" />
        Reset filter
      </button>
    </div>
  </div>
</template>
