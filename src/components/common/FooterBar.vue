<template>
  <footer class="footer">
    <div class="footer__inner">
      <div>
        <h3>Dogtor Stray</h3>
        <p class="text-muted">陪伴毛孩與你一起學習、生活、冒險。</p>
      </div>
      <div class="footer__cols">
        <div>
          <p class="label">探索</p>
          <RouterLink to="/programs">課程</RouterLink>
          <RouterLink to="/program-packages">課程方案</RouterLink>
          <RouterLink to="/activities">活動</RouterLink>
          <RouterLink to="/projects">專案</RouterLink>
        </div>
        <div>
          <p class="label">支援</p>
          <RouterLink to="/faq">FAQ</RouterLink>
          <RouterLink to="/terms_">使用條款</RouterLink>
          <RouterLink to="/privacy">隱私權政策</RouterLink>
        </div>
        <div>
          <p class="label">社群</p>
          <RouterLink to="/villagers">村民計畫</RouterLink>
          <RouterLink to="/DogShop">DogShop</RouterLink>
          <RouterLink to="/join_us">加入團隊</RouterLink>
        </div>
      </div>
    </div>
    <div class="footer__bottom">
      <span>© 2024 Dogtor Stray. All rights reserved.</span>
      <div class="footer__links">
        <RouterLink to="/podcast">Podcast</RouterLink>
        <RouterLink to="/blog">Blog</RouterLink>
      </div>
    </div>
  </footer>
</template>

<style scoped>
.footer {
  margin-top: 48px;
  padding: 32px 24px 24px;
  background: #0c213a;
  color: #e5ecf5;
}

.footer__inner {
  max-width: 1200px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: 1fr 2fr;
  gap: 24px;
}

.footer__cols {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(140px, 1fr));
  gap: 16px;
}

.footer a {
  display: inline-block;
  color: #e5ecf5;
  margin: 6px 0;
}

.footer a:hover {
  color: #a7d8ff;
}

.label {
  color: #7ca8d6;
  font-weight: 700;
  margin-bottom: 6px;
}

.footer__bottom {
  max-width: 1200px;
  margin: 24px auto 0;
  border-top: 1px solid rgba(255, 255, 255, 0.08);
  padding-top: 16px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  color: #97b8d5;
}

.footer__links {
  display: flex;
  gap: 12px;
}

@media (max-width: 900px) {
  .footer__inner {
    grid-template-columns: 1fr;
  }

  .footer__bottom {
    flex-direction: column;
    align-items: flex-start;
    gap: 8px;
  }
}
</style>
