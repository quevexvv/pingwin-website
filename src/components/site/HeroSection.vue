<template>
  <section id="home" class="hero" aria-labelledby="hero-title">
    <span class="hero__badge">ТОП ИТ</span>

    <div class="hero__content">
      <p class="hero__label">Команда хакатона</p>
      <h1 id="hero-title">PingWin</h1>

      <p class="hero__description">
        Учимся на программе ТОП ИТ в ТПУ.<br>
        Делаем проекты вместе.
      </p>

      <div class="hero__actions">
        <a class="hero__link hero__link--projects" href="#projects">
          Смотреть проекты
        </a>
        <a class="hero__link" href="#members">Участники</a>
        <a class="hero__link" href="#skills">Навыки</a>
      </div>
    </div>

    <div class="hero__illustration">
      <img src="/images/brand/hero-penguin.png" alt="" width="410" height="499">
    </div>
  </section>
</template>

<style scoped>
.hero {
  position: relative;
  box-sizing: border-box;
  display: grid;
  grid-template-columns: minmax(0, 1.45fr) minmax(0, 1fr);
  gap: clamp(1rem, 2.5vw, 2rem);
  min-height: 30rem;
  padding: 1.5rem clamp(1.25rem, 2.5vw, 2rem) 2.75rem;
  border-radius: 1rem;
  background: #103e32;
  color: #fcfbee;
}

.hero__badge {
  position: absolute;
  inset-block-start: 1.4rem;
  inset-inline-end: clamp(1.25rem, 2.5vw, 2rem);
  min-width: 6rem;
  padding: 0.55rem 0.9rem;
  border: 1px solid #efceaa;
  border-radius: 0.35rem;
  background: #ffb17d;
  color: #102a23;
  text-align: center;
}

.hero__content {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
}

.hero__label {
  margin: 0;
  font-size: 0.8rem;
  text-transform: uppercase;
}

.hero h1 {
  margin: clamp(1.25rem, 2.5vw, 2rem) 0 0;
  font-size: clamp(3.5rem, 10.5vw, 8.5rem);
  line-height: 0.95;
  font-family: var(--font-brand);
  font-weight: 400;
}

.hero__description {
  margin: clamp(1.5rem, 4vw, 3.25rem) 0 0;
  color: #d6e7cf;
  font-size: clamp(1rem, 1.8vw, 1.375rem);
  line-height: 1.4;
}

.hero__actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem clamp(1rem, 2.5vw, 1.875rem);
  margin-top: auto;
  padding-top: clamp(1.5rem, 4vw, 3.5rem);
}

.hero__link {
  box-sizing: border-box;
  display: inline-flex;
  align-items: center;
  min-height: 44px;
  padding: 0.65rem 0.85rem;
  border: 1px solid #d6e7cf;
  border-radius: 0.4rem;
  background: #175441;
  color: #fcfbee;
  text-decoration: none;
  font-weight: 700;
}

.hero__link:hover {
  background: #20654f;
}

.hero__link--projects {
  border-color: #ffb17d;
  background: #ffb17d;
  color: #102a23;
}

.hero__link--projects:hover {
  background: #ffc195;
}

.hero__link:focus-visible {
  outline: 2px solid #fcfbee;
  outline-offset: 3px;
}

.hero__illustration {
  position: relative;
  display: grid;
  place-items: center;
  align-self: center;
  justify-self: center;
  width: min(100%, 22.75rem);
  aspect-ratio: 1.04;
  margin-top: 1.5rem;
  border-radius: 50%;
  background: #d6e7cf;
}

.hero__illustration::before {
  position: absolute;
  inset: auto 15% 11%;
  height: 7%;
  border-radius: 50%;
  background: #b1c8ad;
  content: '';
}

.hero__illustration::after {
  position: absolute;
  inset-block-start: 12%;
  inset-inline-end: -1.25rem;
  width: clamp(1.5rem, 4vw, 3rem);
  aspect-ratio: 1;
  background: #ffb17d;
  clip-path: polygon(50% 0, 61% 39%, 100% 50%, 61% 61%, 50% 100%, 39% 61%, 0 50%, 39% 39%);
  content: '';
}

.hero__illustration img {
  position: relative;
  display: block;
  width: 71%;
  height: auto;
}

@media (max-width: 760px) {
  .hero {
    grid-template-columns: 1fr;
    min-height: 0;
    padding-bottom: 1.5rem;
  }

  .hero__label {
    padding-inline-end: 7.5rem;
  }

  .hero__badge {
    min-width: 0;
  }

  .hero__illustration {
    width: min(85%, 18rem);
    margin-top: 0.5rem;
  }

  .hero__illustration::after {
    inset-inline-end: 0;
  }
}
</style>