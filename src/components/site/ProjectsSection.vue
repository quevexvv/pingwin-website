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
          <a
            v-for="link in project.links"
            :key="link.href"
            class="project-card__link"
            :href="link.href"
          >
            {{ link.label }}
          </a>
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
            <strong>{{ memberNames.get(contributor.memberId) }}</strong>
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
            <span class="personal-project__cover" aria-hidden="true">
              <span class="personal-project__preview"></span>
            </span>

            <span class="personal-project__text">
              <strong>{{ project.title }}</strong>
              <span>{{ memberNames.get(project.contributors[0].memberId) }}</span>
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
                    <p>{{ selectedProject.summary }}</p>
                    <p>{{ selectedProject.technologies.join(" · ") }}</p>
                    <dl class="project-card__facts">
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
                    <a
                      v-for="link in selectedProject.links"
                      :key="link.href"
                      class="project-card__link"
                      :href="link.href"
                    >
                      {{ link.label }}
                    </a>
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

.project-card__intro img {
  display: block;
  width: 100%;
  height: auto;
  border-radius: 0.75rem;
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
  display: grid;
  place-items: center;
  aspect-ratio: 3.7 / 1;
  border-radius: 0.75rem;
  background: var(--cover);
}

.personal-project__preview {
  width: 63%;
  height: 62%;
  border: 1px solid var(--panel-border);
  border-radius: 0.4rem;
  background:
    radial-gradient(circle, #ffb17d 2px, transparent 2.5px) 0.4rem 0.25rem /
      0.5rem 0.5rem no-repeat,
    radial-gradient(circle, var(--accent) 2px, transparent 2.5px) 0.95rem
      0.25rem / 0.5rem 0.5rem no-repeat,
    linear-gradient(#cfd7c5, #cfd7c5) 0 28% / 100% 1px no-repeat,
    #fcfbee;
}

.personal-project__text {
  display: grid;
  align-content: start;
  gap: 0.25rem;
}

.personal-project__text > span {
  font-size: 0.875rem;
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
  align-items: start;
  justify-content: space-between;
  gap: 1rem;
  min-height: 7rem;
}

.project-panel__header h4 {
  margin: 0 0 0.25rem;
  font-size: clamp(1.25rem, 3vw, 1.75rem);
}

.project-panel__header p,
.project-panel__body p {
  margin: 0;
}

.project-panel__header button {
  min-width: 9rem;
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
  margin-top: 1rem;
  padding: 1rem;
  border: 1px solid var(--panel-border);
  border-radius: 0.5rem;
  background: #fff;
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
  .personal-projects__grid {
    grid-template-columns: 1fr;
  }

  .project-panel__header {
    min-height: 0;
  }
}
.project-card + .project-card {
  margin-top: 1rem;
}

.project-card__placeholder {
  aspect-ratio: 688 / 264;
  border: 1px solid #cfd7c5;
  border-radius: 0.75rem;
  background: #d6e7cf;
}
</style>
