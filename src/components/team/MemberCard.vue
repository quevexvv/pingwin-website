<script setup lang="ts">
import type { Member } from "../../data/members";

const props = defineProps<{ member: Member }>();
</script>

<template>
  <article class="member-card">
    <header class="member-card__header">
      <img
        class="member-card__avatar"
        :src="props.member.avatarSrc"
        :alt="props.member.name"
        width="72"
        height="72"
      />
      <div class="member-card__identity">
        <h3>{{ props.member.name }}</h3>
        <p>{{ props.member.group }}</p>
      </div>
    </header>
    <p class="member-card__role">{{ props.member.role }}</p>

    <ul class="member-card__skills" role="list" aria-label="Навыки">
      <li v-for="skill in props.member.skills" :key="skill">{{ skill }}</li>
    </ul>

    <ul class="member-card__contacts" role="list" aria-label="Контакты">
      <li v-for="contact in props.member.contact" :key="contact.href">
        <a :href="contact.href">{{ contact.label }}</a>
      </li>
    </ul>
  </article>
</template>

<style scoped>
/* TODO: Наследоваться от глобальных стилей. */
.member-card {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  padding: 1rem;
  overflow-wrap: anywhere;
}

.member-card__header {
  display: grid;
  grid-template-columns: auto minmax(0, 1fr);
  align-items: center;
  gap: 0.75rem;
}

.member-card__avatar {
  inline-size: 4.5rem;
  block-size: 4.5rem;
  object-fit: cover;
}

.member-card__identity > h3,
.member-card__identity > p,
.member-card__role {
  margin: 0;
}

.member-card__skills,
.member-card__contacts {
  display: flex;
  flex-wrap: wrap;
  gap: 0.375rem 0.75rem;
  margin: 0;
  padding: 0;
  list-style: none;
}

.member-card__contacts {
  margin-block-start: auto;
}
</style>
