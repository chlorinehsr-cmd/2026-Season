const gameImages = [
  ['img1.jpg','img2.jpg','img3.jpg'],
  ['img4.jpg','img5.jpg','img6.jpg'],
  ['img7.jpg','img8.jpg','img9.jpg']
];

const idleImages = [
  gameImages[0][0],
  gameImages[1][0],
  gameImages[2][0]
];

const gameData = [
  {
    title: 'Cadillac',
    desc: 'The Cadillac Formula 1 Team today announced the signing of two star drivers to lead the team into its debut season in 2026. "Our new drivers are a welcome addition to the Cadillac racing family—each brings a depth of experience, and an unwavering passion to win..'
  },
  {
    title: 'VCARB',
    desc: 'Racing Bulls S.p.A., competing as Visa Cash App Racing Bulls Formula One Team (shortened to Racing Bulls or VCARB), is an Italian Formula One racing team and constructor that has been competing since the 2024 season. It is one of two Formula One constructors owned by Austrian conglomerate Red Bull GmbH, the other being Red Bull Racing. The team is based in Faenza and has a base in Milton Keynes near its sister team.'
  },
  {
    title: 'Audi',
    desc: 'In August 2022, Audi announced that it would enter Formula One as a power unit manufacturer in 2026—the planned year for a regulation overhaul. That October, Audi confirmed its rumoured partnership with Sauber, acquiring a stake in the company for a full rebrand and power unit deal.   Sauber drivers Nico Hülkenberg and Gabriel Bortoleto will remain at Audi in 2026'
  }
];

const accents = ['#020092', '#f40000', '#ff8004'];

const slides = document.querySelectorAll('.slide');
const blurBg = document.querySelector('.blur-bg');
const mainBtn = document.querySelector('.main-btn');
const gameButtons = document.querySelector('.game-buttons');
const descTitle = document.querySelector('.desc-title');
const descText = document.querySelector('.desc-text');
const carousel = document.querySelector('.carousel');

let images = [...idleImages];
let current = 0;
let activeGame = null;
let autoTimer;

/* ===== UPDATE ===== */
function updateSlides() {
  slides.forEach((slide, i) => {
    slide.className = 'slide';

    const offset = (i - current + images.length) % images.length;
    slide.querySelector('.slide-inner')
         .style.backgroundImage = `url(${images[i]})`;

    if (offset === 0) slide.classList.add('center');
    else if (offset === 1) slide.classList.add('right');
    else if (offset === images.length - 1) slide.classList.add('left');
  });

  blurBg.style.backgroundImage = `url(${images[current]})`;
}

/* ===== AUTO ===== */
function startAuto() {
  stopAuto();
  autoTimer = setInterval(() => {
    current = (current + 1) % images.length;
    updateSlides();
  }, 3000);
}

function stopAuto() {
  clearInterval(autoTimer);
}

/* ===== INIT ===== */
updateSlides();
startAuto();

/* ===== TOP ===== */
mainBtn.addEventListener('click', () => {
  gameButtons.classList.toggle('active');
});

let typeTimer;

function typeWriter(text, element, speed = 28) {
  clearInterval(typeTimer);
  element.textContent = '';
  let i = 0;

  typeTimer = setInterval(() => {
    if (i >= text.length) {
      clearInterval(typeTimer);
      return;
    }
    element.textContent += text[i];
    i++;
  }, speed);
}

/* ===== GAME SELECT ===== */
document.querySelectorAll('.game-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    const index = Number(btn.dataset.index);

    if (activeGame === index) {
      activeGame = null;
      images = [...idleImages];
      descTitle.textContent = 'Be Curious';
      descText.textContent = '';
      descText.classList.remove('active');
      document.documentElement.style.setProperty('--accent', '#cfd3d8');
    } else {
      activeGame = index;
      images = [...gameImages[index]];
      descTitle.textContent = gameData[index].title;
      descText.classList.add('active');
      typeWriter(gameData[index].desc, descText);
      document.documentElement.style.setProperty('--accent', accents[index]);
    }

    current = 0;
    updateSlides();
    stopAuto();
    setTimeout(startAuto, 1200);
  });
});

/* ===== SWIPE (SNAP ONLY) ===== */
let startX = 0;

carousel.addEventListener('touchstart', e => {
  startX = e.touches[0].clientX;
  stopAuto();
}, { passive:true });

carousel.addEventListener('touchend', e => {
  const diff = startX - e.changedTouches[0].clientX;

  if (Math.abs(diff) > 80) {
    current = diff > 0
      ? (current + 1) % images.length
      : (current - 1 + images.length) % images.length;

    updateSlides();
  }

  startAuto();
}, { passive:true });