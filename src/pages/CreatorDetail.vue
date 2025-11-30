<script setup lang="ts">
import { computed } from 'vue';
import { RouterLink, useRoute } from 'vue-router';
import SectionTitle from '@/components/common/SectionTitle.vue';
import { creators } from '@/data/mock';

const route = useRoute();
const creator = computed(() => creators.find((item) => item.id === route.params.id));
</script>

<template>
  <div class="page">
    <RouterLink class="text-muted" to="/creators">← 返回講師列表</RouterLink>
    <div v-if="creator" class="surface section">
      <SectionTitle :title="creator.title" :subtitle="creator.description" />
      <div class="pill" v-if="creator.category">{{ creator.category }}</div>
      <p class="text-muted">標籤：{{ creator.tags?.join(' · ') || '無' }}</p>
      <p>之後可串接講師的課程列表、社群連結與經歷。</p>
    </div>
    <div v-else class="surface section">
      <p>找不到講師。</p>
      <RouterLink class="primary" to="/creators">回列表</RouterLink>
    </div>
  </div>
</template>
