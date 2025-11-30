<script setup lang="ts">
import { computed } from 'vue';
import { RouterLink, useRoute } from 'vue-router';
import SectionTitle from '@/components/common/SectionTitle.vue';
import { projects } from '@/data/mock';

const route = useRoute();
const project = computed(() => projects.find((item) => item.id === route.params.id));
</script>

<template>
  <div class="page">
    <RouterLink class="text-muted" to="/projects">← 返回專案列表</RouterLink>
    <div v-if="project" class="surface section">
      <SectionTitle :title="project.title" :subtitle="project.description" />
      <div class="pill" v-if="project.category">{{ project.category }}</div>
      <p class="text-muted">標籤：{{ project.tags?.join(' · ') || '無' }}</p>
      <p>此頁為靜態樣板，後續可補上專案里程碑與合作夥伴資訊。</p>
    </div>
    <div v-else class="surface section">
      <p>找不到專案。</p>
      <RouterLink class="primary" to="/projects">回列表</RouterLink>
    </div>
  </div>
</template>
