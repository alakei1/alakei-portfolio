/**
 * ╔══════════════════════════════════════════════════════╗
 * ║  SKILLS                                              ║
 * ║  Keep skill names factual and group them by category.║
 * ╚══════════════════════════════════════════════════════╝
 */
export const skills = [
  {
    id: 'backend',
    labels: { en: 'Backend', ru: 'Backend' },
    active: true,
    items: [
      { name: 'Python', labels: { en: 'Python', ru: 'Python' } },
      { name: 'FastAPI', labels: { en: 'FastAPI', ru: 'FastAPI' } },
      { name: 'Django', labels: { en: 'Django', ru: 'Django' } },
      { name: 'PostgreSQL / SQL', labels: { en: 'PostgreSQL / SQL', ru: 'PostgreSQL / SQL' } },
      { name: 'REST API / Swagger', labels: { en: 'REST API / Swagger', ru: 'REST API / Swagger' } },
      { name: 'SQLite', labels: { en: 'SQLite', ru: 'SQLite' } },
    ],
  },
  {
    id: 'devops',
    labels: { en: 'DevOps', ru: 'DevOps' },
    items: [
      { name: 'Linux / Bash', labels: { en: 'Linux / Bash', ru: 'Linux / Bash' } },
      { name: 'Docker / Compose', labels: { en: 'Docker / Compose', ru: 'Docker / Compose' } },
      { name: 'GitHub Actions', labels: { en: 'GitHub Actions', ru: 'GitHub Actions' } },
      { name: 'Nginx', labels: { en: 'Nginx', ru: 'Nginx' } },
      { name: 'Prometheus / Grafana', labels: { en: 'Prometheus / Grafana', ru: 'Prometheus / Grafana' } },
    ],
  },
  {
    id: 'ml',
    labels: { en: 'ML / Data', ru: 'ML / Данные' },
    items: [
      { name: 'pandas / NumPy', labels: { en: 'pandas / NumPy', ru: 'pandas / NumPy' } },
      { name: 'scikit-learn', labels: { en: 'scikit-learn', ru: 'scikit-learn' } },
      { name: 'Jupyter / Google Colab', labels: { en: 'Jupyter / Google Colab', ru: 'Jupyter / Google Colab' } },
      { name: 'RAG / Vector search', labels: { en: 'RAG / Vector search', ru: 'RAG / Векторный поиск' } },
    ],
  },
  {
    id: 'tools',
    labels: { en: 'Tools', ru: 'Инструменты' },
    items: [
      { name: 'Git / GitHub', labels: { en: 'Git / GitHub', ru: 'Git / GitHub' } },
      { name: 'VS Code / PyCharm', labels: { en: 'VS Code / PyCharm', ru: 'VS Code / PyCharm' } },
      { name: 'Postman / Swagger', labels: { en: 'Postman / Swagger', ru: 'Postman / Swagger' } },
      { name: 'Notion / Linear', labels: { en: 'Notion / Linear', ru: 'Notion / Linear' } },
    ],
  },
];