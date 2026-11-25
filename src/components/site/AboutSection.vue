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
  display: grid;
  grid-template-columns: 46% minmax(0, 1fr);
  gap: 1rem;
  box-sizing: border-box;
  min-height: 13.4rem;
  padding: clamp(1rem, 2.5vw, 2rem);
  overflow: hidden;
  border: 1px solid #d1dac6;
  border-radius: 0.75rem;
  background: #faf9eb;
  color: #112d25;
  font-family: system-ui, sans-serif;
}

.about h2 {
  margin: 0;
  font-size: clamp(2rem, 4vw, 3.25rem);
  line-height: 1.05;
}

.about p {
  max-width: 49ch;
  margin: 0;
  font-size: clamp(1rem, 1.7vw, 1.4rem);
  line-height: 1.5;
}

.about__image {
  position: absolute;
  bottom: 0;
  left: 42%;
  transform: translateX(-100%);
  display: flex;
  align-items: flex-end;
  justify-content: center;
  width: clamp(7rem, 13vw, 10.5rem);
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
    padding-bottom: 0;
  }

  .about__image {
    position: static;
    transform: none;
    justify-self: center;
  }
}
</style>