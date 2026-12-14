const root = document.documentElement;
const button = document.getElementById('theme');

function saved() {
  try { return localStorage.getItem('theme'); } catch (e) { return null; }
}

const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
root.dataset.theme = saved() || (prefersDark ? 'dark' : 'light');

button.addEventListener('click', () => {
  root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
  try { localStorage.setItem('theme', root.dataset.theme); } catch (e) {}
});

// Filter buttons on the Travel and Movies pages
document.querySelectorAll('[data-filter]').forEach(btn => btn.addEventListener('click', () => {
  document.querySelectorAll('[data-filter]').forEach(b => b.setAttribute('aria-pressed', b === btn));
  document.querySelectorAll('#list > article').forEach(card => {
    card.hidden = btn.dataset.filter !== 'all' && card.dataset.tags !== btn.dataset.filter;
  });
}));

// Hamburger menu for small screens
const burger = document.getElementById('burger');
const header = burger.closest('header');
root.classList.add('js');

function setMenu(isOpen) {
  header.classList.toggle('open', isOpen);
  burger.setAttribute('aria-expanded', isOpen);
}
burger.addEventListener('click', () => setMenu(!header.classList.contains('open')));
document.querySelectorAll('#menu a').forEach(a => a.addEventListener('click', () => setMenu(false)));
document.addEventListener('click', e => { if (!header.contains(e.target)) setMenu(false); });
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && header.classList.contains('open')) { setMenu(false); burger.focus(); }
});
window.matchMedia('(min-width: 1001px)').addEventListener('change', () => setMenu(false));
