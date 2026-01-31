const slides = document.querySelectorAll('.slide');
let current = 0;
let startX = 0;

function updateSlides() {
  slides.forEach((slide, index) => {
    slide.className = 'slide';

    if (index === current) {
      slide.classList.add('active');
    } else if (index === current - 1) {
      slide.classList.add('left');
    } else if (index === current + 1) {
      slide.classList.add('right');
    } else if (index < current - 1) {
      slide.classList.add('far-left');
    } else if (index > current + 1) {
      slide.classList.add('far-right');
    }
  });
}

updateSlides();

/* Touch swipe */
document.addEventListener('touchstart', e => {
  startX = e.touches[0].clientX;
});

document.addEventListener('touchend', e => {
  const endX = e.changedTouches[0].clientX;
  handleSwipe(endX);
});

/* Mouse drag */
document.addEventListener('mousedown', e => {
  startX = e.clientX;
});

document.addEventListener('mouseup', e => {
  handleSwipe(e.clientX);
});

function handleSwipe(endX) {
  const diff = startX - endX;

  if (diff > 50 && current < slides.length - 1) {
    current++;
  } else if (diff < -50 && current > 0) {
    current--;
  }

  updateSlides();
}

const music = document.getElementById('bgMusic');
const musicBtn = document.getElementById('musicBtn');

let musicStarted = false;

/* Start music after first user interaction */
function startMusic() {
  if (!musicStarted) {
    music.play();
    musicStarted = true;
  }
}

/* Toggle mute */
musicBtn.addEventListener('click', () => {
  if (music.paused) {
    music.play();
    musicBtn.textContent = '🔊';
  } else {
    music.pause();
    musicBtn.textContent = '🔇';
  }
});

/* Any interaction starts music */
['click', 'touchstart', 'mousedown'].forEach(event => {
  document.addEventListener(event, startMusic, { once: true });
});
