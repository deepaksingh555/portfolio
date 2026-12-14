// Edit this list to show your own trips: name, area ('delhi' or 'away'), where, note.
const places = [
  ["Humayun's Tomb", 'delhi', 'Nizamuddin', 'A Mughal garden tomb that came before the Taj Mahal. Go late in the day for warm light on the stone.'],
  ['Qutub Minar', 'delhi', 'Mehrauli', 'A tall carved minaret surrounded by some of the oldest monuments in the city.'],
  ['Lodhi Garden', 'delhi', 'Central Delhi', 'Old tombs, big trees and long paths. Good for a slow morning walk.'],
  ['Taj Mahal', 'away', 'Agra', 'White marble that changes colour through the day. Closed on Fridays.'],
  ['Amber Fort', 'away', 'Jaipur', 'A hilltop fort with courtyards, mirror work and wide views.'],
  ['Rishikesh', 'away', 'Uttarakhand', 'River rafting, suspension bridges and evenings beside the Ganga.'],
  ['Bara Imambara', 'away', 'Lucknow', 'Famous for its great hall and the maze of passages above it.']
];
const list = document.getElementById('list');
const count = document.querySelector('.count');
let seen = [];
try { seen = JSON.parse(localStorage.getItem('seen')) || []; } catch (e) {}

function tally() { count.textContent = `You have seen ${seen.length} of ${places.length} places.`; }

places.forEach(([name, area, where, note]) => {
  const card = document.createElement('article');
  card.dataset.tags = area;
  card.innerHTML = `<h2>${name}</h2><p class="stack">${where}</p><p>${note}</p><label><input type="checkbox"> I have been here</label>`;
  const box = card.querySelector('input');
  box.checked = seen.includes(name);
  box.addEventListener('change', () => {
    seen = box.checked ? [...seen, name] : seen.filter(n => n !== name);
    try { localStorage.setItem('seen', JSON.stringify(seen)); } catch (e) {}
    tally();
  });
  list.append(card);
});
tally();
