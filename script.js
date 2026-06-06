// ===== Configuración =====
const PHOTOS = [
  { src: 'photos/vannya-nina-rizos.png', caption: 'La niña con la sonrisa más dulce' },
  { src: 'photos/vannya-nina-tradicional.png', caption: 'Pequeña, con todo su color' },
  { src: 'photos/vannya-espejo-camara.png', caption: 'Tu lado más auténtico' },
  { src: 'photos/vannya-sonrisa-gorra.png', caption: 'Esa sonrisa que ilumina todo' },
  { src: 'photos/vannya-gafas-estilo.png', caption: 'Tu estilo, siempre único' },
  { src: 'photos/vannya-minecraft-rosa.png', caption: 'AhtziryOrt y su rosa 🌹' },
];

const BEAUTIFUL_WORDS = [
  'Vannya, eres increíble',
  'Brillas como el sol',
  '27 años de magia',
  'Mi persona favorita',
  'Hoy es TU día',
  'Te mereces lo mejor',
  'Eres pura luz ✨',
];

// Cuenta regresiva hasta medianoche del 6 de junio (hora de Ciudad de México)
const BIRTHDAY_TARGET = new Date('2026-06-06T00:00:00-06:00');

let screens;
let giftBox;
let giftBoxBody;
let giftHint;
let envelope;
let envelopeWrapper;
let envLetter;
let letterScrollHint;
let letterHint;
let canvas;
let ctx;

let birthdayCelebrated = false;
let giftOpened = false;
let letterOpened = false;
let confettiPieces = [];
let confettiAnimating = false;

function init() {
  screens = {
    countdown: document.getElementById('countdown-screen'),
    gift: document.getElementById('gift-screen'),
    words: document.getElementById('words-screen'),
    bouquet: document.getElementById('bouquet-screen'),
    photos: document.getElementById('photos-screen'),
    letter: document.getElementById('letter-screen'),
  };

  giftBox = document.getElementById('gift-box');
  giftBoxBody = document.getElementById('gift-box-body');
  giftHint = document.getElementById('gift-hint');
  envelope = document.getElementById('envelope');
  envelopeWrapper = document.getElementById('envelope-wrapper');
  envLetter = envelopeWrapper?.querySelector('.env-letter');
  letterScrollHint = document.getElementById('letter-scroll-hint');
  letterHint = document.getElementById('letter-hint');
  canvas = document.getElementById('confetti-canvas');
  ctx = canvas?.getContext('2d');

  if (!canvas || !ctx) {
    console.error('Confetti canvas not available');
  } else {
    canvas.style.pointerEvents = 'none';
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);
  }

  document.addEventListener('click', handleInteraction);

  setInterval(updateCountdown, 1000);
  updateCountdown();
}

// ===== Navegación entre pantallas =====
function showScreen(screenName) {
  Object.values(screens).forEach((s) => s?.classList.remove('active'));
  screens[screenName]?.classList.add('active');
}

function isActive(screenName) {
  return screens[screenName]?.classList.contains('active');
}

function handleInteraction(event) {
  const target = event.target instanceof Element ? event.target : null;
  if (!target) return;

  if (target.closest('#btn-open-early')) {
    goToGift();
    return;
  }

  if (isActive('gift') && target.closest('#gift-wrapper, #gift-box, #gift-box-body, .box-lid, .box-bowtie')) {
    openGift();
    return;
  }

  if (target.closest('#btn-words-continue')) {
    showScreen('bouquet');
    startBlossomingFlowers();
    return;
  }

  if (target.closest('#btn-bouquet-continue')) {
    showScreen('photos');
    loadPhotos();
    return;
  }

  if (target.closest('#btn-photos-continue')) {
    showScreen('letter');
    return;
  }

  if (isActive('letter') && target.closest('#envelope-wrapper') && !envelopeWrapper?.classList.contains('expanded')) {
    openEnvelope();
    return;
  }

  if (target.closest('#btn-replay')) {
    resetExperience();
  }
}

// ===== Cuenta regresiva =====
function onBirthdayArrived() {
  document.getElementById('hours').textContent = '00';
  document.getElementById('minutes').textContent = '00';
  document.getElementById('seconds').textContent = '00';

  if (birthdayCelebrated) return;
  birthdayCelebrated = true;

  document.querySelector('.pre-title').textContent = '¡Llegó el momento!';
  document.querySelector('.subtitle').textContent = '¡Feliz cumpleaños, Vannya!';
  document.getElementById('countdown-screen').classList.add('birthday-arrived');

  launchConfetti();
  setTimeout(() => launchConfetti(), 1500);
}

function updateCountdown() {
  const now = new Date();
  const diff = BIRTHDAY_TARGET - now;

  if (diff <= 0) {
    onBirthdayArrived();
    return;
  }

  const hours = Math.floor(diff / (1000 * 60 * 60));
  const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
  const seconds = Math.floor((diff % (1000 * 60)) / 1000);

  document.getElementById('hours').textContent = String(hours).padStart(2, '0');
  document.getElementById('minutes').textContent = String(minutes).padStart(2, '0');
  document.getElementById('seconds').textContent = String(seconds).padStart(2, '0');
}

function goToGift() {
  showScreen('gift');
  launchConfetti();
}

// ===== Abrir regalo =====
function openGift() {
  if (giftOpened) return;
  giftOpened = true;

  giftBoxBody.classList.add('open');
  giftBox.classList.add('opening');
  giftHint.style.opacity = '0';

  setTimeout(() => {
    showWordsScreen();
    launchConfetti();
  }, 1700);
}

// ===== Pantalla de palabras =====
function showWordsScreen() {
  showScreen('words');
  const container = document.getElementById('words-container');
  container.innerHTML = '';

  BEAUTIFUL_WORDS.forEach((word, i) => {
    setTimeout(() => {
      const el = document.createElement('p');
      el.className = 'floating-word' + (i === 3 || i === 6 ? ' highlight' : '');
      el.textContent = word;
      el.style.animationDelay = '0s';
      container.appendChild(el);

      if (i === BEAUTIFUL_WORDS.length - 1) {
        setTimeout(() => {
          document.getElementById('btn-words-continue').classList.remove('hidden');
        }, 1400);
      }
    }, i * 1100);
  });
}

// ===== Flores floreciendo (CSS Blossoming Flowers) =====
function startBlossomingFlowers() {
  clearConfetti();

  const bouquetScreen = document.getElementById('bouquet-screen');
  bouquetScreen.classList.add('not-loaded');
  void bouquetScreen.offsetWidth;

  setTimeout(() => {
    bouquetScreen.classList.remove('not-loaded');
  }, 1000);
}

// ===== Galería de fotos =====
function loadPhotos() {
  const gallery = document.getElementById('photo-gallery');
  gallery.innerHTML = '';

  PHOTOS.forEach((photo, i) => {
    const card = document.createElement('div');
    card.className = 'photo-card';
    card.style.animationDelay = (i * 0.35) + 's';
    card.style.setProperty('--rotation', (i % 2 === 0 ? -2 : 2) + 'deg');

    const img = document.createElement('img');
    img.src = photo.src;
    img.alt = photo.caption;
    img.onerror = () => {
      img.replaceWith(createPlaceholder(i + 1, photo.caption));
    };

    const caption = document.createElement('div');
    caption.className = 'photo-caption';
    caption.textContent = photo.caption;

    card.appendChild(img);
    card.appendChild(caption);
    gallery.appendChild(card);
  });
}

function createPlaceholder(num, caption) {
  const div = document.createElement('div');
  div.className = 'photo-placeholder';
  div.innerHTML = `<span>📷</span>Foto ${num}<br><small>${caption}</small>`;
  return div;
}

// ===== Carta =====
function updateLetterScrollHint() {
  if (!envLetter || !letterScrollHint) return;

  const canScroll = envLetter.scrollHeight > envLetter.clientHeight + 6;
  const atBottom = envLetter.scrollTop + envLetter.clientHeight >= envLetter.scrollHeight - 12;

  letterScrollHint.classList.toggle('is-visible', canScroll && !atBottom);
}

function setupLetterScroll() {
  if (!envLetter) return;

  envLetter.scrollTop = 0;
  updateLetterScrollHint();

  if (!envLetter.dataset.scrollReady) {
    envLetter.addEventListener('scroll', updateLetterScrollHint, { passive: true });
    envLetter.dataset.scrollReady = 'true';
  }

  requestAnimationFrame(() => {
    updateLetterScrollHint();
    if (envLetter.scrollHeight > envLetter.clientHeight + 6) {
      envLetter.scrollTo({ top: 36, behavior: 'smooth' });
      setTimeout(() => {
        envLetter.scrollTo({ top: 0, behavior: 'smooth' });
        updateLetterScrollHint();
      }, 650);
    }
  });
}

function openEnvelope() {
  if (letterOpened) return;
  letterOpened = true;

  envelope.classList.add('open');
  envelope.classList.remove('close');
  letterHint.style.opacity = '0';

  setTimeout(() => {
    envelopeWrapper.classList.add('expanded');
    document.getElementById('btn-replay').classList.remove('hidden');
    setupLetterScroll();
    launchConfetti();
  }, 1500);
}

function resetExperience() {
  giftOpened = false;
  letterOpened = false;
  giftBoxBody.classList.remove('open');
  giftBox.classList.remove('opening');
  giftHint.style.opacity = '1';
  envelope.classList.add('close');
  envelope.classList.remove('open');
  envelopeWrapper.classList.remove('expanded');
  if (envLetter) envLetter.scrollTop = 0;
  if (letterScrollHint) letterScrollHint.classList.remove('is-visible');
  letterHint.style.opacity = '1';
  document.getElementById('btn-words-continue').classList.add('hidden');
  document.getElementById('btn-replay').classList.add('hidden');
  document.getElementById('bouquet-screen').classList.add('not-loaded');
  document.querySelector('.pre-title').textContent = 'Algo especial está por llegar...';
  document.querySelector('.subtitle').textContent = 'Vannya, tu día está casi aquí';
  document.getElementById('countdown-screen').classList.remove('birthday-arrived');
  showScreen('countdown');
  updateCountdown();
}

// ===== Confeti =====
function resizeCanvas() {
  if (!canvas) return;
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}

function clearConfetti() {
  confettiPieces = [];
  confettiAnimating = false;
  if (canvas && ctx) {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
  }
}

function launchConfetti() {
  if (!canvas || !ctx) return;

  const colors = ['#F5A623', '#FFD166', '#FFB6C1', '#E74C3C', '#6B8E23', '#FFF8E7'];
  for (let i = 0; i < 80; i++) {
    confettiPieces.push({
      x: Math.random() * canvas.width,
      y: -20 - Math.random() * 100,
      w: 6 + Math.random() * 8,
      h: 4 + Math.random() * 6,
      color: colors[Math.floor(Math.random() * colors.length)],
      rotation: Math.random() * 360,
      rotationSpeed: (Math.random() - 0.5) * 10,
      speedY: 1.2 + Math.random() * 2.5,
      speedX: (Math.random() - 0.5) * 3,
      opacity: 1,
    });
  }
  if (!confettiAnimating) {
    confettiAnimating = true;
    animateConfetti();
  }
}

function animateConfetti() {
  if (!canvas || !ctx) return;

  ctx.clearRect(0, 0, canvas.width, canvas.height);

  confettiPieces = confettiPieces.filter((p) => {
    p.y += p.speedY;
    p.x += p.speedX;
    p.rotation += p.rotationSpeed;
    if (p.y > canvas.height + 20) {
      p.opacity -= 0.02;
    }
    return p.opacity > 0 && p.y < canvas.height + 50;
  });

  confettiPieces.forEach((p) => {
    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.rotate((p.rotation * Math.PI) / 180);
    ctx.globalAlpha = p.opacity;
    ctx.fillStyle = p.color;
    ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
    ctx.restore();
  });

  if (confettiPieces.length > 0) {
    requestAnimationFrame(animateConfetti);
  } else {
    confettiAnimating = false;
  }
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}
