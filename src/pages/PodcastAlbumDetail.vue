<script setup lang="ts">
import { computed } from 'vue';
import { RouterLink, useRoute } from 'vue-router';
import SectionTitle from '@/components/common/SectionTitle.vue';
import { podcastAlbums } from '@/data/mock';

const route = useRoute();
const album = computed(() => podcastAlbums.find((item) => item.id === route.params.id));
</script>

<template>
  <div class="page">
    <RouterLink class="text-muted" to="/podcast-albums">← 返回專輯</RouterLink>
    <div v-if="album" class="surface section">
      <SectionTitle :title="album.title" :subtitle="album.description" />
      <div class="pill" v-if="album.category">{{ album.category }}</div>
      <p class="text-muted">此為靜態頁面；串接後可呈現單集清單與播放控制。</p>
    </div>
    <div v-else class="surface section">
      <p>找不到專輯。</p>
      <RouterLink class="primary" to="/podcast-albums">回列表</RouterLink>
    </div>
  </div>
</template>
