<script setup lang="ts">
import ContentGrid from '@/components/common/ContentGrid.vue';
import SectionTitle from '@/components/common/SectionTitle.vue';
import { merchandises } from '@/data/mock';
</script>

<template>
  <div class="page">
    <SectionTitle title="DogShop" subtitle="選品與周邊" action-label="全部商品" action-to="/merchandises" />
    <ContentGrid :items="merchandises" route-base="/merchandises" action-label="查看商品" />
  </div>
</template>
