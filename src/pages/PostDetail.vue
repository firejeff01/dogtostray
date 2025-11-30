<script setup lang="ts">
import { computed } from 'vue';
import { RouterLink, useRoute } from 'vue-router';
import SectionTitle from '@/components/common/SectionTitle.vue';
import { posts } from '@/data/mock';

const route = useRoute();
const post = computed(() => posts.find((item) => item.id === route.params.id));
</script>

<template>
  <div class="page">
    <RouterLink class="text-muted" to="/blog">← 返回 Blog</RouterLink>
    <div v-if="post" class="surface section">
      <SectionTitle :title="post.title" :subtitle="post.description" />
      <div class="pill" v-if="post.category">{{ post.category }}</div>
      <p class="text-muted">發布日期：{{ post.date || '更新中' }}</p>
      <p class="text-muted">標籤：{{ post.tags?.join(' · ') || '無' }}</p>
      <p>此為靜態文章範例，之後可串接 CMS / Markdown 內容。</p>
    </div>
    <div v-else class="surface section">
      <p>找不到文章。</p>
      <RouterLink class="primary" to="/blog">回列表</RouterLink>
    </div>
  </div>
</template>
