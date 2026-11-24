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
  display: grid;
  grid-template-columns: minmax(0, 1fr) clamp(56px, 9vw, 100px);
  align-items: center;
  gap: 1rem;
  margin-block: 1.5rem;
  padding: 1rem;
  border: 1px solid #e9deca;
  border-radius: 0.75rem;
  background: #fcf4e6;
  color: #123d32;
  font-family: system-ui, sans-serif;
}

.motto h2 {
  margin: 0 0 0.5rem;
  font-size: 0.75rem;
  text-transform: uppercase;
}

.motto p {
  margin: 0;
  font-size: clamp(1rem, 2.4vw, 1.5rem);
  font-weight: 700;
}

.motto img {
  display: block;
  width: 100%;
  height: auto;
}
</style>