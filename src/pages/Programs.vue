<script setup lang="ts">
import ContentGrid from '@/components/common/ContentGrid.vue';
import SectionTitle from '@/components/common/SectionTitle.vue';
import { programs } from '@/data/mock';
</script>

<template>
  <div class="page">
    <SectionTitle
      title="課程列表"
      subtitle="線上課程，購買後立即觀看，沒有期限"
      action-label="課程方案"
      action-to="/program-packages"
    />
    <ContentGrid :items="programs" route-base="/programs" action-label="課程介紹" />
  </div>
</template>
