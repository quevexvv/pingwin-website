<script setup lang="ts">
import { members } from "../../data/members";
import MemberCard from "./MemberCard.vue";
</script>

<template>
  <section id="members">
    <h2>Участники</h2>
    <ul class="team-list" role="list">
      <li v-for="member in members" :key="member.id">
        <MemberCard :member="member" />
      </li>
    </ul>
  </section>
</template>

<style scoped>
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
