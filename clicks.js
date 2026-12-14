// Photos from Wikimedia Commons: caption and file name.
// To show your own, save them as click1.jpg to click6.jpg and change the captions.
const photos = [
  ['Taj Mahal, Agra', 'Taj Mahal, Agra, India edit3.jpg'],
  ["Humayun's Tomb, Delhi", 'Tomb of Humayun, Delhi.jpg'],
  ['Amber Fort, Jaipur', 'Jaipur 03-2016 05 Amber Fort.jpg'],
  ['Qutub Minar, Delhi', 'Qutub Minar in Delhi 03-2016.jpg'],
  ['Lakshman Jhula, Rishikesh', 'Rishikesh, Lakshman Jhula.jpg'],
  ['Bara Imambara, Lucknow', 'Bara Imambara Lucknow.jpg']
];
const list = document.getElementById('list');
const viewer = document.getElementById('viewer');
let current = 0;

const items = photos.map(([caption, file], i) => {
  const figure = document.createElement('figure');
  figure.className = 'photo';
  figure.innerHTML = '<button type="button"><img><span></span></button><figcaption class="credit"></figcaption>';
  const img = figure.querySelector('img');
  const credit = figure.querySelector('.credit');
  img.alt = caption;
  figure.querySelector('span').textContent = caption;
  figure.querySelector('button').addEventListener('click', () => { show(i); viewer.showModal(); });
  list.append(figure);
  loadPhoto(img, credit, `click${i + 1}.jpg`, file);
  return { img, credit, caption };
});
function show(i) {
  current = (i + items.length) % items.length;
  const { img, credit, caption } = items[current];
  viewer.querySelector('img').src = img.src;
  viewer.querySelector('img').alt = caption;
  viewer.querySelector('p').textContent = caption;
  viewer.querySelector('.credit').innerHTML = credit.innerHTML;
}
document.getElementById('prev').addEventListener('click', () => show(current - 1));
document.getElementById('next').addEventListener('click', () => show(current + 1));
document.getElementById('close').addEventListener('click', () => viewer.close());
viewer.addEventListener('keydown', e => {
  if (e.key === 'ArrowLeft') show(current - 1);
  if (e.key === 'ArrowRight') show(current + 1);
});
