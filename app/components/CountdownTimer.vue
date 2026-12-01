<script setup lang="ts">
const { ready, days, hours, minutes, seconds, finished } = useCountdown()

const units = computed(() => [
  { value: ready.value ? days.value : null, label: 'Hari' },
  { value: ready.value ? hours.value : null, label: 'Jam' },
  { value: ready.value ? minutes.value : null, label: 'Menit' },
  { value: ready.value ? seconds.value : null, label: 'Detik' },
])
</script>

<template>
  <div v-if="finished" class="t-small text-center text-ink-muted">
    <p>Selamat Hari Natal!</p>
  </div>
  <div v-else class="flex w-full items-stretch justify-center gap-2 sm:w-auto sm:gap-3">
    <div
      v-for="unit in units"
      :key="unit.label"
      class="flex min-w-0 max-w-[78px] flex-1 flex-col items-center rounded-md bg-white px-2 py-2 shadow-card sm:min-w-20 sm:max-w-none sm:flex-none sm:px-3"
    >
      <span class="t-h2 tabular-nums" :class="ready ? 'text-ink' : 'text-ink/30'">
        {{ ready ? String(unit.value).padStart(2, '0') : '--' }}
      </span>
      <span class="t-caption text-ink-muted">{{ unit.label }}</span>
    </div>
  </div>
</template>
