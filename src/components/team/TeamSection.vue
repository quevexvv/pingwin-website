<script setup lang="ts">
import { nextTick, onBeforeUnmount, onMounted, ref } from 'vue'
import { members, type Member } from '../../data/members'
import MemberCard from './MemberCard.vue'

const selectedMember = ref<Member | null>(null)
const profilePanel = ref<HTMLElement | null>(null)
const isMobile = ref(false)
const mobileProfileTarget = ref<HTMLElement | null>(null)

let mobileQuery: MediaQueryList | undefined
let triggerButton: HTMLButtonElement | null = null

function updateMobileLayout() {
  isMobile.value = mobileQuery?.matches ?? false
}

onMounted(() => {
  mobileQuery = window.matchMedia('(max-width: 700px)')
  updateMobileLayout()
  mobileQuery.addEventListener('change', updateMobileLayout)
})

onBeforeUnmount(() => {
  mobileQuery?.removeEventListener('change', updateMobileLayout)
})

function closeProfile() {
  selectedMember.value = null
  triggerButton?.focus()
}

function scrollToProfile() {
  if (selectedMember.value) {
    profilePanel.value?.scrollIntoView({ block: 'start' })
  }
}

async function toggleProfile(member: Member, event: MouseEvent) {
  if (selectedMember.value?.id === member.id) {
    closeProfile()
    return
  }

  const wasOpen = selectedMember.value !== null
  triggerButton = event.currentTarget as HTMLButtonElement
  mobileProfileTarget.value =
    triggerButton.closest('li')?.querySelector<HTMLElement>('.member-profile-slot') ?? null
  selectedMember.value = member

  await nextTick()
  if (selectedMember.value?.id !== member.id) return

  profilePanel.value?.focus({ preventScroll: true })

  if (wasOpen) {
    scrollToProfile()
  }
}

function toggleFromCard(event: MouseEvent) {
  const target = event.target

  if (!(target instanceof Element)) return
  if (!target.closest('.member-card') || target.closest('a, button')) return

  const item = event.currentTarget as HTMLElement
  item.querySelector<HTMLButtonElement>('.profile-trigger')?.click()
}
</script>

<template>
  <section id="members" class="team-section" aria-labelledby="team-title">
    <h2 id="team-title">Команда</h2>

    <ul class="team-list" role="list">
      <li
        v-for="member in members"
        :key="member.id"
        :class="{ 'team-list__selected': selectedMember?.id === member.id }"
        @click="toggleFromCard"
      >
        <MemberCard :member="member">
          <template #actions>
            <button
              type="button"
              class="profile-trigger"
              aria-controls="member-profile"
              :aria-expanded="selectedMember?.id === member.id"
              @click="toggleProfile(member, $event)"
            >
              {{ selectedMember?.id === member.id ? 'Свернуть профиль' : 'Открыть профиль' }}
              <span aria-hidden="true">{{ selectedMember?.id === member.id ? '↑' : '↓' }}</span>
            </button>
          </template>
        </MemberCard>

        <div class="member-profile-slot"></div>
      </li>
    </ul>

    <Teleport
      :to="mobileProfileTarget ?? 'body'"
      :disabled="!isMobile || !mobileProfileTarget"
    >
      <div id="member-profile">
        <Transition name="profile" @after-enter="scrollToProfile">
          <div v-if="selectedMember" class="profile-reveal">
            <div class="profile-reveal__inner">
              <section
                ref="profilePanel"
                class="member-profile"
                aria-label="Профиль участника"
                tabindex="-1"
                @keydown.esc="closeProfile"
              >
                <div class="member-profile__text">
                  <div class="member-profile__top">
                    <span>ТОП ИТ / ТПУ</span>
                    <button type="button" @click="closeProfile">Свернуть ×</button>
                  </div>

                  <h3>{{ selectedMember.name }}</h3>
                  <p>Группа {{ selectedMember.group }}</p>
                  <p>{{ selectedMember.role }}</p>

                  <h4>Навыки</h4>
                  <p>{{ selectedMember.skills.join(' · ') }}</p>

                  <h4>Контакты</h4>
                  <div class="member-profile__links">
                    <a
                      v-for="contact in selectedMember.contact"
                      :key="contact.href"
                      :href="contact.href"
                    >
                      {{ contact.label }}
                    </a>
                  </div>
                </div>

                <img :src="selectedMember.profileSrc" alt="" width="818" height="730">

                <section class="member-profile__projects" aria-labelledby="member-projects-title">
                  <h4 id="member-projects-title">Мои проекты</h4>

                  <a class="member-profile__project" href="#pingwin-project">
                    <img src="/images/projects/pingwin-project-cover.png" alt="" width="688" height="264">
                    <strong>Сайт PingWin</strong>
                    <span>Открыть проект →</span>
                  </a>
                </section>
              </section>
            </div>
          </div>
        </Transition>
      </div>
    </Teleport>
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
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  min-inline-size: 0;
}

.team-list__selected {
  border-radius: 0.9rem;
  outline: 2px solid #277968;
}

.profile-trigger,
.member-profile__top button {
  padding: 0.65rem 0.85rem;
  border: 1px solid #bacab4;
  border-radius: 0.5rem;
  background: #e7eee0;
  color: inherit;
  font: inherit;
  font-weight: 600;
  cursor: pointer;
}

.profile-trigger {
  display: flex;
  justify-content: space-between;
  gap: 0.75rem;
}

.member-profile-slot {
  display: none;
}

.member-profile {
  scroll-margin-top: 1rem;
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 35%);
  align-items: start;
  gap: clamp(1rem, 3vw, 2rem);
  margin-top: 1.5rem;
  padding: clamp(1rem, 3vw, 1.5rem);
  border: 1px solid #d1dac6;
  border-radius: 0.9rem;
  background: #fcfbee;
}

.member-profile__top,
.member-profile__links {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.75rem;
}

.member-profile__top {
  justify-content: space-between;
}

.member-profile__top span {
  padding: 0.4rem 0.65rem;
  border-radius: 0.4rem;
  background: #123d32;
  color: #fffbed;
}

.member-profile h3 {
  margin: 0.75rem 0 0;
  font-size: clamp(1.75rem, 4vw, 3rem);
}

.member-profile h4 {
  margin: 1rem 0 0.25rem;
}

.member-profile p {
  margin: 0.25rem 0 0;
  line-height: 1.5;
}

.member-profile a {
  color: inherit;
}

.member-profile img {
  display: block;
  width: 100%;
  height: auto;
  border-radius: 0.65rem;
}

.profile-reveal {
  display: grid;
  grid-template-rows: 1fr;
}

.profile-reveal__inner {
  min-height: 0;
}

.member-profile__projects {
  grid-column: 1 / -1;
  padding-top: 1rem;
  border-top: 1px solid #d1dac6;
}

.member-profile__projects h4 {
  margin: 0 0 0.75rem;
  font-size: 1.35rem;
}

.member-profile__project {
  display: grid;
  gap: 0.5rem;
  box-sizing: border-box;
  width: min(100%, 20rem);
  padding: 0.75rem;
  border: 1px solid #d1dac6;
  border-radius: 0.75rem;
  background: #fff;
  text-decoration: none;
}

.member-profile__project:hover strong {
  text-decoration: underline;
}

@media (max-width: 700px) {
  .team-list,
  .member-profile {
    grid-template-columns: 1fr;
  }

  .member-profile-slot:has(.profile-reveal) {
    display: block;
  }

  .member-profile-slot .member-profile {
    margin-top: 0;
  }
}

@media (prefers-reduced-motion: no-preference) {
  .profile-enter-active,
  .profile-leave-active {
    transition:
      grid-template-rows 200ms cubic-bezier(0.33, 1, 0.68, 1),
      opacity 200ms cubic-bezier(0.33, 1, 0.68, 1);
  }

  .profile-enter-active > .profile-reveal__inner,
  .profile-leave-active > .profile-reveal__inner {
    overflow: hidden;
  }

  .profile-enter-from,
  .profile-leave-to {
    grid-template-rows: 0fr;
    opacity: 0;
  }
}

@media (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference) {
  .member-profile__project {
    transition: transform 160ms cubic-bezier(0.33, 1, 0.68, 1);
  }

  .member-profile__project:hover {
    transform: scale(1.035);
  }
}
</style>