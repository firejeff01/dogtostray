<script setup lang="ts">
import FaqList from '@/components/common/FaqList.vue';
import SectionTitle from '@/components/common/SectionTitle.vue';
import { faqs } from '@/data/mock';
</script>

<template>
  <div class="page">
    <SectionTitle title="FAQ" subtitle="常見問題" />
    <FaqList :items="faqs" />
  </div>
</template>
