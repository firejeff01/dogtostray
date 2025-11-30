<script setup lang="ts">
import { RouterLink } from 'vue-router';
import type { HeroBanner } from '@/types/content';

defineProps<HeroBanner>();
</script>

<template>
  <section class="hero surface">
    <div class="hero__text">
      <div class="pill">犬貓行為 · 正向教養 · 線上村落</div>
      <h1>{{ title }}</h1>
      <p class="text-muted">{{ subtitle }}</p>
      <div class="hero__actions">
        <RouterLink class="primary" :to="ctaTo">
          {{ ctaLabel }}
        </RouterLink>
        <RouterLink v-if="secondaryLabel" class="ghost" :to="secondaryTo || '/'">
          {{ secondaryLabel }}
        </RouterLink>
      </div>
      <div class="hero__meta">
        <span>線上課程 / 實體活動 / 社群共學</span>
        <span>支持台灣犬貓友善</span>
      </div>
    </div>
    <div class="hero__card">
      <p class="hero__card-title">當週熱門</p>
      <ul>
        <li>放鬆與留置：焦慮犬三步練習</li>
        <li>貓咪環境豐富化 Checklist</li>
        <li>散步禮儀：鬆繩技巧全攻略</li>
      </ul>
    </div>
  </section>
</template>

<style scoped>
.hero {
  display: grid;
  grid-template-columns: 2fr 1fr;
  gap: 24px;
  padding: 28px;
  background: linear-gradient(120deg, rgba(12, 109, 179, 0.08), rgba(14, 165, 233, 0.06));
  border: 1px solid rgba(12, 109, 179, 0.08);
}

.hero__text h1 {
  margin: 12px 0;
  font-size: clamp(28px, 5vw, 38px);
}

.hero__actions {
  display: flex;
  gap: 12px;
  margin: 16px 0;
}

.hero__meta {
  display: flex;
  gap: 12px;
  flex-wrap: wrap;
  color: #0c6db3;
  font-weight: 600;
}

.hero__card {
  background: white;
  border-radius: var(--radius-lg);
  padding: 18px;
  border: 1px solid rgba(12, 109, 179, 0.08);
  box-shadow: var(--shadow-soft);
}

.hero__card-title {
  font-weight: 800;
  margin: 0 0 8px 0;
}

.hero__card ul {
  margin: 0;
  padding-left: 18px;
  color: #0f172a;
}

.hero__card li + li {
  margin-top: 6px;
}

.primary,
.ghost {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 10px 16px;
  border-radius: 12px;
  font-weight: 700;
  border: 1px solid transparent;
}

.primary {
  background: linear-gradient(120deg, #0c6db3, #0ea5e9);
  color: white;
}

.ghost {
  border-color: rgba(12, 109, 179, 0.25);
  color: #0c6db3;
}

@media (max-width: 900px) {
  .hero {
    grid-template-columns: 1fr;
  }
}
</style>
