/// <reference path="../env.d.ts" />

import { projects } from "./projects";
import { Project } from "./projects";
export interface Member {
  id: string;
  shortRole: string
  name: string;
  role: string;
  group: string;
  projects: readonly Project[];
  avatarSrc: string;
  profileSrc: string;
  skills: readonly string[];
  contact: {
    label: string;
    href: string;
  }[];
}

const memberImagesPath = `${import.meta.env.BASE_URL}images/members/`;

export function getProjectsByContributor(memberId: string): readonly Project[] {
  return projects.filter((project) =>
    project.contributors.some(
      (contributor) => contributor.memberId === memberId,
    ),
  );
}

export const members: readonly Member[] = [
  {
    id: "vadim",
    shortRole: 'Данные и инфраструктура',
    name: "Вадим Воронин",
    group: "8K51T",
    role: "Отвечает за карточки, навыки и данные участников, оформление репозитория, Docker, CI/CD и публикацию сайта.",
    projects: getProjectsByContributor("vadim"),
    avatarSrc: `${memberImagesPath}vadim-cover.png`,
    profileSrc: `${memberImagesPath}vadim-profile.png`,
    skills: ["Python", "TypeScript", "Docker", "GitHub Actions", "Git"],
    contact: [
      { label: "Email", href: "mailto:voronin.vv.08@gmail.com" },
      { label: "GitHub", href: "https://github.com/quevexvv" },
      { label: "Telegram", href: "https://t.me/quevexvv" },
    ],
  },

  {
    id: "masha",
    shortRole: 'Дизайн интерфейсов',
    name: "Мария Кравченко",
    group: "8K51T",
    role: "Готовит макет страницы, дизайн карточек, эмблемы, картинки и другое.",
    projects: getProjectsByContributor("masha"),
    avatarSrc: `${memberImagesPath}masha-cover.png`,
    profileSrc: `${memberImagesPath}masha-profile.png`,
    skills: ["Figma", "TypeScript", "Python", "Git"],
    contact: [
      { label: "Email", href: "mailto:maria.kravchenko@gmail.com" },
      { label: "GitHub", href: "https://github.com/nkz18maria-ui" },
      { label: "Telegram", href: "https://t.me/ttttira01" },
    ],
  },

  {
    id: "vlad",
    shortRole: 'Фронтенд и вёрстка',
    name: "Владислав Демченко",
    group: "8K51T",
    role: "Собирает полную страницу в App.vue, делает меню, разделы о команде и проектах, подвал и общие стили",
    projects: getProjectsByContributor("vlad"),
    avatarSrc: `${memberImagesPath}vlad-cover.png`,
    profileSrc: `${memberImagesPath}vlad-profile.png`,
    skills: ["Java", "TypeScript", "Git"],
    contact: [
      { label: "Email", href: "mailto:vladislav.demchenko@gmail.com" },
      { label: "GitHub", href: "https://github.com/Kasher5565" },
      { label: "Telegram", href: "https://t.me/Kasher556" },
    ],
  },
];
