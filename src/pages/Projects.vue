<script setup lang="ts">
import ContentGrid from '@/components/common/ContentGrid.vue';
import SectionTitle from '@/components/common/SectionTitle.vue';
import { projects } from '@/data/mock';
</script>

<template>
  <div class="page">
    <SectionTitle title="專案" subtitle="我們推動的倡議與合作計畫" />
    <ContentGrid :items="projects" route-base="/projects" action-label="查看專案" />
  </div>
</template>
