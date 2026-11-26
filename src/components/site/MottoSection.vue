<template>
  <section class="motto" aria-labelledby="motto-title">
    <h2 id="motto-title">Наш девиз</h2>
    <p>«Обед — это святое. Работа не волк, в лес не убежит.»</p>

    <img
      src="/images/brand/motto-penguin.png"
      alt=""
      width="372"
      height="484"
    >
  </section>
</template>

<style scoped>
.motto {
  position: relative;
  box-sizing: border-box;
  min-height: 8.75rem;
  margin-block: 2.25rem 3rem;
  padding: 1.25rem 9rem 1.5rem 1.5rem;
  border: 1px solid #cfd7c5;
  border-radius: 0.75rem;
  background: #fcf5e8;
  color: #102a23;
  
}

.motto h2 {
  margin: 0 0 1.5rem;
  font-size: 0.8rem;
  font-weight: 500;
  text-transform: uppercase;
}

.motto p {
  margin: 0;
  font-size: clamp(1.25rem, 3vw, 2.25rem);
  font-weight: 800;
  line-height: 1.15;
  font-family: var(--font-motto);
  font-weight: 800;
}

.motto img {
  position: absolute;
  inset-block-start: -3.25rem;
  inset-inline-end: 1.25rem;
  display: block;
  width: clamp(5rem, 9vw, 7rem);
  height: auto;
}

@media (max-width: 700px) {
  .motto {
    padding-inline: 1rem;
  }

  .motto h2 {
    padding-inline-end: 5rem;
  }

  .motto img {
    inset-block-start: -2.5rem;
    inset-inline-end: 0.75rem;
    width: clamp(3.75rem, 12vw, 4.5rem);
  }
}
</style>