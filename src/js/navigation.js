import { getLanguage } from './i18n.js';

export function initNavigation() {
  const toggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('#main-nav');
  if (!toggle || !nav) return;

  const setOpen = (open) => {
    nav.classList.toggle('is-open', open);
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', getLanguage() === 'es'
      ? (open ? 'Cerrar menú' : 'Abrir menú')
      : (open ? 'Close menu' : 'Open menu'));
    const icon = toggle.querySelector('use');
    if (icon) icon.setAttribute('href', open ? '#i-close' : '#i-menu');
  };
  toggle.addEventListener('click', () => setOpen(toggle.getAttribute('aria-expanded') !== 'true'));
  nav.querySelectorAll('a').forEach((anchor) => anchor.addEventListener('click', () => setOpen(false)));
  document.addEventListener('keydown', (event) => { if (event.key === 'Escape') setOpen(false); });
  window.addEventListener('resize', () => { if (window.innerWidth > 850) setOpen(false); });
  document.addEventListener('vetpax:language', () => setOpen(toggle.getAttribute('aria-expanded') === 'true'));
}
