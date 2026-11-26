import { members } from "./members";

export interface Tool {
  name: string;
  category: string;
}

const toolCatalog: readonly Tool[] = [
  { name: "JavaScript", category: "Языки программирования" },
  { name: "TypeScript", category: "Языки программирования" },
  { name: "Python", category: "Языки программирования" },
  { name: "Java", category: "Языки программирования" },
  { name: "C", category: "Языки программирования" },
  { name: "C++", category: "Языки программирования" },
  { name: "C#", category: "Языки программирования" },
  { name: "Go", category: "Языки программирования" },
  { name: "Rust", category: "Языки программирования" },
  { name: "Kotlin", category: "Языки программирования" },
  { name: "Swift", category: "Языки программирования" },
  { name: "PHP", category: "Языки программирования" },
  { name: "Ruby", category: "Языки программирования" },
  { name: "HTML", category: "Разметка и стили" },
  { name: "CSS", category: "Разметка и стили" },
  { name: "Sass", category: "Разметка и стили" },
  { name: "Tailwind CSS", category: "Разметка и стили" },
  { name: "Vue", category: "Фреймворки и библиотеки" },
  { name: "React", category: "Фреймворки и библиотеки" },
  { name: "Angular", category: "Фреймворки и библиотеки" },
  { name: "Svelte", category: "Фреймворки и библиотеки" },
  { name: "Nuxt", category: "Фреймворки и библиотеки" },
  { name: "Next.js", category: "Фреймворки и библиотеки" },
  { name: "Express", category: "Фреймворки и библиотеки" },
  { name: "FastAPI", category: "Фреймворки и библиотеки" },
  { name: "Django", category: "Фреймворки и библиотеки" },
  { name: "Flask", category: "Фреймворки и библиотеки" },
  { name: "Spring Boot", category: "Фреймворки и библиотеки" },
  { name: "JavaFX", category: "Фреймворки и библиотеки" },
  { name: "PyTorch", category: "Фреймворки и библиотеки" },
  { name: "Figma", category: "Дизайн" },
  { name: "FigJam", category: "Дизайн" },
  { name: "Photoshop", category: "Дизайн" },
  { name: "Illustrator", category: "Дизайн" },
  { name: "Blender", category: "Дизайн" },
  { name: "Inkscape", category: "Дизайн" },
  { name: "PostgreSQL", category: "Базы данных" },
  { name: "MySQL", category: "Базы данных" },
  { name: "SQLite", category: "Базы данных" },
  { name: "MongoDB", category: "Базы данных" },
  { name: "Redis", category: "Базы данных" },
  { name: "Git", category: "Контроль версий" },
  { name: "GitHub", category: "Контроль версий" },
  { name: "GitVerse", category: "Контроль версий" },
  { name: "GitLab", category: "Контроль версий" },
  { name: "Docker", category: "Инфраструктура и CI/CD" },
  { name: "Docker Compose", category: "Инфраструктура и CI/CD" },
  { name: "Podman", category: "Инфраструктура и CI/CD" },
  { name: "Kubernetes", category: "Инфраструктура и CI/CD" },
  { name: "Nginx", category: "Инфраструктура и CI/CD" },
  { name: "GitHub Actions", category: "Инфраструктура и CI/CD" },
  { name: "Jenkins", category: "Инфраструктура и CI/CD" },
  { name: "Ansible", category: "Инфраструктура и CI/CD" },
  { name: "Terraform", category: "Инфраструктура и CI/CD" },
  { name: "Vite", category: "Сборка и зависимости" },
  { name: "Webpack", category: "Сборка и зависимости" },
  { name: "npm", category: "Сборка и зависимости" },
  { name: "pnpm", category: "Сборка и зависимости" },
  { name: "Yarn", category: "Сборка и зависимости" },
  { name: "Maven", category: "Сборка и зависимости" },
  { name: "Gradle", category: "Сборка и зависимости" },
  { name: "Vitest", category: "Тестирование" },
  { name: "Jest", category: "Тестирование" },
  { name: "Playwright", category: "Тестирование" },
  { name: "Cypress", category: "Тестирование" },
  { name: "JUnit", category: "Тестирование" },
  { name: "pytest", category: "Тестирование" },
];

const toolsByName = new Map<string, Tool>();

for (const skill of members.flatMap((member) => member.skills)) {
  const name = skill.trim();
  const key = name.toLowerCase();

  if (!key || toolsByName.has(key)) continue;

  const knownTool = toolCatalog.find((tool) => tool.name.toLowerCase() === key);
  toolsByName.set(key, { name, category: knownTool?.category ?? "Другое" });
}

export const tools: readonly Tool[] = [...toolsByName.values()].sort((a, b) =>
  a.category.localeCompare(b.category),
);
