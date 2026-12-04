/** Reveal, counters, and the experience ring */

const prefersReducedMotion = () =>
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const easeInOutQuad = (t) =>
  t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;

/** Reveal on scroll */
function initReveal() {
  const reveals = [...document.querySelectorAll('.reveal')]
    .filter((el) => !el.closest('.hero'));

  const finishReveal = (el) => {
    el.classList.remove('reveal');
    el.classList.add('is-visible');
  };

  if (!('IntersectionObserver' in window) || prefersReducedMotion()) {
    reveals.forEach(finishReveal);
    return;
  }

  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      el.classList.add('is-visible');

        window.setTimeout(() => finishReveal(el), 800);
      io.unobserve(el);
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -20px 0px' });

  reveals.forEach((el) => io.observe(el));
}

/** Анимированные счётчики */
function formatCounter(value, el) {
  const suffix = el.dataset.suffix || '';
  const format = el.dataset.format || 'plain';
  const display = format === 'thousand-dot'
    ? value.toLocaleString('de-DE')
    : String(value);
  return display + suffix;
}

function animateCounter(el) {
  if (el.dataset.animated === '1') return;
  el.dataset.animated = '1';

  const target = parseFloat(el.dataset.counter || '');
  if (!Number.isFinite(target)) return;

  if (prefersReducedMotion()) {
    el.textContent = formatCounter(target, el);
    return;
  }

  const duration = target <= 10 ? 800 : target <= 100 ? 1100 : 1500;
  const start = performance.now();
  let lastText = '';

  const tick = (now) => {
    const t = Math.min((now - start) / duration, 1);
    const value = Math.round(target * easeInOutQuad(t));
    const text = formatCounter(value, el);
    if (text !== lastText) { el.textContent = text; lastText = text; }
    if (t < 1) requestAnimationFrame(tick);
    else el.textContent = formatCounter(target, el);
  };
  requestAnimationFrame(tick);
}

/** Кольцо прогресса */
function animateRing(ring) {
  if (ring.dataset.animated === '1') return;
  ring.dataset.animated = '1';
  const target = ring.dataset.ring || '0';

  if (prefersReducedMotion()) {
    ring.style.setProperty('--p', target);
    return;
  }
  ring.style.setProperty('--p', '0');
  requestAnimationFrame(() => {
    window.setTimeout(() => ring.style.setProperty('--p', target), 60);
  });
}

/** Shared observer for counters and the experience ring */
function initObservers() {
  if (!('IntersectionObserver' in window)) {
    document.querySelectorAll('[data-counter]').forEach(animateCounter);
    document.querySelectorAll('[data-ring]').forEach(animateRing);
    return;
  }

  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const el = entry.target;

      if (el.matches('[data-counter]')) animateCounter(el);
      if (el.matches('[data-ring]')) animateRing(el);
      io.unobserve(el);
    });
  }, { threshold: 0.2 });

  document.querySelectorAll('[data-counter]').forEach((el) => io.observe(el));
  document.querySelectorAll('[data-ring]').forEach((el) => io.observe(el));
}

export function initAnimations() {
  initReveal();
  initObservers();
}