<script setup lang="ts">
import type { ContentItem } from '@/types/content';
import CardItem from './CardItem.vue';

const props = defineProps<{
  items: ContentItem[];
  routeBase?: string;
  actionLabel?: string;
}>();

const buildLink = (id: string) => {
  if (!props.routeBase) return undefined;
  return `${props.routeBase}/${id}`;
};
</script>

<template>
  <div class="grid grid-3">
    <CardItem
      v-for="item in items"
      :key="item.id"
      :item="item"
      :action-to="buildLink(item.id)"
      :action-label="actionLabel"
    />
  </div>
</template>
