/**
 * ╔══════════════════════════════════════════════════════╗
 * ║  PROJECTS                                            ║
 * ║  Add an entry with localized content for both languages.║
 * ╚══════════════════════════════════════════════════════╝
 */
export const projects = [
  {
    title: 'Sova — AI platform for engineers',
    description: 'A multi-agent platform for analyzing enterprise data. It is designed to reduce industry costs by 25–40%. I work on its ML components and infrastructure.',
    category: 'ml',                    // "ml" или "backend"
    tags: ['Python', 'Go', 'RAG'],
    cover: { c1: '#125446', c2: '#1B6B5A' },  // цвета градиента обложки
    localized: {
      en: {
        title: 'Sova — AI platform for engineers',
        description: 'A multi-agent platform for analyzing enterprise data. It is designed to reduce industry costs by 25–40%. I work on its ML components and infrastructure.',
        links: ['Presentation →', 'GitHub'],
      },
      ru: {
        title: 'Sova — ИИ-платформа для инженеров',
        description: 'Мультиагентная платформа для анализа корпоративных данных. Сокращает издержки индустрии на 25–40%. Отвечаю за ML-часть и инфраструктуру.',
        links: ['Презентация →', 'GitHub'],
      },
    },
    links: [
      { text: 'Presentation →', url: 'https://port-twenty-three.github.io/sova-pitch-deck/', muted: false },
      { text: 'GitHub', url: 'https://github.com/alakei1', muted: true },
    ],
  },
  {
    title: 'Telegram expense tracker',
    description: 'A bot with automatic expense categorization, Excel export, and reminders. Built with FastAPI and PostgreSQL.',
    category: 'backend',
    tags: ['Python', 'FastAPI', 'PostgreSQL'],
    cover: { c1: '#C96F5A', c2: '#E8A79B' },
    localized: {
      en: {
        title: 'Telegram expense tracker',
        description: 'A bot with automatic expense categorization, Excel export, and reminders. Built with FastAPI and PostgreSQL.',
        links: ['GitHub'],
      },
      ru: {
        title: 'Telegram-бот для учёта расходов',
        description: 'Бот с автоматической категоризацией трат, экспортом в Excel и напоминаниями. Бэкенд на FastAPI, хранение в PostgreSQL.',
        links: ['GitHub'],
      },
    },
    links: [
      { text: 'GitHub', url: 'https://github.com/alakei1', muted: true },
    ],
  },
];

/**
 * Категории проектов для фильтра.
 * key — это значение поля "category" выше.
 */
export const projectCategories = [
  { key: 'all', labels: { en: 'All', ru: 'Все' } },
  { key: 'ml', labels: { en: 'ML / AI', ru: 'ML / ИИ' } },
  { key: 'backend', labels: { en: 'Backend', ru: 'Backend' } },
];