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


      <a href="#members">
        <span class="site-dock__icon site-dock__icon--team" aria-hidden="true">
          <svg viewBox="0 0 24 24" width="16" height="16">
            <circle cx="12" cy="7" r="4" />
            <path d="M4 21v-2a8 8 0 0 1 16 0v2z" />
          </svg>
        </span>
        Команда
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
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 0.25rem;
  box-sizing: border-box;
  width: min(28rem, calc(100% - 1.5rem));
  padding: 0.5rem clamp(0.375rem, 2vw, 0.875rem);
  border: 1px solid #b9cbb6;
  border-radius: 1.6rem;
  background: #fff;
  box-shadow: 0 6px 20px #123d3230;
}

.site-dock a {
  display: grid;
  justify-items: center;
  align-content: start;
  gap: 0.375rem;
  min-width: 0;
  min-height: 44px;
  padding: 0.25rem 0.125rem;
  border-radius: 0.75rem;
  color: #102a23;
  font-size: clamp(0.75rem, 2.8vw, 1.0625rem);
  line-height: 1.2;
  text-align: center;
  text-decoration: none;
}

.site-dock__icon {
  display: grid;
  place-items: center;
  width: clamp(2rem, 8vw, 3.25rem);
  aspect-ratio: 1;
  border-radius: 0.75rem;
  background: #b8db82;
}

.site-dock a:hover {
  background: #eff4ed;
}

.site-dock a:focus-visible {
  outline: 2px solid #477e73;
  outline-offset: 2px;
}

.site-dock__icon--team {
  background: #ffb780;
}

.site-dock__icon--contacts {
  background: #d6e7cf;
}

.site-dock__icon svg {
  width: 55%;
  height: 55%;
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
.header-bar__brand strong {
  font-family: var(--font-brand);
  font-weight: 400;
}

@media (prefers-reduced-motion: reduce) {
  .header-bar__pause {
    display: none;
  }
}
</style>