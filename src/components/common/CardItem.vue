<script setup lang="ts">
import type { ContentItem } from '@/types/content';

defineProps<{
  item: ContentItem;
  actionLabel?: string;
  actionTo?: string;
}>();
</script>

<template>
  <div class="card surface">
    <div class="card__meta">
      <span v-if="item.category" class="pill">{{ item.category }}</span>
      <span v-if="item.price" class="price">{{ item.price }}</span>
      <span v-else-if="item.meta" class="meta">{{ item.meta }}</span>
    </div>
    <h3>{{ item.title }}</h3>
    <p class="text-muted">{{ item.description }}</p>
    <div v-if="item.tags?.length" class="tags">
      <span v-for="tag in item.tags" :key="tag" class="tag">#{{ tag }}</span>
    </div>
    <div class="card__footer">
      <slot name="extra">
        <span v-if="item.date" class="meta">{{ item.date }}</span>
      </slot>
      <RouterLink v-if="actionTo" class="primary" :to="actionTo">
        {{ actionLabel || '查看詳情' }}
      </RouterLink>
    </div>
  </div>
</template>

<style scoped>
.card {
  padding: 18px;
  min-height: 220px;
  border: 1px solid rgba(12, 109, 179, 0.08);
  display: flex;
  flex-direction: column;
  gap: 10px;
}

h3 {
  margin: 0;
  font-size: 18px;
}

.card__meta {
  display: flex;
  align-items: center;
  gap: 10px;
}

.price {
  color: #0f172a;
  font-weight: 800;
}

.meta {
  color: var(--color-muted);
  font-weight: 600;
}

.tags {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
}

.tag {
  padding: 6px 10px;
  background: #f0f4ff;
  border-radius: 999px;
  color: #0c6db3;
  font-weight: 700;
  font-size: 13px;
}

.card__footer {
  margin-top: auto;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.primary {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 8px 12px;
  border-radius: 10px;
  background: #0c6db3;
  color: white;
  font-weight: 700;
}
</style>
