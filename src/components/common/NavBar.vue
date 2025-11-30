<script setup lang="ts">
import { ref } from 'vue';
import { RouterLink, useRoute } from 'vue-router';

const isMenuOpen = ref(false);
const route = useRoute();

const links = [
  { label: '課程', to: '/programs' },
  { label: '課程方案', to: '/program-packages' },
  { label: '活動', to: '/activities' },
  { label: '專案', to: '/projects' },
  { label: '商品', to: '/merchandises' },
  { label: 'Podcast', to: '/podcast' },
  { label: 'Blog', to: '/blog' },
  { label: '加入我們', to: '/join_us' },
];

const isActive = (to: string) => route.path.startsWith(to);
</script>

<template>
  <header class="nav">
    <div class="nav__inner">
      <RouterLink to="/" class="nav__brand">
        <span class="brand-dot" />
        Dogtor Stray
        <span class="brand-badge">Beta</span>
      </RouterLink>

      <nav class="nav__links" :class="{ 'nav__links--open': isMenuOpen }">
        <RouterLink
          v-for="link in links"
          :key="link.to"
          :to="link.to"
          class="nav__link"
          :class="{ 'nav__link--active': isActive(link.to) }"
          @click="isMenuOpen = false"
        >
          {{ link.label }}
        </RouterLink>
      </nav>

      <div class="nav__actions">
        <RouterLink class="ghost" to="/faq"> FAQ </RouterLink>
        <RouterLink class="primary" to="/villagers"> 社群入口 </RouterLink>
        <button class="burger" type="button" @click="isMenuOpen = !isMenuOpen">
          <span />
          <span />
          <span />
        </button>
      </div>
    </div>
  </header>
</template>

<style scoped>
.nav {
  position: sticky;
  top: 0;
  z-index: 20;
  backdrop-filter: blur(10px);
  background: rgba(246, 247, 251, 0.86);
  border-bottom: 1px solid rgba(12, 109, 179, 0.08);
}

.nav__inner {
  max-width: 1200px;
  margin: 0 auto;
  padding: 14px 20px;
  display: flex;
  align-items: center;
  gap: 14px;
}

.nav__brand {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  font-weight: 800;
  color: #0c213a;
}

.brand-dot {
  width: 12px;
  height: 12px;
  border-radius: 50%;
  background: linear-gradient(120deg, #0c6db3, #38bdf8);
  box-shadow: 0 0 0 6px rgba(12, 109, 179, 0.15);
}

.brand-badge {
  background: #e5f2ff;
  color: #0c6db3;
  padding: 4px 8px;
  border-radius: 999px;
  font-size: 12px;
  font-weight: 700;
}

.nav__links {
  display: flex;
  gap: 12px;
  margin-left: 24px;
}

.nav__link {
  padding: 8px 12px;
  border-radius: 10px;
  font-weight: 600;
  color: #0f172a;
}

.nav__link:hover {
  background: rgba(12, 109, 179, 0.08);
  color: #0c6db3;
}

.nav__link--active {
  background: #0c6db3;
  color: white;
}

.nav__actions {
  margin-left: auto;
  display: flex;
  align-items: center;
  gap: 10px;
}

.primary,
.ghost {
  border-radius: 999px;
  padding: 8px 14px;
  font-weight: 700;
  border: 1px solid transparent;
}

.primary {
  background: linear-gradient(120deg, #0c6db3, #0ea5e9);
  color: white;
  box-shadow: 0 10px 30px rgba(12, 109, 179, 0.25);
}

.ghost {
  border-color: rgba(12, 109, 179, 0.2);
  color: #0c6db3;
}

.burger {
  display: none;
  background: white;
  border: 1px solid rgba(12, 109, 179, 0.2);
  border-radius: 10px;
  padding: 8px;
  cursor: pointer;
}

.burger span {
  display: block;
  width: 16px;
  height: 2px;
  background: #0f172a;
}

.burger span + span {
  margin-top: 4px;
}

@media (max-width: 900px) {
  .nav__links {
    position: absolute;
    top: 64px;
    left: 16px;
    right: 16px;
    padding: 10px;
    background: #ffffff;
    border-radius: 14px;
    box-shadow: 0 12px 36px rgba(15, 23, 42, 0.12);
    flex-wrap: wrap;
    display: none;
  }

  .nav__links--open {
    display: flex;
  }

  .burger {
    display: inline-flex;
  }

  .nav__actions .ghost {
    display: none;
  }
}
</style>
