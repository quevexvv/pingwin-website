<template>
  <footer id="contacts" class="site-footer" aria-labelledby="contacts-title">
    <div>
      <span class="site-footer__spark" aria-hidden="true">✦</span>
      <h2 id="contacts-title">На связи</h2>

      <a class="site-footer__contacts" href="#members">
        Контакты участников <span aria-hidden="true">→</span>
      </a>
    </div>

    <img
      class="site-footer__penguin"
      src="/images/brand/footer-penguin.png"
      alt=""
      width="471"
      height="470"
    >

    <div class="site-footer__links">
      <a
        class="site-footer__repo"
        href="https://gitverse.ru/quevexvv/pingwin-website"
        target="_blank"
        rel="noopener"
      >
        Репозиторий на GitVerse <span aria-hidden="true">↗</span>
      </a>

      <p>PingWin / Томск</p>
    </div>
  </footer>
</template>

<style scoped>
.site-footer {
  box-sizing: border-box;
  display: grid;
  grid-template-columns: minmax(0, 1.55fr) minmax(0, 0.6fr) minmax(0, 0.85fr);
  align-items: center;
  gap: clamp(1rem, 2.5vw, 2rem);
  min-height: 10.75rem;
  margin-top: 3.5rem;
  padding: 1.5rem clamp(1rem, 2.5vw, 1.75rem);
  border-radius: 0.75rem;
  background: #0c3028;
  color: #fcfbee;
  font-family: system-ui, sans-serif;
}

.site-footer__spark {
  color: #bbdc83;
  font-size: 1.25rem;
}

.site-footer h2 {
  margin: 0.25rem 0 0.5rem;
  font-size: clamp(1.75rem, 4vw, 2.75rem);
  line-height: 1.1;
}

.site-footer__contacts {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding-block: 0.35rem;
  color: #d7e7d2;
  text-decoration: none;
}

.site-footer__contacts:hover {
  color: #bbdc83;
}

.site-footer__penguin {
  display: block;
  justify-self: center;
  width: min(100%, 7.625rem);
  height: auto;
}

.site-footer__links {
  justify-self: end;
}

.site-footer__repo {
  box-sizing: border-box;
  display: inline-flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
  min-height: 44px;
  padding: 0.75rem 1rem;
  border-radius: 0.5rem;
  background: #ffb17d;
  color: #102a23;
  font-weight: 700;
  text-decoration: none;
}

.site-footer__repo:hover {
  background: #ffc195;
}

.site-footer a:focus-visible {
  outline: 2px solid #bbdc83;
  outline-offset: 3px;
}

.site-footer__links p {
  margin: 0.75rem 0 0;
  color: #d7e7d2;
  font-size: 0.8rem;
  text-transform: uppercase;
}

@media (max-width: 700px) {
  .site-footer {
    grid-template-columns: minmax(0, 1fr) auto;
  }

  .site-footer__penguin {
    width: clamp(4.25rem, 18vw, 6rem);
  }

  .site-footer__links {
    grid-column: 1 / -1;
    justify-self: start;
  }
}
</style>