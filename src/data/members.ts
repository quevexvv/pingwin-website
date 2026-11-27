/// <reference path="../env.d.ts" />

import { projects } from "./projects";
import { Project } from "./projects";
export interface Member {
  id: string;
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
    name: "Вадим Воронин",
    group: "8K51T",
    role: "Архитектура и разработка",
    projects: getProjectsByContributor("vadim"),
    avatarSrc: `${memberImagesPath}vadim.jpg`,
    profileSrc: `${memberImagesPath}vadim.jpg`,
    skills: [
      "Python",
      "TypeScript",
      "Docker",
      "GitHub Actions",
      "Git",
      "JavaScript",
      "HTML",
      "CSS",
      "Vite",
      "Java",
      "C++",
      "Vue",
      "FastAPI",
      "Django",
      "JavaFX",
      "PostgreSQL",
      "MySQL",
      "SQLite",
      "npm",
      "Maven",
      "JUnit",
      "pytest",
    ],
    contact: [
      { label: "Email", href: "mailto:voronin.vv.08@gmail.com" },
      { label: "GitHub", href: "https://github.com/quevexvv" },
      { label: "Telegram", href: "https://t.me/quevexvv" },
    ],
  },

  {
    id: "masha",
    name: "Мария Кравченко",
    group: "8K51T",
    role: "Макет и иллюстрации",
    projects: getProjectsByContributor("masha"),
    avatarSrc: `${memberImagesPath}masha.jpg`,
    profileSrc: `${memberImagesPath}masha.jpg`,
    skills: ["Figma", "TypeScript", "React", "Git", "HTML", "CSS", "Blender", "npm"],
    contact: [
      { label: "Email", href: "mailto:maria.kravchenko@gmail.com" },
      { label: "GitHub", href: "https://github.com/nkz18maria-ui" },
      { label: "Telegram", href: "https://t.me/ttttira01" },
    ],
  },

  {
    id: "vlad",
    name: "Владислав Демченко",
    group: "8K51T",
    role: "Вёрстка и навигация",
    projects: getProjectsByContributor("vlad"),
    avatarSrc: `${memberImagesPath}vlad.jpg`,
    profileSrc: `${memberImagesPath}vlad.jpg`,
    skills: ["Java", "Spring Boot", "JavaScript", "Git", "Vue"],
    contact: [
      { label: "Email", href: "mailto:vladislav.demchenko@gmail.com" },
      { label: "GitHub", href: "https://github.com/Kasher5565" },
      { label: "Telegram", href: "https://t.me/Kasher556" },
    ],
  },
];
