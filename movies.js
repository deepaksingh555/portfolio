// Edit this list to show your own films: title, year, type ('true' or 'fiction'), note.
const films = [
  ['The Social Network', 2010, 'true', 'The founding of Facebook and the fights that followed.'],
  ['The Imitation Game', 2014, 'true', 'Alan Turing and the effort to break the Enigma code.'],
  ['Pirates of Silicon Valley', 1999, 'true', 'The early rivalry between Apple and Microsoft.'],
  ['The Matrix', 1999, 'fiction', 'A programmer learns that his world is a simulation.'],
  ['WarGames', 1983, 'fiction', 'A teenager dials into a military computer and starts a game.'],
  ['Tron', 1982, 'fiction', 'A developer is pulled inside the machine he programs.'],
  ['Her', 2013, 'fiction', 'A lonely writer falls for an operating system.'],
  ['3 Idiots', 2009, 'fiction', 'Three engineering students question how they are taught to learn.']
];
// One Wikimedia Commons photo per film, in the same order as the films above.
// To use your own picture, save it as movie1.jpg, movie2.jpg and so on.
const photos = [
  'Facebook Headquarters Menlo Park.jpg',
  'EnigmaMachine.jpg',
  '2019-08-04 Apple I computer.jpg',
  'Digital rain animation medium letters shine.gif',
  'IMSAI 8080 computer at the Computer History Museum.jpg',
  'Tron Arcade Machine.jpg',
  'Stockholm man with headphones (Unsplash).jpg',
  'Lake Pangong (Pangong Tso) in Ladakh.jpg',
];
const list = document.getElementById('list');
films.forEach(([title, year, type, note], i) => {
  const card = document.createElement('article');
  card.dataset.tags = type;
  card.innerHTML = `<div class="poster"><img alt=""><h2>${title}</h2><span>${year}</span></div><p>${note}</p><p class="credit"></p>`;
  loadPhoto(card.querySelector('img'), card.querySelector('.credit'), `movie${i + 1}.jpg`, photos[i]);
  list.append(card);
});

document.getElementById('pick').addEventListener('click', () => {
  const shown = [...list.children].filter(c => !c.hidden);
  const card = shown[Math.floor(Math.random() * shown.length)];
  [...list.children].forEach(c => c.classList.toggle('chosen', c === card));
  document.getElementById('picked').textContent = `Tonight: ${card.querySelector('h2').textContent}`;
  card.scrollIntoView({ block: 'nearest' });
});
