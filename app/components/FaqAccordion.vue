<script setup lang="ts">
import type { FaqItem } from '~/types'

defineProps<{ items: FaqItem[] }>()
const openId = ref<string | null>(null)
const { track } = useTrack()

function toggle(id: string) {
  if (openId.value === id) {
    openId.value = null
    return
  }
  openId.value = id
  track('faq_open', { faq_id: id })
}
</script>

<template>
  <div class="divide-y divide-line border-y border-line">
    <div v-for="item in items" :key="item.id">
      <h3>
        <button
          :id="'faq-btn-' + item.id"
          type="button"
          class="flex min-h-14 w-full items-center justify-between gap-4 py-3 text-left transition-colors duration-150"
          :class="openId === item.id ? 'bg-surface' : ''"
          :aria-expanded="openId === item.id"
          :aria-controls="'faq-panel-' + item.id"
          @click="toggle(item.id)"
        >
          <span class="t-body font-bold">{{ item.question }}</span>
          <AppIcon
            :name="openId === item.id ? 'minus' : 'plus'"
            :size="20"
            class="shrink-0 text-accent-text transition-transform duration-250"
            :class="openId === item.id ? 'rotate-180' : ''"
          />
        </button>
      </h3>
      <div
        :id="'faq-panel-' + item.id"
        role="region"
        :aria-labelledby="'faq-btn-' + item.id"
        class="grid transition-[grid-template-rows] duration-250 ease-out"
        :class="openId === item.id ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'"
      >
        <div class="overflow-hidden">
          <p class="t-small pb-4 text-ink-muted">{{ item.answer }}</p>
        </div>
      </div>
    </div>
  </div>
</template>
