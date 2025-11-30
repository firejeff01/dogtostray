<script setup lang="ts">
defineProps<{
  title: string;
  subtitle?: string;
  actionLabel?: string;
  actionTo?: string;
}>();
</script>

<template>
  <div class="section-title">
    <div>
      <p class="eyebrow">Section</p>
      <h2>{{ title }}</h2>
      <p v-if="subtitle" class="text-muted">{{ subtitle }}</p>
    </div>
    <RouterLink v-if="actionLabel && actionTo" class="view-all" :to="actionTo">
      {{ actionLabel }}
    </RouterLink>
  </div>
</template>

<style scoped>
.section-title {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin: 12px 0 10px;
}

.section-title h2 {
  margin: 4px 0;
}

.eyebrow {
  margin: 0;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  font-size: 12px;
  color: #0c6db3;
  font-weight: 800;
}

.view-all {
  color: #0c6db3;
  font-weight: 700;
}
</style>
