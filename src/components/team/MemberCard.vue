<script setup lang="ts">
import type { Member } from '../../data/members'

defineProps<{ member: Member }>()
</script>

<template>
  <article class="member-card">
    <img
      class="member-card__cover"
      :src="member.avatarSrc"
      alt=""
      width="696"
      height="292"
    >

    <header>
      <h3>{{ member.name }}</h3>
      <p class="member-card__group">{{ member.group }}</p>
    </header>

    <p class="member-card__role">{{ member.role }}</p>

    <ul class="member-card__skills" aria-label="Навыки">
      <li v-for="skill in member.skills" :key="skill">{{ skill }}</li>
    </ul>

    <ul class="member-card__contacts" aria-label="Контакты">
      <li v-for="contact in member.contact" :key="contact.href">
        <a :href="contact.href">{{ contact.label }}</a>
      </li>
    </ul>
  </article>
  <slot name="actions" />
</template>

<style scoped>
.member-card {
  cursor: pointer;
  display: flex;
  flex-direction: column;
  flex: 1;
  gap: 0.75rem;
  min-width: 0;
  padding: 0.75rem;
  border: 1px solid #d1dac6;
  border-radius: 0.9rem;
  background: #fcfbee;
  color: #102a23;
}

.member-card__cover {
  display: block;
  width: 100%;
  height: auto;
  border-radius: 0.65rem;
}

.member-card h3 {
  margin: 0;
  font-size: 1.35rem;
  line-height: 1.2;
}

.member-card__group,
.member-card__role {
  margin: 0;
  line-height: 1.5;
}

.member-card__skills,
.member-card__contacts {
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem 0.75rem;
  margin: 0;
  padding: 0;
  list-style: none;
}

.member-card__skills li {
  padding: 0.2rem 0.55rem;
  border-radius: 0.4rem;
  background: #e7eee0;
}

.member-card__contacts {
  margin-top: auto;
  padding-top: 0.75rem;
  border-top: 1px solid #d1dac6;
}

.member-card__contacts a {
  color: inherit;
  text-underline-offset: 0.18em;
}

@media (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference) {
  .member-card {
    transition:
      transform 160ms cubic-bezier(0.33, 1, 0.68, 1),
      box-shadow 160ms cubic-bezier(0.33, 1, 0.68, 1);
  }

  .member-card:hover {
    transform: translateY(-3px) scale(1.015);
    box-shadow: 0 8px 20px #102a2326;
  }
}

</style>