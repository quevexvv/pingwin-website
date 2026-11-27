<script setup lang="ts">
import { nextTick, onBeforeUnmount, onMounted, ref } from "vue";
import { members } from "../../data/members";
import { projects } from "../../data/projects";
import type { Project } from "../../data/projects";

const memberNames = new Map(members.map((member) => [member.id, member.name]));
const selectedProject = ref<Project | null>(null);
const projectPanel = ref<HTMLElement | null>(null);
const isMobile = ref(false);
const mobileProjectTarget = ref<HTMLElement | null>(null);
let mobileQuery: MediaQueryList | undefined;
let projectButton: HTMLButtonElement | null = null;

const teamProjects = projects.filter((project) => project.scope === "team");
const personalProjects = projects.filter(
  (project) => project.scope === "personal",
);
const personalProjectColors = [
  "personal-project--blue",
  "personal-project--pink",
  "personal-project--green",
];

function projectColorClass(project: Project) {
  const index = personalProjects.findIndex(({ id }) => id === project.id);
  return personalProjectColors[index % personalProjectColors.length];
}

function updateMobileLayout() {
  isMobile.value = mobileQuery?.matches ?? false;
}

onMounted(() => {
  mobileQuery = window.matchMedia("(max-width: 700px)");
  updateMobileLayout();
  mobileQuery.addEventListener("change", updateMobileLayout);
});

onBeforeUnmount(() => {
  mobileQuery?.removeEventListener("change", updateMobileLayout);
});

function closeProject() {
  if (!selectedProject.value) return;

  selectedProject.value = null;
  projectButton?.focus();
}

function scrollToProject() {
  if (selectedProject.value) {
    projectPanel.value?.scrollIntoView({ block: "start" });
  }
}

async function toggleProject(project: Project, event: MouseEvent) {
  if (selectedProject.value?.id === project.id) {
    closeProject();
    return;
  }

  const wasOpen = selectedProject.value !== null;
  projectButton = event.currentTarget as HTMLButtonElement;
  mobileProjectTarget.value =
    projectButton.parentElement?.querySelector<HTMLElement>(
      ".personal-project-slot",
    ) ?? null;
  selectedProject.value = project;
  await nextTick();
  if (selectedProject.value?.id !== project.id) return;
  projectPanel.value?.focus({ preventScroll: true });
  if (wasOpen) {
    scrollToProject();
  }
}
</script>

<template>
  <section id="projects" class="projects" aria-labelledby="projects-title">
    <h2 id="projects-title">Проекты</h2>
    <h3>Общие проекты</h3>
    <article
      v-for="project in teamProjects"
      :key="project.id"
      :id="`${project.id}`"
      class="project-card"
    >
      <div class="project-card__intro">
        <div>
          <h4>{{ project.title }}</h4>
          <p>{{ project.summary }}</p>
          <p>{{ project.technologies.join(" · ") }}</p>
          <div class="project-links">
            <a
              v-for="link in project.links"
              :key="link.href"
              class="project-card__link"
              :href="link.href"
            >
              {{ link.label }}
            </a>
          </div>
        </div>

        <img
          :src="project.cover.src"
          :alt="project.cover.alt"
          width="688"
          height="264"
        />
      </div>

      <dl class="project-card__facts">
        <div>
          <dt>Задача</dt>
          <dd>{{ project.story.task }}</dd>
        </div>
        <div>
          <dt>Решение</dt>
          <dd>{{ project.story.solution }}</dd>
        </div>
        <div>
          <dt>Результат</dt>
          <dd>{{ project.story.result }}</dd>
        </div>
      </dl>

      <div class="project-card__contributions">
        <h5>Участники и вклад</h5>
        <ul>
          <li
            v-for="contributor in project.contributors"
            :key="contributor.memberId"
          >
            <strong>
              {{ contributor.name ?? memberNames.get(contributor.memberId) }}
            </strong>
            · {{ contributor.contribution }}
          </li>
        </ul>
      </div>
    </article>

    <section
      class="personal-projects"
      aria-labelledby="personal-projects-title"
      @keydown.esc="closeProject"
    >
      <h3 id="personal-projects-title">Личные проекты</h3>

      <div class="personal-projects__grid">
        <div
          v-for="project in personalProjects"
          :key="project.id"
          class="personal-projects__item"
        >
          <button
            :id="project.id"
            type="button"
            :class="['personal-project', projectColorClass(project)]"
            :aria-expanded="selectedProject?.id === project.id"
            aria-controls="personal-project-panel"
            @click="toggleProject(project, $event)"
          >
            <span class="personal-project__cover">
              <img
                :src="project.cover.src"
                alt=""
                width="1200"
                height="675"
                loading="lazy"
                decoding="async"
              />
            </span>

            <span class="personal-project__text">
              <strong>{{ project.title }}</strong>
              <span>{{ memberNames.get(project.contributors[0].memberId) }}</span>
              <span class="personal-project__summary">{{ project.summary }}</span>
            </span>

            <span class="personal-project__action">
              {{ selectedProject?.id === project.id ? "Свернуть" : "Подробнее" }}
            </span>
          </button>

          <div class="personal-project-slot"></div>
        </div>
      </div>

      <Teleport
        :to="mobileProjectTarget ?? 'body'"
        :disabled="!isMobile || !mobileProjectTarget"
      >
        <div id="personal-project-panel">
          <Transition name="project-reveal" @after-enter="scrollToProject">
            <div v-if="selectedProject" class="project-reveal">
              <div class="project-reveal__inner">
                <section
                  ref="projectPanel"
                  :class="['project-panel', projectColorClass(selectedProject)]"
                  aria-labelledby="selected-project-title"
                  tabindex="-1"
                >
                  <header class="project-panel__header">
                    <div>
                      <h4 id="selected-project-title">
                        {{ selectedProject.title }}
                      </h4>
                      <p>
                        {{
                          memberNames.get(
                            selectedProject.contributors[0].memberId,
                          )
                        }}
                      </p>
                    </div>

                    <button type="button" @click="closeProject">Свернуть</button>
                  </header>
                  <div class="project-panel__body">
                    <div class="project-panel__intro">
                      <div class="project-panel__details">
                        <p class="project-panel__summary">{{ selectedProject.summary }}</p>
                        <ul class="project-panel__technologies" aria-label="Технологии">
                          <li
                            v-for="technology in selectedProject.technologies"
                            :key="technology"
                          >
                            {{ technology }}
                          </li>
                        </ul>
                        <p class="project-panel__contribution">
                          <strong>Вклад</strong>
                          {{ selectedProject.contributors[0].contribution }}
                        </p>
                      </div>

                      <img
                        :src="selectedProject.cover.src"
                        :alt="selectedProject.cover.alt"
                        width="1200"
                        height="675"
                        decoding="async"
                      />
                    </div>
                    <dl class="project-card__facts project-panel__story">
                      <div>
                        <dt>Задача</dt>
                        <dd>{{ selectedProject.story.task }}</dd>
                      </div>
                      <div>
                        <dt>Решение</dt>
                        <dd>{{ selectedProject.story.solution }}</dd>
                      </div>
                      <div>
                        <dt>Результат</dt>
                        <dd>{{ selectedProject.story.result }}</dd>
                      </div>
                    </dl>
                    <div class="project-links project-panel__links">
                      <a
                        v-for="link in selectedProject.links"
                        :key="link.href"
                        class="project-card__link"
                        :href="link.href"
                      >
                        {{ link.label }}
                      </a>
                    </div>
                  </div>
                </section>
              </div>
            </div>
          </Transition>
        </div>
      </Teleport>
    </section>
  </section>
</template>

<style scoped>
.projects {
  margin-block: 3.5rem;
  color: #102a23;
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

.project-card__intro img,
.project-panel__intro img {
  display: block;
  width: 100%;
  height: auto;
  border-radius: 0.75rem;
}

.project-links {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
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

.personal-projects {
  margin-top: 2rem;
  padding-top: 1.5rem;
  border-top: 1px solid #cfd7c5;
}

.personal-projects h3 {
  margin-bottom: 1.5rem;
}

.personal-projects__grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 1.5rem;
}

.personal-project--blue {
  --cover: #acddd3;
  --panel: #eaf5f3;
  --accent: #477e73;
  --panel-border: #91c5ba;
}

.personal-project--pink {
  --cover: #ffdec7;
  --panel: #fff2e9;
  --accent: #a06452;
  --panel-border: #e5b6a3;
}

.personal-project--green {
  --cover: #bbdc83;
  --panel: #f1f7e5;
  --accent: #5e7c41;
  --panel-border: #afc892;
}

.personal-projects__item {
  display: grid;
  grid-template-rows: 1fr auto;
  min-width: 0;
}

.personal-project {
  display: grid;
  grid-template-rows: auto 1fr auto;
  gap: 0.75rem;
  width: 100%;
  min-width: 0;
  min-height: 15.5rem;
  padding: 0.75rem;
  border: 1px solid #cfd7c5;
  border-radius: 0.75rem;
  background: #fcfbee;
  color: inherit;
  font: inherit;
  text-align: left;
  cursor: pointer;
}

.personal-project[aria-expanded="true"] {
  border-color: var(--accent);
  box-shadow: inset 0 0 0 1px var(--accent);
}

.personal-project__cover {
  display: block;
  padding: 0.375rem;
  border-radius: 0.75rem;
  background: var(--cover);
}

.personal-project__cover img {
  display: block;
  width: 100%;
  height: auto;
  border-radius: 0.5rem;
}

.personal-project__text {
  display: grid;
  align-content: start;
  gap: 0.25rem;
}

.personal-project__text > span {
  font-size: 0.875rem;
}

.personal-project__summary {
  margin-top: 0.25rem;
  line-height: 1.45;
}

.personal-project__action {
  display: flex;
  justify-content: space-between;
  gap: 0.75rem;
  padding: 0.65rem 0.25rem 0.15rem;
  border-top: 1px solid #cfd7c5;
  font-size: 0.875rem;
  font-weight: 600;
}

.project-reveal {
  display: grid;
  grid-template-rows: 1fr;
}

.project-reveal__inner {
  min-height: 0;
}

.project-panel {
  margin-top: 1.5rem;
  padding: clamp(1rem, 2vw, 1.5rem);
  border: 1px solid var(--panel-border);
  border-radius: 0.75rem;
  background: var(--panel);
}

.project-panel__header {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
  padding-bottom: 0.875rem;
  border-bottom: 1px solid var(--panel-border);
}

.project-panel__header h4 {
  margin: 0 0 0.25rem;
  font-size: clamp(1.25rem, 3vw, 1.75rem);
}

.project-panel__header p {
  margin: 0;
  color: #42564d;
}

.project-panel__header button {
  padding: 0.65rem 1rem;
  border: 1px solid var(--panel-border);
  border-radius: 0.5rem;
  background: var(--cover);
  color: inherit;
  font: inherit;
  font-weight: 600;
  cursor: pointer;
}

.project-panel__body {
  display: grid;
  gap: 1rem;
  margin-top: 1rem;
}

.project-panel__intro {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 40%);
  align-items: start;
  gap: 1rem;
}

.project-panel__details {
  align-self: stretch;
  display: flex;
  flex-direction: column;
  gap: 0.875rem;
  padding: clamp(0.875rem, 2vw, 1.25rem);
  border: 1px solid var(--panel-border);
  border-radius: 0.75rem;
  background: #fcfdfb;
}

.project-panel__summary {
  margin: 0;
  font-size: clamp(1.05rem, 1.6vw, 1.25rem);
  line-height: 1.45;
}

.project-panel__technologies {
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
  margin: 0;
  padding: 0;
  list-style: none;
}

.project-panel__technologies li {
  padding: 0.2rem 0.65rem;
  border: 1px solid var(--panel-border);
  border-radius: 999px;
  background: var(--panel);
  font-size: 0.875rem;
  font-weight: 700;
}

.project-panel__contribution {
  margin: auto 0 0;
  padding: 0.65rem 0.8rem;
  border-inline-start: 3px solid var(--accent);
  border-radius: 0.4rem;
  background: var(--panel);
  line-height: 1.45;
}

.project-panel__contribution strong {
  display: block;
  margin-bottom: 0.125rem;
  font-size: 0.875rem;
}

.project-panel__intro img {
  box-sizing: border-box;
  border: 1px solid var(--panel-border);
}

.project-panel__story {
  margin: 0;
  gap: 1rem;
}

.project-panel__story > div {
  padding: 0.875rem 1rem;
  border: 1px solid var(--panel-border);
  border-radius: 0.75rem;
  background: #fcfdfb;
}

.project-panel__story dt {
  margin-bottom: 0.45rem;
  padding-bottom: 0.4rem;
  border-bottom: 1px solid var(--panel-border);
  font-weight: 800;
}

.project-panel__links .project-card__link {
  margin-top: 0;
  border: 1px solid transparent;
}

.project-panel__links .project-card__link + .project-card__link {
  border-color: var(--accent);
  background: #fcfdfb;
}

@media (prefers-reduced-motion: no-preference) {
  .project-reveal-enter-active,
  .project-reveal-leave-active {
    transition:
      grid-template-rows 200ms cubic-bezier(0.33, 1, 0.68, 1),
      opacity 200ms cubic-bezier(0.33, 1, 0.68, 1);
  }

  .project-reveal-enter-active > .project-reveal__inner,
  .project-reveal-leave-active > .project-reveal__inner {
    overflow: hidden;
  }

  .project-reveal-enter-from,
  .project-reveal-leave-to {
    grid-template-rows: 0fr;
    opacity: 0;
  }
}

@media (max-width: 700px) {
  .project-card__intro,
  .personal-projects__grid,
  .project-panel__intro {
    grid-template-columns: 1fr;
  }
}
.project-card + .project-card {
  margin-top: 1rem;
}

</style>
