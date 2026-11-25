<template>
  <section class="motto" aria-labelledby="motto-title">
    <div>
      <h2 id="motto-title">Наш девиз</h2>
      <p>«Обед — это святое. Работа не волк, в лес не убежит.»</p>
    </div>

    <img src="/images/brand/motto-penguin.png" alt="" width="372" height="484">
  </section>
</template>

<style scoped>
.motto {
  position: relative;
  box-sizing: border-box;
  min-height: 8.75rem;
  margin-block: 2.5rem 3rem;
  padding: 1.25rem clamp(5rem, 13vw, 10rem) 1.5rem 1.5rem;
  border: 1px solid #d1dac6;
  border-radius: 0.75rem;
  background: #fcf4e6;
  color: #112d25;
  font-family: system-ui, sans-serif;
}

.motto h2 {
  margin: 0 0 1.25rem;
  font-size: 0.8rem;
  font-weight: 500;
  text-transform: uppercase;
}

.motto p {
  margin: 0;
  font-size: clamp(1.25rem, 3vw, 2.25rem);
  font-weight: 800;
  line-height: 1.15;
}

.motto img {
  position: absolute;
  top: -2.5rem;
  right: 1.5rem;
  width: clamp(4rem, 8vw, 6.5rem);
  height: auto;
}

@media (max-width: 700px) {
  .motto img {
    top: -1.25rem;
    right: 0.75rem;
  }
}
</style>