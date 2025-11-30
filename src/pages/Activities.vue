<script setup lang="ts">
import ContentGrid from '@/components/common/ContentGrid.vue';
import SectionTitle from '@/components/common/SectionTitle.vue';
import { activities } from '@/data/mock';
</script>

<template>
  <div class="page">
    <SectionTitle title="活動" subtitle="直播、實體工作坊、社群 QA" />
    <ContentGrid :items="activities" route-base="/activities" action-label="查看活動" />
  </div>
</template>
