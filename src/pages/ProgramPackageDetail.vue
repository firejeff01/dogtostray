<script setup lang="ts">
import { computed } from 'vue';
import { RouterLink, useRoute } from 'vue-router';
import SectionTitle from '@/components/common/SectionTitle.vue';
import { programPackages } from '@/data/mock';

const route = useRoute();
const pack = computed(() => programPackages.find((item) => item.id === route.params.id));
</script>

<template>
  <div class="page">
    <RouterLink class="text-muted" to="/program-packages">← 返回方案列表</RouterLink>
    <div v-if="pack" class="surface section">
      <SectionTitle :title="pack.title" :subtitle="pack.description" />
      <div class="pill" v-if="pack.category">{{ pack.category }}</div>
      <p class="text-muted">方案價格：{{ pack.price || '敬請期待' }}</p>
      <p class="text-muted">標籤：{{ pack.tags?.join(' · ') || '無' }}</p>
      <p>此頁為前端示意，等待後端規劃後接入真實內容。</p>
    </div>
    <div v-else class="surface section">
      <p>找不到方案。</p>
      <RouterLink class="primary" to="/program-packages">回列表</RouterLink>
    </div>
  </div>
</template>
