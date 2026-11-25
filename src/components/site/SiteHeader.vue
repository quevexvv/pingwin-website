<script setup lang="ts">
import { ref } from 'vue'

const dancePaused = ref(false)
</script>


<template>
  <header>
    <div class="header-bar">
      <a class="header-bar__brand" href="#home">
        <img src="/images/brand/hero-penguin.png" alt="" width="410" height="499">
        <strong>PingWin</strong>
      </a>

      <span class="header-bar__program">ТОП ИТ / ТПУ</span>

      <div class="header-bar__dance">
        <picture>
          <source media="(prefers-reduced-motion: no-preference)" srcset="/images/brand/header-penguins.gif">
          <img src="/images/brand/header-penguins.png" alt="" width="432" height="156">
        </picture>
      </div>
    </div>

    <nav class="site-dock" aria-label="Основное меню">
      <a href="#home">
        <span class="site-dock__icon" aria-hidden="true">
          <svg viewBox="0 0 24 24" width="16" height="16">
            <path d="M3 11 12 3l9 8h-3v9h-4v-6h-4v6H6v-9z" />
          </svg>
        </span>
        Главная
      </a>

      <a href="#projects">
        <span class="site-dock__icon site-dock__icon--projects" aria-hidden="true">
          <svg viewBox="0 0 30 30" width="16" height="16">
            <path
              d="M2 6L12 6L16 10L26 10C28 10 29 11 29 13L29 24C29 26 28 27 26 27L4 27C2 27 1 26 1 24L1 10C1 7.33 1.33 6 2 6Z" />
          </svg>
        </span>
        Проекты
      </a>

      <a href="#members">
        <span class="site-dock__icon site-dock__icon--team" aria-hidden="true">
          <svg viewBox="0 0 24 24" width="16" height="16">
            <circle cx="12" cy="7" r="4" />
            <path d="M4 21v-2a8 8 0 0 1 16 0v2z" />
          </svg>
        </span>
        Команда
      </a>

      <a href="#contacts">
        <span class="site-dock__icon site-dock__icon--contacts" aria-hidden="true">
          <svg viewBox="0 0 24 24" width="16" height="16">
            <path d="M2 4h20v2l-10 7L2 6zm0 5 10 7 10-7v11H2z" />
          </svg>
        </span>
        Контакты
      </a>
    </nav>
  </header>
</template>

<style scoped>
.site-dock {
  position: fixed;
  z-index: 10;
  bottom: calc(1rem + env(safe-area-inset-bottom, 0px));
  left: 50%;
  transform: translateX(-50%);
  display: flex;
  gap: 0.25rem;
  box-sizing: border-box;
  max-width: calc(100% - 2rem);
  padding: 0.5rem;
  border-radius: 1rem;
  background: #fff;
  box-shadow: 0 6px 20px #123d3230;
  font-family: system-ui, sans-serif;
}

.site-dock a {
  display: grid;
  justify-items: center;
  gap: 0.25rem;
  min-width: 3.75rem;
  min-height: 44px;
  padding: 0.25rem;
  border-radius: 0.5rem;
  color: #123d32;
  font-size: 0.75rem;
  text-decoration: none;
}

.site-dock a:hover {
  text-decoration: underline;
}

.site-dock__icon {
  display: grid;
  place-items: center;
  width: 2rem;
  height: 2rem;
  border-radius: 0.5rem;
  background: #b8db82;
}

.site-dock__icon--team {
  background: #ffb780;
}

.site-dock__icon--contacts {
  background: #d6e7cf;
}

.site-dock__icon svg {
  width: 1rem;
  height: 1rem;
  fill: currentColor;
}

.site-dock__icon--projects {
  background: #acddd3;
}

.header-bar,
.header-bar__brand,
.header-bar__dance {
  display: flex;
  align-items: center;
}

.header-bar {
  flex-wrap: wrap;
  gap: 0.5rem clamp(0.75rem, 3vw, 1.5rem);
  min-height: 3.5rem;
  padding: 0.5rem clamp(0.75rem, 2vw, 1.5rem);
  color: #102a23;
  font-family: system-ui, sans-serif;
  box-sizing: border-box;
  margin-block: 0.75rem 1rem;
  border: 1px solid #d1d9c6;
  border-radius: 10px;
  background: #fff;
}

.header-bar__brand {
  gap: 0.5rem;
  color: inherit;
  text-decoration: none;
}

.header-bar__brand img {
  width: 2rem;
  height: auto;
}

.header-bar__program {
  font-size: 0.75rem;
}

.header-bar__dance {
  gap: 0.25rem;
  margin-inline-start: auto;
}

.header-bar__dance img {
  display: block;
  width: clamp(4rem, 12vw, 9.6875rem);
  height: auto;
}

.header-bar__pause {
  min-width: 44px;
  min-height: 44px;
  border: 0;
  border-radius: 0.5rem;
  background: transparent;
  color: inherit;
  cursor: pointer;
}

@media (prefers-reduced-motion: reduce) {
  .header-bar__pause {
    display: none;
  }
}
</style>