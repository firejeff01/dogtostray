<script setup lang="ts">
import ContentGrid from '@/components/common/ContentGrid.vue';
import SectionTitle from '@/components/common/SectionTitle.vue';
import { villagersHighlights } from '@/data/mock';
</script>

<template>
  <div class="page">
    <SectionTitle title="村民計畫" subtitle="社群共學、挑戰與作業回饋" />
    <ContentGrid :items="villagersHighlights" :route-base="undefined" />
    <div class="surface section">
      <p class="text-muted">加入村民計畫，可參與每月挑戰、教練作業回饋與社群直播。</p>
      <p>此頁未串接會員系統，後續可接入登入與方案購買流程。</p>
    </div>
  </div>
</template>
