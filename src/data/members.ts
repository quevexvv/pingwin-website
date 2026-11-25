export interface Member {
  id: string;
  name: string;
  group: string;
  role: string;
  avatarSrc: string;
  skills: readonly string[];
  contact: {
    label: string;
    href: string;
  }[];
}

export const members: readonly Member[] = [
  {
    id: "vadim",
    name: "Вадим Воронин",
    group: "8K51T",
    role: "Отвечает за карточки, навыки и данные участников, оформление репозитория, Docker, CI/CD и публикацию сайта.",
    avatarSrc: "/images/members/vadim-cover.png",
    skills: ["Python", "TypeScript", "Docker", "GitHub Actions", "Git"],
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
    role: "Готовит макет страницы, дизайн карточек, эмблемы, картинки и другое.",
    avatarSrc: "/images/members/masha-cover.png",
    skills: ["Figma", "TypeScript", "Python", "Git"],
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
    role: "Собирает полную страницу в App.vue, делает меню, разделы о команде и проектах, подвал и общие стили",
    avatarSrc: "/images/members/vlad-cover.png",
    skills: ["Java", "TypeScript", "Git"],
    contact: [
      { label: "Email", href: "mailto:vladislav.demchenko@gmail.com" },
      { label: "GitHub", href: "https://github.com/Kasher5565" },
      { label: "Telegram", href: "https://t.me/Kasher556" },
    ],
  },
];
