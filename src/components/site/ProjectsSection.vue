<template>
  <section id="projects" class="projects" aria-labelledby="projects-title">
    <h2 id="projects-title">Проекты</h2>
    <h3>Общие проекты</h3>

    <article id="pingwin-project" class="project-card">
      <div class="project-card__intro">
        <div>
          <h4>Сайт PingWin</h4>
          <p>Сайт-визитка команды для хакатона «Волга.ТОП».</p>
          <p>Vue · TypeScript · GitVerse</p>
          <a class="project-card__link" href="https://gitverse.ru/quevexvv/pingwin-website">
            Исходный код ↗
          </a>
        </div>

        <img
          src="/images/projects/pingwin-project-cover.png"
          alt=""
          width="688"
          height="264"
        >
      </div>

      <dl class="project-card__facts">
        <div>
          <dt>Задача</dt>
          <dd>Собрать сайт, где легко найти участников команды и их работы.</dd>
        </div>
        <div>
          <dt>Решение</dt>
          <dd>Одностраничный сайт с навигацией, раскрывающимися профилями и разделом проектов.</dd>
        </div>
        <div>
          <dt>Результат</dt>
          <dd>Интерактивный макет в Figma и сайт на Vue.</dd>
        </div>
      </dl>

      <div class="project-card__contributions">
        <h5>Участники и вклад</h5>
        <ul>
          <li><strong>Вадим</strong> · данные участников и настройка репозитория</li>
          <li><strong>Маша</strong> · макет, эмблемы и иллюстрации</li>
          <li><strong>Влад</strong> · вёрстка, навигация и подключение разделов</li>
        </ul>
      </div>
    </article>
  </section>
</template>

<style scoped>
.projects {
  margin-block: 3.5rem;
  color: #102a23;
  font-family: system-ui, sans-serif;
}

.projects h2 {
  margin: 0 0 1rem;
  font-size: clamp(2rem, 4.5vw, 3.75rem);
  line-height: 1.05;
}

.projects h3 {
  margin: 0 0 0.75rem;
  font-size: 1.4rem;
}

.project-card {
  padding: clamp(1rem, 2vw, 1.5rem);
  border: 1px solid #d1dac6;
  border-inline-start: 5px solid #7eb2a0;
  border-radius: 0.75rem;
  background: #fcfbee;
}

.project-card__intro {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 30%);
  align-items: start;
  gap: 1rem;
}

.project-card h4 {
  margin: 0;
  font-size: clamp(1.5rem, 3vw, 2.25rem);
}

.project-card p {
  margin: 0.5rem 0;
}

.project-card__intro img {
  display: block;
  width: 100%;
  height: auto;
  border-radius: 0.75rem;
}

.project-card__link {
  display: inline-block;
  margin-top: 0.5rem;
  padding: 0.65rem 1rem;
  border-radius: 0.5rem;
  background: #ffb17d;
  color: inherit;
  font-weight: 600;
  text-decoration: none;
}

.project-card__link:hover {
  text-decoration: underline;
}

.project-card__facts,
.project-card__contributions ul {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 14rem), 1fr));
  gap: 0.75rem;
}

.project-card__facts > div {
  padding: 0.75rem;
  border-radius: 0.5rem;
  background: #fff;
}

.project-card__facts dt {
  font-weight: 700;
}

.project-card__facts dd {
  margin: 0.35rem 0 0;
  line-height: 1.5;
}

.project-card__contributions {
  padding-top: 0.75rem;
  border-top: 1px solid #d1dac6;
}

.project-card__contributions h5 {
  margin: 0;
  font-size: 1rem;
}

.project-card__contributions ul {
  margin: 0.5rem 0 0;
  padding: 0;
  list-style: none;
}

@media (max-width: 700px) {
  .project-card__intro {
    grid-template-columns: 1fr;
  }
}
</style>