<script setup lang="ts">
const appConfig = useAppConfig()
withDefaults(defineProps<{ tone?: 'soft' | 'plain' | 'on-dark' }>(), { tone: 'soft' })
</script>

<template>
  <p
    class="t-caption flex items-start gap-2 rounded-sm px-3 py-2 text-left"
    :class="{
      'bg-warning/70 text-ink': tone === 'soft',
      'text-ink-muted': tone === 'plain',
      'bg-navy/80 text-white backdrop-blur-xs': tone === 'on-dark',
    }"
  >
    <AppIcon
      name="sparkles"
      :size="15"
      class="mt-0.5 shrink-0"
      :class="tone === 'on-dark' ? 'text-white' : 'text-accent-text'"
    />
    <span>{{ appConfig.disclosure.short }}</span>
  </p>
</template>
