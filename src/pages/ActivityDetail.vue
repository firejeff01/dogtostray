<script setup lang="ts">
import { computed } from 'vue';
import { RouterLink, useRoute } from 'vue-router';
import SectionTitle from '@/components/common/SectionTitle.vue';
import { activities } from '@/data/mock';

const route = useRoute();
const activity = computed(() => activities.find((item) => item.id === route.params.id));
</script>

<template>
  <div class="page">
    <RouterLink class="text-muted" to="/activities">← 返回活動列表</RouterLink>
    <div v-if="activity" class="surface section">
      <SectionTitle :title="activity.title" :subtitle="activity.description" />
      <div class="pill" v-if="activity.category">{{ activity.category }}</div>
      <p class="text-muted">資訊：{{ activity.meta || '更新中' }}</p>
      <p class="text-muted">標籤：{{ activity.tags?.join(' · ') || '無' }}</p>
      <p>此為前端樣板；活動詳情與報名流程待後端串接。</p>
    </div>
    <div v-else class="surface section">
      <p>找不到活動。</p>
      <RouterLink class="primary" to="/activities">回列表</RouterLink>
    </div>
  </div>
</template>
