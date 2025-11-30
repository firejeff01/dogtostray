<script setup lang="ts">
import ContentGrid from '@/components/common/ContentGrid.vue';
import FaqList from '@/components/common/FaqList.vue';
import HeroSection from '@/components/common/HeroSection.vue';
import SectionTitle from '@/components/common/SectionTitle.vue';
import { activities, faqs, heroBanners, merchandises, posts, programs, projects } from '@/data/mock';

const hero = heroBanners[0];
</script>

<template>
  <div class="page">
    <HeroSection v-if="hero" v-bind="hero" />

    <section class="section">
      <SectionTitle title="熱門課程" subtitle="用正向教養陪伴毛孩" action-label="全部課程" action-to="/programs" />
      <ContentGrid :items="programs" route-base="/programs" action-label="課程介紹" />
    </section>

    <section class="section">
      <SectionTitle
        title="活動 / 專案"
        subtitle="直播 QA、實體工作坊，以及我們正在推動的友善計畫"
        action-label="更多活動"
        action-to="/activities"
      />
      <ContentGrid :items="[...activities, ...projects]" route-base="/activities" action-label="查看" />
    </section>

    <section class="section">
      <SectionTitle title="好物選品" subtitle="訓練輔助、日常照護" action-label="全部商品" action-to="/merchandises" />
      <ContentGrid :items="merchandises" route-base="/merchandises" action-label="購買" />
    </section>

    <section class="section">
      <SectionTitle title="最新文章" subtitle="課程筆記、行為觀察與案例" action-label="前往 Blog" action-to="/blog" />
      <ContentGrid :items="posts" route-base="/posts" action-label="閱讀" />
    </section>

    <section class="section">
      <SectionTitle title="常見問題" />
      <FaqList :items="faqs" />
    </section>
  </div>
</template>
