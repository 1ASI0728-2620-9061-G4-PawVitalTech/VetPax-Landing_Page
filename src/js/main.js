import { initI18n } from './i18n.js';
import { initNavigation } from './navigation.js';
import { APP_URLS, CONTACT_EMAIL, YOUTUBE_VIDEO_ID } from './config.js';

initI18n();
initNavigation();

// Un CTA se dirige al producto real solo cuando el equipo suministra una URL.
// Mientras tanto queda disponible la navegación a la descripción del producto.
Object.entries(APP_URLS).forEach(([target, url]) => {
  if (!url || !/^https:\/\//i.test(url)) return;
  document.querySelectorAll(`[data-app-link="${target}"]`).forEach((anchor) => {
    anchor.href = url;
    anchor.rel = 'noopener noreferrer';
  });
});

if (CONTACT_EMAIL && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(CONTACT_EMAIL)) {
  const contact = document.querySelector('[data-placeholder-email]');
  if (contact) { contact.href = `mailto:${CONTACT_EMAIL}`; contact.removeAttribute('data-placeholder-email'); }
}

// Inserta el video real cuando el ID de YouTube se configure en config.js.
if (/^[A-Za-z0-9_-]{11}$/.test(YOUTUBE_VIDEO_ID)) {
  const slot = document.querySelector('#video-slot');
  if (slot) {
    const iframe = document.createElement('iframe');
    iframe.src = `https://www.youtube-nocookie.com/embed/${YOUTUBE_VIDEO_ID}`;
    iframe.title = 'VetPax About-the-Product';
    iframe.loading = 'lazy';
    iframe.referrerPolicy = 'strict-origin-when-cross-origin';
    iframe.allow = 'accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture; web-share';
    iframe.allowFullscreen = true;
    slot.replaceWith(iframe);
    const pending = document.querySelector('.video-bottom');
    if (pending) pending.hidden = true;
  }
}
