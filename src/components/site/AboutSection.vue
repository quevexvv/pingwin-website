<template>
  <section id="about" class="about" aria-labelledby="about-title">
    <h2 id="about-title">О команде</h2>

    <p>
      Нас трое, и все мы учимся на программе ТОП ИТ в Томском политехе.
      Участвуем в хакатоне, чтобы вместе решить практическую задачу
      и собрать работающий прототип
    </p>

    <div class="about__image">
      <img
        src="/images/brand/about-penguin.png"
        alt=""
        width="660"
        height="621"
      >
    </div>
  </section>
</template>

<style scoped>
.about {
  position: relative;
  box-sizing: border-box;
  display: grid;
  grid-template-columns: minmax(0, 0.9fr) minmax(0, 1.1fr);
  align-items: start;
  gap: 1.25rem;
  min-height: 13.5rem;
  padding: 1.75rem 1.5rem;
  overflow: hidden;
  border: 1px solid #cfd7c5;
  border-radius: 0.75rem;
  background: #fcfbee;
  color: #102a23;
  font-family: system-ui, sans-serif;
}

.about h2 {
  margin: 0;
  font-size: clamp(2rem, 4vw, 3.25rem);
  line-height: 1.05;
}

.about p {
  max-width: 50ch;
  margin: 0;
  font-size: clamp(1rem, 1.7vw, 1.375rem);
  line-height: 1.5;
}

.about__image {
  position: absolute;
  inset-block-end: 0;
  inset-inline-start: 35%;
  transform: translateX(-50%);
  display: flex;
  align-items: flex-end;
  justify-content: center;
  width: clamp(7rem, 14vw, 10.5rem);
  aspect-ratio: 1.4;
  border-radius: 50%;
  background: #d6e7cf;
}

.about__image img {
  display: block;
  width: 76%;
  height: auto;
}

@media (max-width: 700px) {
  .about {
    grid-template-columns: 1fr;
    gap: 1rem;
    padding: 1.25rem 1rem 0;
  }

  .about__image {
    position: static;
    transform: none;
    justify-self: center;
  }
}
</style>