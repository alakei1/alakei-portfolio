import { config } from './data/config.js';
import { projects, projectCategories } from './data/projects.js';
import { skills } from './data/skills.js';

import { applyConfig, renderSkills, renderProjects, renderPartners } from './render.js';
import { initAnimations } from './animations.js';
import { initUI } from './ui.js';
import { initTilt } from './tilt.js';
import { applyTranslations, initLanguage, setLanguage } from './i18n.js';

let currentLanguage = initLanguage();

function renderLanguage() {
  applyTranslations();
  applyConfig(config, currentLanguage);
  renderPartners(
    document.getElementById('partnersList'),
    config.partners,
    config.localized[currentLanguage].partnerSuffix,
    currentLanguage
  );
  renderProjects(
    document.getElementById('projectsGrid'),
    document.getElementById('projectsFilters'),
    projects,
    projectCategories,
    currentLanguage
  );
  renderSkills(
    document.getElementById('skillsRoot'),
    skills,
    currentLanguage,
    config.translations[currentLanguage]['skills.categories']
  );
}

document.querySelectorAll('[data-language]').forEach((button) => {
  button.addEventListener('click', () => {
    const language = button.dataset.language;
    if (language === currentLanguage) return;
    currentLanguage = language;
    setLanguage(language);
    renderLanguage();
    initAnimations();
    initTilt();
  });
});

/** Year */
const yearEl = document.getElementById('year');
if (yearEl) yearEl.textContent = String(new Date().getFullYear());

/** Проверка фото */
document.querySelectorAll('.hero__photo img').forEach((img) => {
  const handleError = () => {
    const parent = img.closest('.hero__photo');
    img.remove();
    if (parent) parent.classList.add('hero__photo--fallback');
  };
  if (img.complete && img.naturalWidth === 0) handleError();
  else img.addEventListener('error', handleError, { once: true });
});

/** Render the selected language and profile data. */
renderLanguage();

/** Initialize interactions. */
initAnimations();
initUI();
initTilt();