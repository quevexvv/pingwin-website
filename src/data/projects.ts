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
    name?: string;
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
  technologies: ["Vue", "TypeScript", "Vite"],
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
  summary:
    "Игра для геймджема FunFlow × ТПУ. Бобёр собирает добычу в ночном музее и ищет выход, пока его не поймал охранник.",
  technologies: ["Unity", "C#", "URP", "Blender"],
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
      contribution: "Ядро игры, главная сцена и сборка",
    },
    {
      memberId: "masha",
      contribution: "Дизайн персонажа, интерфейса, звуков и эффектов",
    },
    { memberId: "vlad", contribution: "Механика запуска персонажа и 3D-модели" },
    {
      memberId: "arseniy",
      name: "Арсений Белобородов",
      contribution: "Добыча, механика мешка и музыка",
    },
    {
      memberId: "artem",
      name: "Артём Захидов",
      contribution: "Уровни, ловушки и охранник",
    },
  ],
  story: {
    task: "Сделать игру, в которой вес собранной добычи влияет на прохождение.",
    solution:
      "Игрок запускает бобра мышью. Чем тяжелее мешок, тем короче скольжение и тем тщательнее нужно планировать путь.",
    result:
      "Три уровня с ловушками, тревогой и охранником. В репозитории есть сборки для Windows и Linux.",
  },
};

const vadimPersonalProject: Project = {
  id: "vadim-personal-project",
  title: "Clean Timetable for TPU",
  scope: "personal",
  summary:
    "Расширение браузера, которое скрывает лишние пары в расписании Политеха.",
  technologies: ["JavaScript", "WebExtensions", "CSS"],
  links: [
    {
      label: "Исходный код",
      href: "https://github.com/quevexvv/clean-timetable",
    },
    {
      label: "В каталоге Firefox",
      href: "https://addons.mozilla.org/ru/firefox/addon/clean-timetable-for-tpu/",
    },
  ],
  cover: {
    src: `${projectsImagesPath}vadim-personal-project-cover.png`,
    alt: "Полное расписание и расписание после фильтрации",
  },
  contributors: [
    {
      memberId: "vadim",
      contribution: "Разработка расширения, правил фильтрации и интерфейса расписания",
    },
  ],
  story: {
    task: "Сделать общее расписание группы удобным для личного пользования.",
    solution:
      "Пару можно скрыть на одну дату или по постоянному правилу. Настройки хранятся в браузере и работают на обоих сайтах расписания ТПУ.",
    result:
      "Расширение опубликовано в каталоге Firefox. Сборка для Chromium доступна в репозитории.",
  },
};

const mashaPersonalProject: Project = {
  id: "masha-personal-project",
  title: "TripGen - прогулки по Томску",
  scope: "personal",
  summary:
    "Веб-приложение для выбора прогулочного маршрута по Томску под настроение, темп и свободное время.",
  technologies: ["React", "TypeScript", "Vite", "Pigeon Maps"],
  links: [
    {
      label: "Исходный код",
      href: "https://github.com/nkz18maria-ui/walk-app-tomsk",
    },
  ],
  cover: {
    src: `${projectsImagesPath}masha-personal-project-cover.png`,
    alt: "Главный экран TripGen с картой Томска",
  },
  contributors: [
    {
      memberId: "masha",
      contribution: "Фронтенд приложения для прогулок",
    },
  ],
  story: {
    task: "Помочь выбрать маршрут для прогулки, когда хочется открыть новое место в городе.",
    solution:
      "Пользователь задаёт настроение, длительность и темп. Приложение передаёт эти параметры и точку старта сервису маршрутов.",
    result:
      "В интерфейсе можно настроить прогулку и посмотреть предложенный круговой маршрут на карте.",
  },
};

const vladPersonalProject: Project = {
  id: "vlad-personal-project",
  title: "SnowBall",
  scope: "personal",
  summary:
    "Десктопное приложение для сбора связанных публикаций из ВКонтакте методом «снежного кома».",
  technologies: ["Python", "FastAPI", "Electron", "React", "TypeScript", "GLiNER"],
  links: [
    {
      label: "Исходный код",
      href: "https://github.com/CatGamer7/snowball-parsing-app",
    },
  ],
  cover: {
    src: `${projectsImagesPath}vlad-personal-project-cover.png`,
    alt: "Экран настройки исходных записей и моделей SnowBall",
  },
  contributors: [
    {
      memberId: "vlad",
      contribution: "Работа над бэкендом и сборкой установщика для Windows",
    },
  ],
  story: {
    task: "Дать исследователю графический интерфейс для сбора публикаций, связанных с исходными источниками.",
    solution:
      "Бэкенд получает данные через VK API и использует GLiNER для извлечения сущностей, по которым ищет связанные публикации.",
    result:
      "В приложении можно указать исходные записи, выбрать модель и задать глубину сбора. В репозитории предусмотрена сборка установщика для Windows.",
  },
};

projects.push(
  pingwinWebsite,
  funFlowProject,
  vadimPersonalProject,
  mashaPersonalProject,
  vladPersonalProject,
);
