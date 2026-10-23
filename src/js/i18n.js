const STORAGE_KEY = 'vetpax-language';
let dictionaries = { en: {}, es: {} };

function getInitialLanguage() {
  try { return localStorage.getItem(STORAGE_KEY) === 'es' ? 'es' : 'en'; }
  catch { return 'en'; }
}

export function getLanguage() { return document.documentElement.lang === 'es' ? 'es' : 'en'; }

export function applyLanguage(lang) {
  const chosen = lang === 'es' ? 'es' : 'en';
  const strings = dictionaries[chosen];
  document.documentElement.lang = chosen;
  document.querySelectorAll('[data-i18n]').forEach((node) => {
    const value = strings[node.dataset.i18n];
    if (typeof value === 'string') node.textContent = value;
  });
  document.querySelectorAll('[data-i18n-aria]').forEach((node) => {
    const value = strings[node.dataset.i18nAria];
    if (typeof value === 'string') node.setAttribute('aria-label', value);
  });
  document.querySelectorAll('[data-language]').forEach((button) => {
    button.setAttribute('aria-pressed', String(button.dataset.language === chosen));
  });
  document.title = chosen === 'es' ? 'VetPax | Continuidad del cuidado veterinario' : 'VetPax | Veterinary care continuity';
  const desc = document.querySelector('meta[name="description"]');
  if (desc) desc.content = chosen === 'es'
    ? 'VetPax conecta propietarios y profesionales veterinarios para coordinar citas, tratamientos y cuidados diarios.'
    : 'VetPax connects pet owners and veterinary professionals to coordinate daily care, appointments and treatment follow-up.';
  const ogTitle = document.querySelector('meta[property="og:title"]');
  const ogDescription = document.querySelector('meta[property="og:description"]');
  if (ogTitle) ogTitle.content = document.title;
  if (ogDescription) ogDescription.content = chosen === 'es' ? 'El cuidado continúa fuera de la clínica con VetPax.' : 'Care continues beyond the clinic with VetPax.';
  try { localStorage.setItem(STORAGE_KEY, chosen); } catch { /* almacenamiento opcional */ }
  document.dispatchEvent(new CustomEvent('vetpax:language', {detail: {language: chosen}}));
}

export async function initI18n() {
  // Inglés inicial incluso sin JS. Idiomas disponibles: en_US y es_419.
  try {
    const responses = await Promise.all([
      fetch('/locales/en.json'),
      fetch('/locales/es.json'),
    ]);
    if (responses.some((response) => !response.ok)) throw new Error('Locales not found');
    const [en, es] = await Promise.all(responses.map((response) => response.json()));
    dictionaries = { en, es };
  } catch (err) {
    console.warn('Translations could not be loaded. Using initial English content.', err);
  }
  applyLanguage(getInitialLanguage());
  document.querySelectorAll('[data-language]').forEach((button) => {
    button.addEventListener('click', () => applyLanguage(button.dataset.language));
  });
}
