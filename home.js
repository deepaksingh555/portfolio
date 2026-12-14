// Builds the home page from data.js
const $ = id => document.getElementById(id);
function el(tag, text, cls) {
  const node = document.createElement(tag);
  if (text) node.textContent = text;
  if (cls) node.className = cls;
  return node;
}

// Hero buttons
[['Resume', DATA.resume], ['GitHub', DATA.github], ['LinkedIn', DATA.linkedin], ['Email', 'mailto:' + DATA.email]]
  .forEach(([label, href]) => {
    if (!href) return;
    const a = el('a', label, 'btn ghost');
    a.href = href;
    $('actions').append(a);
  });

// Moving skill strip (listed twice so it loops without a gap)
const all = Object.values(DATA.skills).flat();
[...all, ...all].forEach((s, i) => $('ticker').append(el('span', s, i < all.length ? '' : 'copy')));

Object.entries(DATA.skills).forEach(([group, items]) => {
  const box = el('div', '', 'kit');
  const list = el('ul');
  items.forEach(s => list.append(el('li', s)));
  box.append(el('h3', group), list);
  $('skills').append(box);
});

DATA.experience.forEach(job => {
  const item = el('li');
  item.append(el('p', job.when, 'when'), el('h3', `${job.title}, ${job.place}`), el('p', job.text));
  if (job.sample) item.append(el('span', 'Sample', 'tag'));
  $('jobs').append(item);
});

DATA.projects.forEach(p => {
  const card = el('article');
  card.dataset.kind = p.type;
  card.append(el('h3', p.name), el('p', p.text), el('p', p.stack.join(', '), 'stack'));
  if (p.link) {
    const a = el('a', 'View project');
    a.href = p.link;
    card.append(a);
  }
  if (p.sample) card.append(el('span', 'Sample', 'tag'));
  // Light follows the pointer across the card
  card.addEventListener('pointermove', e => {
    const box = card.getBoundingClientRect();
    card.style.setProperty('--x', `${e.clientX - box.left}px`);
    card.style.setProperty('--y', `${e.clientY - box.top}px`);
  });
  $('work').append(card);
});

document.querySelectorAll('[data-kind][aria-pressed]').forEach(btn => btn.addEventListener('click', () => {
  document.querySelectorAll('[data-kind][aria-pressed]').forEach(b => b.setAttribute('aria-pressed', b === btn));
  document.querySelectorAll('#work article').forEach(c => {
    c.hidden = btn.dataset.kind !== 'all' && c.dataset.kind !== btn.dataset.kind;
  });
}));

// Email and copy button
$('mail').textContent = DATA.email;
$('mail').href = 'mailto:' + DATA.email;
$('copy').addEventListener('click', () => {
  const failed = () => { $('copied').textContent = 'Could not copy. Select the address above.'; };
  if (!navigator.clipboard) return failed();
  navigator.clipboard.writeText(DATA.email).then(() => { $('copied').textContent = 'Email copied'; }, failed);
});

function tick() {
  $('clock').textContent = new Date().toLocaleTimeString('en-IN', { timeZone: 'Asia/Kolkata' });
}
tick();
setInterval(tick, 1000);

// Highlight the menu link for the section on screen
const links = [...document.querySelectorAll('nav a[href^="#"]')];
function mark() {
  let current;
  links.forEach(a => {
    const section = document.querySelector(a.getAttribute('href'));
    if (section.getBoundingClientRect().top < window.innerHeight * 0.4) current = a;
  });
  if (window.innerHeight + window.scrollY >= document.body.scrollHeight - 4) current = links[links.length - 1];
  links.forEach(a => a === current ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current'));
}
window.addEventListener('scroll', mark, { passive: true });
mark();

// Sections fade in the first time they are reached
if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const watcher = new IntersectionObserver(entries => entries.forEach(e => {
    if (e.isIntersecting) { e.target.classList.remove('waiting'); watcher.unobserve(e.target); }
  }), { rootMargin: '0px 0px -10% 0px' });
  document.querySelectorAll('.reveal').forEach(s => { s.classList.add('waiting'); watcher.observe(s); });
}
