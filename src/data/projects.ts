export interface Project {
  id: string;
  title: string;
  scope: "team" | "personal";
  summary: string;
  technologies: readonly string[];
  links: readonly {
    label: string;
    href: string;
  }[];
  cover: { src: string; alt: string };
  contributors: readonly {
    memberId: string;
    contribution: string;
  }[];
  story: {
    task: string;
    solution: string;
    result: string;
  };
}

const projectsImagesPath = `${import.meta.env.BASE_URL}images/projects/`;

export const projects = new Array<Project>();

const pingwinWebsite: Project = {
  id: "pingwin-website",
  title: "Сайт PingWin",
  scope: "team",
  summary: "Сайт-визитка команды для хакатона «Волга.ТОП».",
  technologies: ["Vue", "TypeScript"],
  links: [
    {
      label: "Исходный код",
      href: "https://gitverse.ru/quevexvv/pingwin-website",
    },
  ],
  cover: {
    src: `${projectsImagesPath}pingwin-project-cover.png`,
    alt: "Главная страница сайта PingWin",
  },
  contributors: [
    {
      memberId: "vadim",
      contribution: "Данные участников и настройка репозитория",
    },
    { memberId: "masha", contribution: "Макет и иллюстрации" },
    { memberId: "vlad", contribution: "Вёрстка и навигация" },
  ],
  story: {
    task: "Собрать сайт, где легко найти участников команды и их работы.",
    solution: "Одностраничный сайт с профилями и разделом проектов.",
    result: "Сайт на Vue и макет в Figma.",
  },
};

const funFlowProject: Project = {
  id: "funflow-project",
  title: "Tail Thief",
  scope: "team",
  summary: "Игра на Unity для геймджема FunFlow × ТПУ.",
  technologies: ["Unity", "C#"],
  links: [
    {
      label: "Исходный код",
      href: "https://github.com/quevexvv/FunFlow-Game",
    },
  ],
  cover: {
    src: `${projectsImagesPath}funflow-project-cover.png`,
    alt: "Главное меню игры Tail Thief",
  },
  contributors: [
    {
      memberId: "vadim",
      contribution: "Ядро, сцена, сборка",
    },
    {
      memberId: "masha",
      contribution: "Дизайн персонажа, интерфейса, звуков и эффектов",
    },
    { memberId: "vlad", contribution: "Персонаж и запуск, модели" },
  ],
  story: {
    task: "Создать увлекательную игру за 3 дня с механикой сбора предметов.",
    solution: "Разработка игры на Unity с использованием C#.",
    result: "Игра с функционалом сбора предметов и управления персонажем.",
  },
};

const vadimPersonalProject: Project = {
  id: "vadim-personal-project",
  title: "Личный проект Вадима",
  scope: "personal",
  summary: "Личный проект Вадима для демонстрации навыков.",
  technologies: ["TypeScript", "Python"],
  links: [
    {
      label: "Исходный код",
      href: "",
    },
  ],
  cover: {
    src: `${projectsImagesPath}vadim-personal-project-cover.png`,
    alt: "Главная страница личного проекта Вадима",
  },
  contributors: [
    {
      memberId: "vadim",
      contribution: "Полная разработка и дизайн",
    },
  ],
  story: {
    task: "Создать личный проект для демонстрации навыков.",
    solution: "Разработка проекта с использованием TypeScript и Python.",
    result: "Функциональный проект с демонстрацией навыков.",
  },
};

const mashaPersonalProject: Project = {
  id: "masha-personal-project",
  title: "Личный проект Маши",
  scope: "personal",
  summary: "Личный проект Маши для демонстрации навыков.",
  technologies: ["TypeScript", "Python"],
  links: [
    {
      label: "Исходный код",
      href: "",
    },
  ],
  cover: {
    src: `${projectsImagesPath}masha-personal-project-cover.png`,
    alt: "Главная страница личного проекта Маши",
  },
  contributors: [
    {
      memberId: "masha",
      contribution: "Полная разработка и дизайн",
    },
  ],
  story: {
    task: "Создать личный проект для демонстрации навыков.",
    solution: "Разработка проекта с использованием TypeScript и Python.",
    result: "Функциональный проект с демонстрацией навыков.",
  },
};

const vladPersonalProject: Project = {
  id: "vlad-personal-project",
  title: "Личный проект Влада",
  scope: "personal",
  summary: "Личный проект Влада для демонстрации навыков.",
  technologies: ["TypeScript", "Python"],
  links: [
    {
      label: "Исходный код",
      href: "",
    },
  ],
  cover: {
    src: `${projectsImagesPath}vlad-personal-project-cover.png`,
    alt: "Главная страница личного проекта Влада",
  },
  contributors: [
    {
      memberId: "vlad",
      contribution: "Полная разработка и дизайн",
    },
  ],
  story: {
    task: "Создать личный проект для демонстрации навыков.",
    solution: "Разработка проекта с использованием TypeScript и Python.",
    result: "Функциональный проект с демонстрацией навыков.",
  },
};

projects.push(
  pingwinWebsite,
  funFlowProject,
  vadimPersonalProject,
  mashaPersonalProject,
  vladPersonalProject,
);
