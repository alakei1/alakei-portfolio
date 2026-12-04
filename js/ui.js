/** Табы навыков, фильтр проектов, копирование email, форма, тост */

import { translate } from './i18n.js';

/** ── Toast ── */
const toast = document.getElementById('toast');
let toastTimer;

export function showToast(text, ms = 2500) {
  if (!toast) return;
  toast.textContent = text;
  toast.classList.add('is-visible');
  if (toastTimer !== undefined) window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => toast.classList.remove('is-visible'), ms);
}

/** ── Табы навыков ── */
function initTabs() {
  const root = document.querySelector('[data-skills-root]');
  if (!root) return;

  function activateTab(tab) {
    const id = tab.dataset.tab;
    const tabs = Array.from(root.querySelectorAll('.tab'));
    const panels = Array.from(root.querySelectorAll('.tabs__panel'));

    tabs.forEach((t) => {
      const isActive = t === tab;
      t.classList.toggle('is-active', isActive);
      t.setAttribute('aria-selected', String(isActive));
      t.tabIndex = isActive ? 0 : -1;
    });

    panels.forEach((p) => {
      const isActive = p.dataset.panel === id;
      p.classList.toggle('is-active', isActive);
    });
  }

  root.addEventListener('click', (event) => {
    const tab = event.target.closest('.tab');
    if (tab && root.contains(tab)) activateTab(tab);
  });

  root.addEventListener('keydown', (event) => {
    const currentTab = event.target.closest('.tab');
    if (!currentTab) return;
    const tabs = Array.from(root.querySelectorAll('.tab'));
    const idx = tabs.indexOf(currentTab);

    let next = null;
    if (event.key === 'ArrowRight') next = tabs[(idx + 1) % tabs.length];
    else if (event.key === 'ArrowLeft') next = tabs[(idx - 1 + tabs.length) % tabs.length];
    else if (event.key === 'Home') next = tabs[0];
    else if (event.key === 'End') next = tabs[tabs.length - 1];
    else return;

    event.preventDefault();
    if (next) { next.focus(); activateTab(next); }
  });
}

/** ── Фильтр проектов ── */
function initFilter() {
  const filters = document.getElementById('projectsFilters');
  if (!filters) return;

  filters.addEventListener('click', (event) => {
    const chip = event.target.closest('.chip');
    if (!chip || !filters.contains(chip)) return;
    const f = chip.dataset.filter;
    filters.querySelectorAll('.chip').forEach((currentChip) => {
      const isActive = currentChip === chip;
      currentChip.classList.toggle('is-active', isActive);
      currentChip.setAttribute('aria-pressed', String(isActive));
    });
    document.querySelectorAll('.project').forEach((project) => {
      const show = f === 'all' || project.dataset.cat === f;
      project.classList.toggle('is-hidden', !show);
    });
  });
}

/** ── Копирование email ── */
function initCopy() {
  const copyBtn = document.querySelector('.copy-btn');
  if (!copyBtn) return;

  copyBtn.addEventListener('click', async () => {
    const value = copyBtn.dataset.copy || '';

    if (navigator.clipboard && window.isSecureContext) {
      try {
        await navigator.clipboard.writeText(value);
        showToast(translate('toast.copied'));
        return;
      } catch (_) { /* fallthrough */ }
    }
    showToast(translate('toast.manualCopy', { email: value }), 4000);
  });
}

/** ── Форма Formspree ── */
function initForm() {
  const form = document.getElementById('contactForm');
  if (!form) return;

  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    if (!/^https:\/\/formspree\.io\/f\/[a-zA-Z0-9]+$/.test(form.action)) {
      showToast(translate('toast.formConfig'), 4000);
      return;
    }

    const btn = form.querySelector('button[type=submit]');
    if (!btn) return;

    const label = btn.querySelector('[data-i18n]');
    if (label) label.textContent = translate('toast.sending');
    else btn.textContent = translate('toast.sending');
    btn.disabled = true;

    try {
      const res = await fetch(form.action, {
        method: 'POST',
        body: new FormData(form),
        headers: { Accept: 'application/json' },
      });

      if (res.ok) {
        showToast(translate('toast.sent'), 2500);
        form.reset();
      } else {
        showToast(translate('toast.sendError'), 3000);
      }
    } catch {
      showToast(translate('toast.networkError'), 3000);
    } finally {
      if (label) label.textContent = translate('contact.submit');
      else btn.textContent = translate('contact.submit');
      btn.disabled = false;
    }
  });
}

export function initUI() {
  initTabs();
  initFilter();
  initCopy();
  initForm();
}