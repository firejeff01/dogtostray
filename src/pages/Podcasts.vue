<script setup lang="ts">
import ContentGrid from '@/components/common/ContentGrid.vue';
import SectionTitle from '@/components/common/SectionTitle.vue';
import { podcasts } from '@/data/mock';
</script>

<template>
  <div class="page">
    <SectionTitle title="Podcast 單集" subtitle="行為、照護、案例分享" />
    <ContentGrid :items="podcasts" route-base="/podcasts" action-label="播放" />
  </div>
</template>
