<script setup lang="ts">
import ContentGrid from '@/components/common/ContentGrid.vue';
import SectionTitle from '@/components/common/SectionTitle.vue';
import { creators } from '@/data/mock';
</script>

<template>
  <div class="page">
    <SectionTitle title="講師 / 創作者" subtitle="與我們合作的訓練師、獸醫師與夥伴" />
    <ContentGrid :items="creators" route-base="/creators" action-label="查看檔案" />
  </div>
</template>
