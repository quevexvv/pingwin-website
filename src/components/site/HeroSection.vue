<template>
  <section id="home" class="hero" aria-labelledby="hero-title">
    <span class="hero__badge">ТОП ИТ</span>
    <div>
      <p class="hero__label">Команда хакатона</p>
      <h1 id="hero-title">PingWin</h1>
      <p>Учимся на программе ТОП ИТ в ТПУ.<br>Делаем проекты вместе.</p>
      <a class="hero__link hero__link--projects" href="#projects">Смотреть проекты →</a>
      <a class="hero__link" href="#members">Участники ↓</a>
    </div>

    <div class="hero__illustration">
      <img src="/images/brand/hero-penguin.png" alt="" width="410" height="499">
    </div>
  </section>
</template>

<style scoped>

.hero {
  position: relative;
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 0.7fr);
  align-items: center;
  gap: 2rem;
  padding: 3.5rem clamp(1.25rem, 4vw, 3.5rem) 2rem;
  border-radius: 1rem;
  background: #123d32;
  color: #fffbed;
  font-family: system-ui, sans-serif;
}

.hero__badge {
  position: absolute;
  top: 1rem;
  right: 1rem;
  padding: 0.4rem 0.9rem;
  border-radius: 0.35rem;
  background: #ffb780;
  color: #123d32;
  font-size: 0.8rem;
  font-weight: 700;
}

.hero h1 {
  margin: 0;
  font-size: clamp(3rem, 9vw, 7rem);
  line-height: 1;
}

.hero__label {
  margin-top: 0;
  font-size: 0.75rem;
  text-transform: uppercase;
}

.hero__link {
  display: inline-block;
  margin-top: 0.75rem;
  padding: 0.65rem 1rem;
  border: 1px solid currentColor;
  border-radius: 0.4rem;
  color: inherit;
}

.hero__illustration {
  display: grid;
  place-items: center;
  width: min(100%, 20rem);
  aspect-ratio: 1;
  justify-self: center;
  border-radius: 50%;
  background: #d6e7cf;
}

.hero__illustration img {
  width: 65%;
  height: auto;
}
.hero__link--projects {
  margin-inline-end: 0.75rem;
  border-color: #ffb17d;
  background: #ffb17d;
  color: #102a23;
  text-decoration: none;
}

@media (max-width: 640px) {
  .hero {
    grid-template-columns: 1fr;
  }
}
</style>