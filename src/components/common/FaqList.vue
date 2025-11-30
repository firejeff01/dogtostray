<script setup lang="ts">
import type { FaqItem } from '@/types/content';

defineProps<{
  items: FaqItem[];
}>();
</script>

<template>
  <div class="faq surface">
    <details v-for="faq in items" :key="faq.question" open>
      <summary>{{ faq.question }}</summary>
      <p class="text-muted">{{ faq.answer }}</p>
    </details>
  </div>
</template>

<style scoped>
.faq {
  padding: 16px;
  display: grid;
  gap: 8px;
}

details {
  border: 1px solid rgba(12, 109, 179, 0.12);
  border-radius: 12px;
  padding: 12px 14px;
  background: #fff;
}

summary {
  font-weight: 700;
  cursor: pointer;
}

p {
  margin: 8px 0 0;
}
</style>
