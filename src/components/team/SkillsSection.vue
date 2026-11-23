<script setup lang="ts">
import { members } from "../../data/members";
const skills = Array.from(new Set(members.flatMap((member) => member.skills)));
</script>

<template>
  <section id="skills">
    <h2>Общие навыки команды</h2>
    <ul class="skills-list" role="list">
      <li v-for="skill in skills" :key="skill">{{ skill }}</li>
    </ul>
  </section>
</template>

<style scoped>
/* TODO: Наследоваться от глобальных стилей. */
.skills-list {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem 1rem;
  margin: 0;
  padding: 0;
  list-style: none;
  overflow-wrap: anywhere;
}
</style>
