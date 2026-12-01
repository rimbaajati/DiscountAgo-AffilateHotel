<script setup lang="ts">
import type { CtaPlacement } from '~/types'

const props = withDefaults(
  defineProps<{
    href: string
    label: string
    variant?: 'primary' | 'secondary' | 'ghost' | 'light' | 'tertiary'
    placement?: CtaPlacement
    destination?: string
    size?: 'md' | 'sm'
    block?: boolean
    externalIcon?: boolean
    pill?: boolean
  }>(),
  {
    variant: 'primary',
    placement: 'hero',
    destination: 'semua',
    size: 'md',
    block: false,
    externalIcon: true,
    pill: false,
  },
)

const { trackAffiliateClick } = useTrack()
const attrs = useAttrs()

const hasHiddenClass = computed(() => {
  const raw = attrs.class
  const tokens = Array.isArray(raw) ? raw.join(' ') : String(raw ?? '')
  return tokens.split(/\s+/).includes('hidden')
})

const base =
  'items-center justify-center gap-2 whitespace-nowrap font-bold transition-colors duration-150 min-h-11 select-none'
const variants = {
  primary: 'bg-accent text-white hover:bg-accent-hover active:bg-accent-pressed shadow-card',
  secondary: 'bg-white text-accent-text border border-accent hover:bg-surface',
  ghost: 'text-accent-text underline underline-offset-4 hover:text-accent-pressed',
  tertiary: 'text-accent-text hover:bg-surface justify-start',
  light: 'bg-white text-ink hover:bg-lemon',
}
const sizes = { md: 'h-12 px-5 text-[16px]', sm: 'h-11 px-5 text-[15px]' }

const cls = computed(() => [
  hasHiddenClass.value ? '' : 'inline-flex',
  base,
  variants[props.variant],
  sizes[props.size],
  props.pill ? 'rounded-pill' : 'rounded-md',
  props.block ? 'w-full' : '',
])

function onClick() {
  trackAffiliateClick(props.placement, props.destination, props.label)
}
</script>

<template>
  <a :href="href" target="_blank" rel="noopener sponsored nofollow" :class="cls" @click="onClick">
    <span>{{ label }}</span>
    <AppIcon v-if="externalIcon" name="arrow-up-right" :size="18" :stroke-width="2.25" />
  </a>
</template>
