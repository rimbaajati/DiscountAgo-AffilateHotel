<script setup lang="ts">
const show = ref(false)

onMounted(() => {
  const onScroll = () => {
    show.value = window.scrollY > window.innerHeight
  }
  onScroll()
  window.addEventListener('scroll', onScroll, { passive: true })
  onBeforeUnmount(() => window.removeEventListener('scroll', onScroll))
})

function toTop() {
  window.scrollTo({ top: 0, behavior: 'smooth' })
}
</script>

<template>
  <Transition
    enter-active-class="transition-opacity duration-200"
    enter-from-class="opacity-0"
    leave-active-class="transition-opacity duration-150"
    leave-to-class="opacity-0"
  >
    <button
      v-if="show"
      type="button"
      class="fixed right-4 bottom-20 z-40 flex size-11 items-center justify-center rounded-full bg-white text-ink shadow-raised ring-1 ring-line lg:bottom-6"
      aria-label="Kembali ke atas"
      @click="toTop"
    >
      <AppIcon name="chevron-up" :size="22" />
    </button>
  </Transition>
</template>
