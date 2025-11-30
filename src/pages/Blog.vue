<script setup lang="ts">
import ContentGrid from '@/components/common/ContentGrid.vue';
import SectionTitle from '@/components/common/SectionTitle.vue';
import { posts } from '@/data/mock';
</script>

<template>
  <div class="page">
    <SectionTitle title="Blog" subtitle="課程筆記、案例拆解、生活觀察" />
    <ContentGrid :items="posts" route-base="/posts" action-label="閱讀文章" />
  </div>
</template>
