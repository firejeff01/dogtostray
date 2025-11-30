<script setup lang="ts">
import ContentGrid from '@/components/common/ContentGrid.vue';
import SectionTitle from '@/components/common/SectionTitle.vue';
import { programPackages } from '@/data/mock';
</script>

<template>
  <div class="page">
    <SectionTitle
      title="課程方案"
      subtitle="多堂課打包優惠，幫你規劃學習路徑"
      action-label="單堂課"
      action-to="/programs"
    />
    <ContentGrid :items="programPackages" route-base="/program-packages" action-label="查看方案" />
  </div>
</template>
