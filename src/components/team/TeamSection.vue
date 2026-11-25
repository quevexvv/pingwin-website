<script setup lang="ts">
import { members } from '../../data/members'
import MemberCard from './MemberCard.vue'
</script>

<template>
  <section id="members" class="team-section" aria-labelledby="team-title">
    <h2 id="team-title">Команда</h2>

    <ul class="team-list" role="list">
      <li v-for="member in members" :key="member.id">
        <MemberCard :member="member" />
      </li>
    </ul>
  </section>
</template>

<style scoped>
.team-section {
  margin-block: 3.5rem;
  color: #102a23;
  font-family: system-ui, sans-serif;
}

.team-section h2 {
  margin: 0 0 1rem;
  font-size: clamp(2rem, 4.5vw, 3.75rem);
  line-height: 1.05;
}

.team-list {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 17rem), 1fr));
  gap: 1rem;
  margin: 0;
  padding: 0;
  list-style: none;
}

.team-list > li {
  display: grid;
  min-inline-size: 0;
}
</style>