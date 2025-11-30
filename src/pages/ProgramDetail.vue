<script setup lang="ts">
import { computed } from 'vue';
import { RouterLink, useRoute } from 'vue-router';
import SectionTitle from '@/components/common/SectionTitle.vue';
import { programs } from '@/data/mock';

const route = useRoute();
const program = computed(() => programs.find((item) => item.id === route.params.id));
</script>

<template>
  <div class="page">
    <RouterLink class="text-muted" to="/programs">← 返回課程列表</RouterLink>
    <div v-if="program" class="surface section">
      <SectionTitle :title="program.title" :subtitle="program.description" />
      <div class="pill" v-if="program.category">{{ program.category }}</div>
      <p class="text-muted">價格：{{ program.price || '敬請期待' }}</p>
      <p class="text-muted">標籤：{{ program.tags?.join(' · ') || '無' }}</p>
      <p>此頁僅呈現前端樣板，未串接後端 API。</p>
    </div>
    <div v-else class="surface section">
      <p>找不到對應的課程。</p>
      <RouterLink class="primary" to="/programs">回列表</RouterLink>
    </div>
  </div>
</template>
