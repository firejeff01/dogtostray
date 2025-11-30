<script setup lang="ts">
import ContentGrid from '@/components/common/ContentGrid.vue';
import SectionTitle from '@/components/common/SectionTitle.vue';
import { podcastAlbums, podcasts } from '@/data/mock';
</script>

<template>
  <div class="page">
    <SectionTitle title="Podcast" subtitle="犬貓行為與飼養心得，隨時收聽" />
    <ContentGrid :items="podcastAlbums" route-base="/podcast-albums" action-label="查看專輯" />
    <div class="section">
      <SectionTitle title="單集列表" subtitle="最新上架" />
      <ContentGrid :items="podcasts" route-base="/podcasts" action-label="播放" />
    </div>
  </div>
</template>
