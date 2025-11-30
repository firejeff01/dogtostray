<script setup lang="ts">
import ContentGrid from '@/components/common/ContentGrid.vue';
import SectionTitle from '@/components/common/SectionTitle.vue';
import { merchandises } from '@/data/mock';
</script>

<template>
  <div class="page">
    <SectionTitle title="DogShop 商品" subtitle="訓練輔助、日常照護、周邊選品" />
    <ContentGrid :items="merchandises" route-base="/merchandises" action-label="查看商品" />
  </div>
</template>
