<script setup lang="ts">
const appConfig = useAppConfig()
const { promo } = useAffiliateUrl()
const { trackPromoCopy } = useTrack()

const copied = ref(false)
let timeout: ReturnType<typeof setTimeout> | undefined

onBeforeUnmount(() => clearTimeout(timeout))

async function copy() {
  try {
    await navigator.clipboard.writeText(promo.code)
  } catch {
    const el = document.createElement('textarea')
    el.value = promo.code
    el.setAttribute('readonly', '')
    el.style.position = 'absolute'
    el.style.left = '-9999px'
    document.body.appendChild(el)
    el.select()
    document.execCommand('copy')
    document.body.removeChild(el)
  }
  copied.value = true
  trackPromoCopy(promo.code, 'promobar')
  clearTimeout(timeout)
  timeout = setTimeout(() => (copied.value = false), 2000)
}
</script>

<template>
  <div v-if="appConfig.promoBar.enabled" class="bg-navy text-white">
    <div class="mx-auto flex h-9 max-w-[1320px] items-center justify-between gap-3 px-4 lg:px-6">
      <p class="t-caption truncate">
        {{ appConfig.promoBar.prefix }}:
        <strong class="tracking-[0.12em]">{{ promo.code }}</strong>
      </p>
      <button
        type="button"
        class="t-caption inline-flex min-h-7 items-center gap-1 rounded-pill bg-accent px-3 font-bold text-white transition-colors duration-150 hover:bg-accent-hover"
        @click="copy"
      >
        <AppIcon :name="copied ? 'check' : 'copy'" :size="13" />
        {{ copied ? appConfig.promoBar.copiedLabel : appConfig.promoBar.copyLabel }}
      </button>
    </div>
  </div>
</template>
