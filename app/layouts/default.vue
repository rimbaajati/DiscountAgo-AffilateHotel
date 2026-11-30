<script setup lang="ts">
useReveal()
</script>

<template>
  <div id="atas" class="flex min-h-screen flex-col">
    <PromoBar />
    <SiteHeader />
    <main class="flex-1">
      <slot />
    </main>
    <SiteFooter />
    <StickyCta />
    <BackToTop />
  </div>
</template>
