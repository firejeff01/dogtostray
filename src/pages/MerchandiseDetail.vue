<script setup lang="ts">
import { computed } from 'vue';
import { RouterLink, useRoute } from 'vue-router';
import SectionTitle from '@/components/common/SectionTitle.vue';
import { merchandises } from '@/data/mock';

const route = useRoute();
const merchandise = computed(() => merchandises.find((item) => item.id === route.params.id));
</script>

<template>
  <div class="page">
    <RouterLink class="text-muted" to="/merchandises">← 返回商品列表</RouterLink>
    <div v-if="merchandise" class="surface section">
      <SectionTitle :title="merchandise.title" :subtitle="merchandise.description" />
      <div class="pill" v-if="merchandise.category">{{ merchandise.category }}</div>
      <p class="text-muted">價格：{{ merchandise.price || '敬請期待' }}</p>
      <p class="text-muted">標籤：{{ merchandise.tags?.join(' · ') || '無' }}</p>
      <p>此頁為前端展示，之後可串接庫存與購物車流程。</p>
    </div>
    <div v-else class="surface section">
      <p>找不到商品。</p>
      <RouterLink class="primary" to="/merchandises">回列表</RouterLink>
    </div>
  </div>
</template>
