<script setup lang="ts">
const tools = [
  { category: 'Язык', name: 'TypeScript' },
  { category: 'Фреймворк', name: 'Vue' },
  { category: 'Инструменты', name: 'Git и GitVerse' },
]
</script>

<template>
  <section id="skills" class="skills" aria-labelledby="skills-title">
    <h2 id="skills-title">Что мы используем</h2>

    <img
      class="skills__penguin"
      src="/images/brand/skills-penguin.png"
      alt=""
      width="410"
      height="575"
    >

    <dl class="skills__list">
      <div v-for="tool in tools" :key="tool.name" class="skills__item">
        <dt>{{ tool.category }}</dt>
        <dd>{{ tool.name }}</dd>
      </div>
    </dl>
  </section>
</template>

<style scoped>
.skills {
  position: relative;
  margin-block: 3.5rem;
  padding: clamp(1rem, 2vw, 1.5rem);
  border-radius: 0.75rem;
  background: #103e32;
  color: #fcfbee;
  font-family: system-ui, sans-serif;
}

.skills h2 {
  margin: 0 0 1.25rem;
  padding-inline-end: 4.5rem;
  font-size: clamp(1.5rem, 3vw, 2rem);
  line-height: 1.15;
}

.skills__penguin {
  position: absolute;
  top: -2.375rem;
  right: clamp(1rem, 4vw, 2.75rem);
  width: clamp(3.25rem, 6vw, 4.375rem);
  height: auto;
  pointer-events: none;
}

.skills__list {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 14rem), 1fr));
  gap: 0.75rem;
  margin: 0;
}

.skills__item {
  padding: 0.75rem 1rem;
  border-radius: 0.5rem;
  background: #175441;
}

.skills__item dt {
  color: #d7e7d2;
  font-size: 0.75rem;
  text-transform: uppercase;
}

.skills__item dd {
  margin: 0.25rem 0 0;
  font-size: 1.125rem;
  font-weight: 700;
}
</style>