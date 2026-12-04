import { config } from './data/config.js';

const supportedLanguages = ['en', 'ru'];
let currentLanguage = 'en';

export function initLanguage() {
  try {
    const savedLanguage = window.localStorage.getItem('language');
    if (supportedLanguages.includes(savedLanguage)) currentLanguage = savedLanguage;
  } catch {
    currentLanguage = 'en';
  }
  setLanguage(currentLanguage, false);
  return currentLanguage;
}

export function getLanguage() {
  return currentLanguage;
}

export function setLanguage(language, persist = true) {
  if (!supportedLanguages.includes(language)) return;
  currentLanguage = language;
  document.documentElement.lang = language;
  document.querySelectorAll('[data-language]').forEach((button) => {
    const isActive = button.dataset.language === language;
    button.setAttribute('aria-pressed', String(isActive));
  });
  if (!persist) return;
  try {
    window.localStorage.setItem('language', language);
  } catch {
    // Language switching still works when storage is unavailable.
  }
}

export function translate(key, values = {}) {
  const phrase = config.translations[currentLanguage][key] || key;
  return phrase.replace(/\{(\w+)\}/g, (_, name) => values[name] ?? '');
}

export function applyTranslations() {
  const strings = config.translations[currentLanguage];
  const values = config.localized[currentLanguage];

  document.querySelectorAll('[data-i18n]').forEach((element) => {
    const phrase = strings[element.dataset.i18n];
    if (phrase === undefined) return;
    const text = phrase.replace(/\{(\w+)\}/g, (_, name) => values[name] ?? '');
    if (element.hasAttribute('data-i18n-html')) element.innerHTML = text;
    else element.textContent = text;
  });

  document.querySelectorAll('[data-i18n-placeholder]').forEach((element) => {
    const phrase = strings[element.dataset.i18nPlaceholder];
    if (phrase !== undefined) element.setAttribute('placeholder', phrase);
  });

  document.querySelectorAll('[data-i18n-aria-label]').forEach((element) => {
    const phrase = strings[element.dataset.i18nAriaLabel];
    if (phrase !== undefined) element.setAttribute('aria-label', phrase);
  });

  document.querySelectorAll('[data-i18n-alt]').forEach((element) => {
    const phrase = strings[element.dataset.i18nAlt];
    if (phrase !== undefined) element.setAttribute('alt', phrase);
  });

  document.title = strings['page.title'];
  document.querySelector('meta[name="description"]')?.setAttribute('content', strings['page.description']);
  document.querySelector('meta[property="og:title"]')?.setAttribute('content', strings['page.title']);
  document.querySelector('meta[property="og:description"]')?.setAttribute('content', strings['page.description']);
}
