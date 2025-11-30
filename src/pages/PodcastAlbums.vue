<script setup lang="ts">
import ContentGrid from '@/components/common/ContentGrid.vue';
import SectionTitle from '@/components/common/SectionTitle.vue';
import { podcastAlbums } from '@/data/mock';
</script>

<template>
  <div class="page">
    <SectionTitle title="Podcast 專輯" subtitle="精選主題長期更新" />
    <ContentGrid :items="podcastAlbums" route-base="/podcast-albums" action-label="專輯介紹" />
  </div>
</template>
