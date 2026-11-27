<script setup lang="ts">
import type { Member } from "../../data/members";

defineProps<{ member: Member; expanded: boolean }>();

const emit = defineEmits<{ toggle: [event: MouseEvent] }>();
</script>

<template>
  <button type="button" class="member-card" :data-member="member.id" :aria-expanded="expanded"
    aria-controls="member-profile" @click="emit('toggle', $event)">
    <span class="member-card__swatch">
      <img :src="member.avatarSrc" alt="" width="56" height="56" />
    </span>

    <span class="member-card__text">
      <strong>{{ member.name }}</strong>
      <span>{{ member.role }}</span>
    </span>

    <span class="member-card__arrow" aria-hidden="true"></span>
  </button>
</template>

<style scoped>
.member-card {
  --member-accent: #acddd3;
  --member-border: #bddbd3;

  box-sizing: border-box;
  display: grid;
  grid-template-columns: auto minmax(0, 1fr) auto;
  flex: 1;
  align-items: center;
  gap: 0.875rem;
  width: 100%;
  min-height: 6rem;
  padding: 0.875rem 1rem;
  border: 1px solid var(--member-border);
  border-radius: 1rem;
  background: #fcfbee;
  color: #102a23;
  font: inherit;
  text-align: left;
  cursor: pointer;
}

.member-card[data-member="vadim"] {
  --avatar-position: 50% 30%;
  --avatar-scale: 2.2;
}

.member-card[data-member="masha"] {
  --avatar-position: 23% 50%;
  --avatar-scale: 1.2;
  --avatar-origin: center top;
  --member-accent: #ffdec7;
  --member-border: #efddc8;
}

.member-card[data-member="vlad"] {
  --avatar-position: 50% 63%;
  --avatar-scale: 1.9;
  --member-accent: #bbdc83;
  --member-border: #cddda9;
}

.member-card__swatch {
  position: relative;
  width: clamp(2.75rem, 9vw, 3.5rem);
  aspect-ratio: 1;
  overflow: hidden;
  border-radius: 0.625rem;
  background: var(--member-accent);
}

.member-card__swatch img {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: var(--avatar-position, center);
  transform: scale(var(--avatar-scale, 1));
  transform-origin: var(--avatar-origin, center);
}

.member-card__text {
  display: grid;
  gap: 0.25rem;
  overflow-wrap: anywhere;
}

.member-card__text strong {
  font-size: 1.125rem;
  line-height: 1.2;
}

.member-card__text>span {
  color: #426357;
  font-size: 0.875rem;
  line-height: 1.4;
}

.member-card__arrow {
  display: grid;
  place-items: center;
  width: 2.25rem;
  aspect-ratio: 1;
  border-radius: 50%;
  background: var(--member-accent);
}

.member-card__arrow::before {
  width: 0.5rem;
  height: 0.5rem;
  border-right: 2px solid currentColor;
  border-bottom: 2px solid currentColor;
  transform: translateY(-2px) rotate(45deg);
  content: "";
}

.member-card[aria-expanded="true"] {
  border-color: #277968;
  box-shadow: inset 0 0 0 1px #277968;
}

.member-card[aria-expanded="true"] .member-card__arrow {
  transform: rotate(180deg);
}

.member-card:focus-visible {
  outline: 2px solid #277968;
  outline-offset: 3px;
}

@media (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference) {
  .member-card {
    transition: transform 160ms ease;
  }

  .member-card:hover {
    transform: translateY(-2px) scale(1.015);
  }
}
</style>
