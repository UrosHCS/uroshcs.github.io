const gallery = document.querySelector('.scenes');
const image = gallery.querySelector('img');
const controls = gallery.querySelector('figcaption');
const [previous, next] = controls.querySelectorAll('button');
const counter = controls.querySelector('.counter');
const label = controls.querySelector('.label');
const motion = matchMedia('(prefers-reduced-motion: no-preference)');

const scenes = [
  { src: image.src, title: image.dataset.label, alt: image.alt },
  { src: 'art/diving.svg', title: 'Scuba diving', alt: 'A scuba diver swimming past fish and coral' },
  { src: 'art/guitar.svg', title: 'Guitar', alt: 'An electric guitar and amplifier' },
  { src: 'art/studio.svg', title: 'Home studio', alt: 'A keyboard, microphone and studio monitors' },
];
let current = 0;

function show(index) {
  current = (index + scenes.length) % scenes.length;
  const scene = scenes[current];
  image.src = motion.matches ? scene.src + '#animate' : scene.src;
  image.alt = scene.alt;
  counter.textContent = [current + 1, scenes.length].map(n => String(n).padStart(2, '0')).join(' / ');
  label.textContent = scene.title;
}

previous.addEventListener('click', () => show(current - 1));
next.addEventListener('click', () => show(current + 1));
motion.addEventListener('change', () => show(current));
show(current);
controls.hidden = false;
