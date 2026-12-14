// Snake
const canvas = document.getElementById('board');
const ctx = canvas.getContext('2d');
const status = document.getElementById('snake-status');
const SIZE = 20, CELLS = 20;
const moves = { up: [0, -1], down: [0, 1], left: [-1, 0], right: [1, 0] };
let snake, food, dir, next, timer, score, best = 0;
try { best = Number(localStorage.getItem('snakeBest')) || 0; } catch (e) {}

function placeFood() {
  do food = [Math.floor(Math.random() * CELLS), Math.floor(Math.random() * CELLS)];
  while (snake.some(([x, y]) => x === food[0] && y === food[1]));
}
function draw() {
  ctx.fillStyle = '#121b33';
  ctx.fillRect(0, 0, 400, 400);
  ctx.fillStyle = '#ffc857';
  ctx.fillRect(food[0] * SIZE + 3, food[1] * SIZE + 3, SIZE - 6, SIZE - 6);
  ctx.fillStyle = '#6cc4f5';
  snake.forEach(([x, y]) => ctx.fillRect(x * SIZE + 1, y * SIZE + 1, SIZE - 2, SIZE - 2));
}
function step() {
  dir = next;
  const head = [snake[0][0] + dir[0], snake[0][1] + dir[1]];
  const eating = head[0] === food[0] && head[1] === food[1];
  const body = eating ? snake : snake.slice(0, -1);
  const crashed = head[0] < 0 || head[1] < 0 || head[0] >= CELLS || head[1] >= CELLS ||
    body.some(([x, y]) => x === head[0] && y === head[1]);
  if (crashed) {
    clearInterval(timer); timer = null;
    best = Math.max(best, score);
    try { localStorage.setItem('snakeBest', best); } catch (e) {}
    status.textContent = `Game over. Score ${score}, best ${best}. Press Start to play again.`;
    return;
  }
  snake = [head, ...body];
  if (eating) { score++; placeFood(); }
  status.textContent = `Score ${score}, best ${best}`;
  draw();
}
function reset() { snake = [[9, 10], [8, 10], [7, 10]]; dir = next = moves.right; score = 0; placeFood(); draw(); }
function turn(name) {
  const m = moves[name];
  if (m && (m[0] !== -dir[0] || m[1] !== -dir[1])) next = m;
}
document.getElementById('start').addEventListener('click', () => {
  clearInterval(timer); reset(); timer = setInterval(step, 130);
});
document.addEventListener('keydown', e => {
  const name = { ArrowUp: 'up', ArrowDown: 'down', ArrowLeft: 'left', ArrowRight: 'right', w: 'up', s: 'down', a: 'left', d: 'right' }[e.key];
  if (name && timer) { e.preventDefault(); turn(name); }
});
document.querySelectorAll('[data-dir]').forEach(b => b.addEventListener('click', () => turn(b.dataset.dir)));
reset();

// Memory match
const names = ['PHP', 'JS', 'SQL', 'CSS', 'HTML', 'Java', 'C++', 'Node'];
const grid = document.getElementById('cards');
const info = document.getElementById('memory-status');
let open = [], tries = 0, found = 0, wait;

function deal() {
  clearTimeout(wait);
  open = []; tries = 0; found = 0; grid.innerHTML = '';
  info.textContent = 'Find the 8 matching pairs.';
  const deck = [...names, ...names];
  for (let i = deck.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [deck[i], deck[j]] = [deck[j], deck[i]];
  }
  deck.forEach(name => {
    const card = document.createElement('button');
    card.type = 'button';
    card.setAttribute('aria-label', 'Hidden card');
    card.addEventListener('click', () => flip(card, name));
    grid.append(card);
  });
}
function show(card, text) { card.textContent = text; card.setAttribute('aria-label', text || 'Hidden card'); }
function flip(card, name) {
  if (open.length === 2 || card.textContent) return;
  show(card, name);
  open.push(card);
  if (open.length < 2) return;
  tries++;
  if (open[0].textContent === open[1].textContent) {
    found++; open = [];
    info.textContent = found === names.length ? `You won in ${tries} tries.` : `${found} of 8 pairs, ${tries} tries`;
  } else {
    info.textContent = `${found} of 8 pairs, ${tries} tries`;
    wait = setTimeout(() => { open.forEach(c => show(c, '')); open = []; }, 800);
  }
}
document.getElementById('shuffle').addEventListener('click', deal);
deal();
