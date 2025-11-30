<script setup lang="ts">
import NavBar from '@/components/common/NavBar.vue';
import FooterBar from '@/components/common/FooterBar.vue';
</script>

<template>
  <div class="layout">
    <NavBar />
    <main class="layout__main">
      <slot />
    </main>
    <FooterBar />
  </div>
</template>

<style scoped>
.layout__main {
  padding-top: 16px;
}
</style>
