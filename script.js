/* =====================================
   FOR GOOD — OUR STORY
   VERSÃO COM EFEITOS MÁGICOS
===================================== */

/* MENU E NAVEGAÇÃO */

const nav = document.getElementById('chapterNav');
const menuToggle = document.getElementById('menuToggle');
const progressBar = document.getElementById('progressBar');

const navLinks = [
  ...document.querySelectorAll('.nav-link')
];

const sections = [
  ...document.querySelectorAll('main > section[data-chapter]')
];

menuToggle.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(open));
});

navLinks.forEach(link => {
  link.addEventListener('click', () => {
    nav.classList.remove('open');
    menuToggle.setAttribute('aria-expanded', 'false');
  });
});

/* BARRA DE PROGRESSO */

function updateProgress() {
  const max =
    document.documentElement.scrollHeight -
    window.innerHeight;

  progressBar.style.width =
    `${max > 0 ? window.scrollY / max * 100 : 0}%`;
}

window.addEventListener('scroll', updateProgress, {
  passive: true
});

window.addEventListener('resize', updateProgress);

updateProgress();

/* CAPÍTULO ATIVO */

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navLinks.forEach(link => {
        link.classList.toggle(
          'active',
          link.getAttribute('href') === `#${entry.target.id}`
        );
      });
    }
  });
}, {
  rootMargin: '-30% 0px -30% 0px',
  threshold: 0
});

sections.forEach(section => observer.observe(section));

/* =====================================
   ESTILIZAÇÃO DOS EFEITOS MÁGICOS
===================================== */

const magicStyle = document.createElement('style');

magicStyle.textContent = `

  #magicLayer {
    position: fixed;
    inset: 0;
    overflow: hidden;
    pointer-events: none;
    z-index: 60;
  }

  .magic-particle {
    position: absolute;
    pointer-events: none;
    user-select: none;
    line-height: 1;
    text-shadow: 0 0 12px currentColor;
  }

  .magic-heart {
    bottom: -40px;
    animation: magicRise 8s linear forwards;
  }

  @keyframes magicRise {
    0% {
      opacity: 0;
      transform: translateY(0) rotate(-15deg);
    }

    20% {
      opacity: .85;
    }

    80% {
      opacity: .6;
    }

    100% {
      opacity: 0;
      transform: translateY(-115vh) rotate(25deg);
    }
  }

  .magic-star {
    animation: magicShine 3s ease-in-out infinite;
  }

  @keyframes magicShine {
    0%, 100% {
      opacity: .1;
      transform: scale(.5);
    }

    50% {
      opacity: .9;
      transform: scale(1.2);
    }
  }

  .magic-trail {
    animation: trailFade .9s ease-out forwards;
  }

  @keyframes trailFade {
    from {
      opacity: .9;
      transform: scale(1);
    }

    to {
      opacity: 0;
      transform: translateY(-25px) scale(.2);
    }
  }

  .magic-burst {
    animation: magicBurst 1.5s ease-out forwards;
  }

  @keyframes magicBurst {
    from {
      opacity: 1;
      transform: translate(0, 0) scale(.5);
    }

    to {
      opacity: 0;
      transform:
        translate(var(--dx), var(--dy))
        rotate(90deg)
        scale(1.3);
    }
  }

  /* LUA BRILHANTE */

  .gravity-art .moon {
    animation: moonGlow 4s ease-in-out infinite;
  }

  @keyframes moonGlow {
    0%, 100% {
      box-shadow:
        0 0 30px #e9a9c455,
        0 0 60px #e9a9c422;
    }

    50% {
      box-shadow:
        0 0 55px #e9a9c4aa,
        0 0 100px #e9a9c444;
    }
  }

  /* ESTRELAS NO QUADRO */

  .gravity-sparkle {
    position: absolute;
    pointer-events: none;
    z-index: 3;
    animation: magicShine 3s ease-in-out infinite;
  }

  .gravity-art .art-quote {
    z-index: 4;
    transition: text-shadow .5s ease;
  }

  .gravity-art:hover .art-quote {
    text-shadow:
      0 0 15px #e9a9c477,
      0 0 35px #e9a9c444;
  }

  @media (prefers-reduced-motion: reduce) {
    #magicLayer {
      display: none;
    }

    .gravity-art .moon,
    .gravity-sparkle {
      animation: none;
    }
  }

`;

document.head.appendChild(magicStyle);

/* =====================================
   CAMADA MÁGICA
===================================== */

const magicLayer = document.createElement('div');

magicLayer.id = 'magicLayer';
magicLayer.setAttribute('aria-hidden', 'true');

document.body.appendChild(magicLayer);

const colors = [
  '#e9a9c4',
  '#f5dce7',
  '#a5d6af',
  '#75b394',
  '#d8bd83'
];

const reducedMotion = window.matchMedia(
  '(prefers-reduced-motion: reduce)'
).matches;

function randomColor() {
  return colors[
    Math.floor(Math.random() * colors.length)
  ];
}

function createParticle(symbol, className) {
  const particle = document.createElement('span');

  particle.className =
    `magic-particle ${className}`;

  particle.textContent = symbol;
  particle.style.color = randomColor();

  magicLayer.appendChild(particle);

  return particle;
}

/* =====================================
   ESTRELAS NA ABERTURA
===================================== */

function createStars() {
  if (reducedMotion) return;

  for (let i = 0; i < 35; i++) {

    const star = createParticle(
      i % 2 === 0 ? '✦' : '✧',
      'magic-star'
    );

    star.style.left = Math.random() * 100 + '%';
    star.style.top = Math.random() * 100 + '%';

    star.style.fontSize =
      5 + Math.random() * 14 + 'px';

    star.style.animationDelay =
      Math.random() * -4 + 's';
  }
}

createStars();

/* =====================================
   CORAÇÕES FLUTUANTES
===================================== */

function createHeart() {
  if (reducedMotion) return;

  if (window.scrollY > window.innerHeight * .8) return;

  const heart = createParticle(
    Math.random() > .3 ? '♥' : '♡',
    'magic-heart'
  );

  heart.style.left = Math.random() * 100 + '%';

  heart.style.fontSize =
    10 + Math.random() * 17 + 'px';

  heart.style.color =
    Math.random() > .5 ? '#e9a9c4' : '#a5d6af';

  heart.style.animationDuration =
    6 + Math.random() * 4 + 's';

  setTimeout(() => heart.remove(), 10500);
}

if (!reducedMotion) {

  for (let i = 0; i < 15; i++) {
    setTimeout(createHeart, i * 180);
  }

  setInterval(() => {
    if (!document.hidden) {
      createHeart();
    }
  }, 650);
}

/* PARTÍCULAS APENAS NA CAPA */

function updateStars() {
  const visible =
    window.scrollY < window.innerHeight * .85;

  document.querySelectorAll(
    '.magic-star, .magic-heart'
  ).forEach(particle => {
    particle.style.visibility =
      visible ? 'visible' : 'hidden';
  });
}

window.addEventListener('scroll', updateStars, {
  passive: true
});

updateStars();

/* =====================================
   RASTRO MÁGICO DO MOUSE
===================================== */

let lastTrail = 0;

document.addEventListener('pointermove', event => {

  if (reducedMotion) return;
  if (event.pointerType !== 'mouse') return;

  const now = Date.now();

  if (now - lastTrail < 65) return;

  lastTrail = now;

  const sparkle = createParticle(
    Math.random() > .7 ? '♡' : '✦',
    'magic-trail'
  );

  sparkle.style.left = event.clientX + 'px';
  sparkle.style.top = event.clientY + 'px';

  sparkle.style.fontSize =
    7 + Math.random() * 9 + 'px';

  setTimeout(() => sparkle.remove(), 950);
});

/* =====================================
   EXPLOSÃO DE CORAÇÕES E ESTRELAS
===================================== */

function burst(x, y, amount = 35) {

  if (reducedMotion) return;

  for (let i = 0; i < amount; i++) {

    const particle = createParticle(
      Math.random() > .5 ? '♥' : '✦',
      'magic-burst'
    );

    particle.style.left = x + 'px';
    particle.style.top = y + 'px';

    particle.style.fontSize =
      8 + Math.random() * 18 + 'px';

    const angle = Math.random() * Math.PI * 2;
    const distance = 50 + Math.random() * 200;

    particle.style.setProperty(
      '--dx',
      Math.cos(angle) * distance + 'px'
    );

    particle.style.setProperty(
      '--dy',
      Math.sin(angle) * distance + 'px'
    );

    setTimeout(() => particle.remove(), 1600);
  }
}

function burstFromElement(element) {

  const rect = element.getBoundingClientRect();

  burst(
    rect.left + rect.width / 2,
    rect.top + rect.height / 2
  );
}

/* =====================================
   BOTÃO COMEÇAR NOSSA HISTÓRIA
===================================== */

const startButton =
  document.querySelector('.primary-button');

startButton.addEventListener('click', event => {

  if (reducedMotion) return;

  event.preventDefault();

  burstFromElement(startButton);

  setTimeout(() => {

    document.getElementById('capitulo-1')
      .scrollIntoView({
        behavior: 'smooth'
      });

  }, 450);
});

/* =====================================
   QUADRO DEFY GRAVITY
===================================== */

const gravityArt =
  document.querySelector('.gravity-art');

if (gravityArt && !reducedMotion) {

  for (let i = 0; i < 18; i++) {

    const star = document.createElement('span');

    star.className = 'gravity-sparkle';
    star.textContent = i % 2 === 0 ? '✦' : '✧';

    star.style.left =
      5 + Math.random() * 90 + '%';

    star.style.top =
      5 + Math.random() * 90 + '%';

    star.style.fontSize =
      7 + Math.random() * 13 + 'px';

    star.style.color = randomColor();

    star.style.animationDelay =
      Math.random() * -4 + 's';

    star.setAttribute('aria-hidden', 'true');

    gravityArt.appendChild(star);
  }

  gravityArt.addEventListener('pointerenter', () => {

    const rect = gravityArt.getBoundingClientRect();

    burst(
      rect.left + rect.width / 2,
      rect.top + rect.height / 2,
      15
    );
  });
}

/* =====================================
   CARTA SECRETA
===================================== */

const envelope =
  document.getElementById('envelope');

const letter =
  document.getElementById('carta');

const closeLetter =
  document.getElementById('closeLetter');

let letterTimer;

function openLetter() {

  if (envelope.classList.contains('open')) return;

  envelope.classList.add('open');

  burstFromElement(envelope);

  letterTimer = setTimeout(() => {
    letter.classList.add('show');
  }, 450);
}

function hideLetter() {

  clearTimeout(letterTimer);

  letter.classList.remove('show');
  envelope.classList.remove('open');
}

envelope.addEventListener('click', openLetter);

envelope.addEventListener('keydown', event => {

  if (event.key === 'Enter' || event.key === ' ') {
    event.preventDefault();
    openLetter();
  }
});

closeLetter.addEventListener('click', hideLetter);

letter.addEventListener('click', event => {
  if (event.target === letter) hideLetter();
});

document.addEventListener('keydown', event => {
  if (event.key === 'Escape') hideLetter();
});

/* =====================================
   VOLTAR AO INÍCIO
===================================== */

document.getElementById('replayButton')
  .addEventListener('click', () => {

    window.scrollTo({
      top: 0,
      behavior: reducedMotion ? 'instant' : 'smooth'
    });

    if (!reducedMotion) {

      for (let i = 0; i < 15; i++) {
        setTimeout(createHeart, 1200 + i * 180);
      }
    }
  });