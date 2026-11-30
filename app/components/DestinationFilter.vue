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

function select(id: CategoryId | 'semua') {
  emit('update:modelValue', id)
  track('filter_change', { category: id })
}

function onSearch(event: Event) {
  emit('update:query', (event.target as HTMLInputElement).value)
}

const options = computed<{ id: CategoryId | 'semua'; label: string }[]>(() => [
  { id: 'semua', label: 'Semua' },
  ...props.categories.map((c) => ({ id: c.id, label: c.label })),
])
</script>

<template>
  <div class="flex flex-col gap-4">
    <div class="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
      <div
        class="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4 py-1 lg:mx-0 lg:flex-wrap lg:px-0"
        role="tablist"
        aria-label="Saring destinasi"
      >
        <button
          v-for="option in options"
          :key="option.id"
          type="button"
          role="tab"
          class="t-small min-h-11 shrink-0 rounded-pill border px-4 font-semibold transition-colors duration-150"
          :class="
            modelValue === option.id
              ? 'border-secondary bg-sky text-navy shadow-card'
              : 'border-line bg-white text-ink-muted hover:border-secondary hover:text-ink'
          "
          :aria-selected="modelValue === option.id"
          @click="select(option.id)"
        >
          {{ option.label }}
        </button>
      </div>

      <div class="relative lg:w-64">
        <label for="cari-kota" class="sr-only">Cari kota atau negara</label>
        <input
          id="cari-kota"
          type="search"
          :value="query"
          placeholder="Cari kota atau negara"
          autocomplete="off"
          class="t-small h-11 w-full rounded-pill border border-line bg-white pr-4 pl-10 text-ink placeholder:text-ink-muted/70 focus:border-secondary focus:outline-none"
          @input="onSearch"
        />
        <span class="pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 text-ink-muted">
          <AppIcon name="search" :size="18" />
        </span>
      </div>
    </div>

    <p class="t-caption text-ink-muted" aria-live="polite">
      Menampilkan {{ filtered }} dari {{ total }} kota tujuan
    </p>
  </div>
</template>
