// Language switch: English by default, German on request (?lang=de or button). Stored in this browser only.
(() => {
  const root = document.documentElement;
  const get = () => { try { return localStorage.getItem('atlas-lang'); } catch { return null; } };
  // tab title and description carry their German text in data-de
  const head = l => document.querySelectorAll('title[data-de], meta[data-de]').forEach(e => {
    const k = e.tagName === 'META' ? 'content' : 'textContent';
    e.dataset.en ??= e[k]; e[k] = e.dataset[l];
  });
  const set = l => {
    root.dataset.l = l; root.lang = l; head(l);
    document.querySelectorAll('[data-lang]').forEach(b => b.setAttribute('aria-pressed', b.dataset.lang === l));
    document.dispatchEvent(new CustomEvent('atlas-lang', { detail: l }));
  };
  const q = new URLSearchParams(location.search).get('lang');
  if (q === 'de' || q === 'en') { try { localStorage.setItem('atlas-lang', q); } catch { /* private mode */ } }
  root.dataset.l = (q || get()) === 'de' ? 'de' : 'en'; root.lang = root.dataset.l; head(root.dataset.l);
  document.addEventListener('DOMContentLoaded', () => {
    set(root.dataset.l);
    document.querySelectorAll('[data-lang]').forEach(b => b.addEventListener('click', () => {
      try { localStorage.setItem('atlas-lang', b.dataset.lang); } catch { /* private mode */ }
      set(b.dataset.lang);
    }));
    document.querySelectorAll('nav [aria-current]').forEach(a => a.scrollIntoView({ block: 'nearest', inline: 'center' }));
  });
})();
