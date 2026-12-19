const gallery = document.querySelector('.gallery');
const track = gallery.querySelector('.gallery-track');
const slides = [...gallery.querySelectorAll('.gallery-slide')];
const thumbs = [...gallery.querySelectorAll('.gallery-thumbs button')];
const previous = gallery.querySelector('.gallery-prev');
const next = gallery.querySelector('.gallery-next');
const caption = gallery.querySelector('.gallery-caption');
const enlarge = gallery.querySelector('.gallery-enlarge');
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
let current = 0;

function updateSelection(index) {
  current = index;
  thumbs.forEach((thumb, position) => {
    if (position === index) thumb.setAttribute('aria-current', 'true');
    else thumb.removeAttribute('aria-current');
  });
  const label = thumbs[index].dataset.label;
  caption.textContent = label + ' · ' + (index + 1) + ' de ' + slides.length;
  const sample = slides[index].querySelector('a');
  enlarge.hidden = !sample;
  if (sample) enlarge.href = sample.href;
  else enlarge.removeAttribute('href');
}

function show(index) {
  const position = (index + slides.length) % slides.length;
  track.scrollTo({
    left: position * track.clientWidth,
    behavior: reduceMotion.matches ? 'instant' : 'smooth',
  });
  updateSelection(position);
}

track.addEventListener('scrollend', () => {
  const index = Math.round(track.scrollLeft / track.clientWidth);
  updateSelection(Math.max(0, Math.min(slides.length - 1, index)));
});

gallery.addEventListener('keydown', event => {
  if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
  event.preventDefault();
  show(current + (event.key === 'ArrowRight' ? 1 : -1));
});

thumbs.forEach((thumb, index) => thumb.addEventListener('click', () => show(index)));
previous.addEventListener('click', () => show(current - 1));
next.addEventListener('click', () => show(current + 1));
gallery.querySelector('.gallery-thumbs').hidden = false;
previous.hidden = false;
next.hidden = false;
