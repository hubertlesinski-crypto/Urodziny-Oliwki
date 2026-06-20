/**
 * ================================================
 * Interaktywna strona urodzinowa dla Oliwki 🎂
 * Autor: Twój Misio 🧸
 * ================================================
 */

(function () {
  'use strict';

  // ========================================
  // KONFIGURACJA
  // ========================================
  const CONFIG = {
    stars: {
      count: 220,          
      minSize: 0.5,
      maxSize: 2.8,
      twinkleSpeed: 0.008, 
      colors: ['#ffffff', '#ffe4c4', '#c4d4ff', '#ffd4e8'],
    },
    particles: {
      confettiCount: 200,
      flowerCount: 70,
      streamerCount: 40,
      heartCount: 30,
      gravity: 0.1,
      friction: 0.99,
      fadeSpeed: 0.003,
    },
    flowers: ['🌸', '🌺', '🌷', '🌹', '🌻', '💐', '🌼', '🏵️', '🪻', '🌿'],
    confettiColors: [
      '#ff6b9d', '#ff9a76', '#ffd93d', '#6bcb77',
      '#4d96ff', '#c084fc', '#f472b6', '#34d399',
      '#fbbf24', '#fb7185', '#a78bfa', '#22d3ee',
    ],
    streamerColors: [
      '#ff6b9d', '#ffd93d', '#6bcb77', '#4d96ff',
      '#c084fc', '#f472b6', '#fbbf24', '#22d3ee',
    ],
  };


  const canvas = document.getElementById('starsCanvas');
  const ctx = canvas.getContext('2d');
  const introEl = document.getElementById('intro');
  const giftContainer = document.getElementById('giftContainer');
  const particlesContainer = document.getElementById('particlesContainer');
  const wishesSection = document.getElementById('wishesSection');


  let state = {
    phase: 'intro',
    stars: [],
    animationFrameId: null,
    particleAnimFrameId: null,
    particles: [],
  };

  
  function initStars() {
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    
    state.stars = [];
    for (let i = 0; i < CONFIG.stars.count; i++) {
      state.stars.push(createStar());
    }

    animateStars();
  }


  function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }

  
  function createStar() {
    return {
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      size: CONFIG.stars.minSize + Math.random() * (CONFIG.stars.maxSize - CONFIG.stars.minSize),
      color: CONFIG.stars.colors[Math.floor(Math.random() * CONFIG.stars.colors.length)],
      alpha: Math.random(),
      alphaDir: Math.random() > 0.5 ? 1 : -1,
      speed: CONFIG.stars.twinkleSpeed + Math.random() * 0.006,
    };
  }

  
  function animateStars() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    state.stars.forEach((star) => {
      
      star.alpha += star.speed * star.alphaDir;
      if (star.alpha >= 1) {
        star.alpha = 1;
        star.alphaDir = -1;
      } else if (star.alpha <= 0.1) {
        star.alpha = 0.1;
        star.alphaDir = 1;
      }

      ctx.save();
      ctx.globalAlpha = star.alpha;
      ctx.fillStyle = star.color;
      ctx.beginPath();

      if (star.size > 1.8) {
        drawStarShape(ctx, star.x, star.y, star.size);
      } else {
        ctx.arc(star.x, star.y, star.size, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.restore();
    });

    state.animationFrameId = requestAnimationFrame(animateStars);
  }

  function drawStarShape(ctx, x, y, size) {
    const spikes = 4;
    const outerRadius = size * 1.5;
    const innerRadius = size * 0.5;

    ctx.beginPath();
    for (let i = 0; i < spikes * 2; i++) {
      const radius = i % 2 === 0 ? outerRadius : innerRadius;
      const angle = (Math.PI / spikes) * i - Math.PI / 2;
      const px = x + Math.cos(angle) * radius;
      const py = y + Math.sin(angle) * radius;
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.closePath();
    ctx.fill();

    ctx.shadowColor = ctx.fillStyle;
    ctx.shadowBlur = size * 4;
    ctx.fill();
    ctx.shadowBlur = 0;
  }

  // ========================================
  // PREZENT — TWORZENIE I INTERAKCJA
  // ========================================

  //  JAK TO NIE DZIAŁA JAK MA, TO NIECH MI KTOŚ POWIE, BO JUŻ NIE WIEM CO ROBIĘ ŹLE :D
  function createGiftDOM() {
    giftContainer.innerHTML = `
      <div class="gift" id="giftBox" role="button" tabindex="0" aria-label="Kliknij aby otworzyć prezent urodzinowy">
        <div class="gift__bow">
          <div class="gift__bow-center"></div>
        </div>
        <div class="gift__lid"></div>
        <div class="gift__box">
          <div class="gift__ribbon-v"></div>
          <div class="gift__ribbon-h"></div>
        </div>
        <div class="gift__glow"></div>
        <span class="gift__label">Otwórz mnie!</span>
      </div>
    `;
  }

  
  function showGift(clickX, clickY) {
    if (state.phase !== 'intro') return;
    state.phase = 'gift';

    
    introEl.classList.add('hidden');

    createGiftDOM();

    const giftWidth = window.innerWidth <= 380 ? 130 : window.innerWidth <= 576 ? 150 : window.innerWidth <= 1024 ? 200 : 220;
    const giftHeight = giftWidth;

    const x = (window.innerWidth - giftWidth) / 2;
    const y = (window.innerHeight - giftHeight) / 2 + 30;
    giftContainer.style.left = x + 'px';
    giftContainer.style.top = y + 'px';
    giftContainer.classList.add('visible');

    document.body.style.cursor = 'default';

    const giftBox = document.getElementById('giftBox');
    giftBox.addEventListener('click', openGift);
    giftBox.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openGift();
      }
    });
  }

  function openGift() {
    if (state.phase !== 'gift') return;
    state.phase = 'opening';

    const giftBox = document.getElementById('giftBox');
    giftBox.classList.add('opened');

    const flash = document.getElementById('flashOverlay');
    if (flash) flash.classList.add('active');

    setTimeout(() => {
      state.phase = 'particles';
      launchParticles();
    }, 400);
  }

  // ========================================
  // CZĄSTECZKI — KONFETTI, KWIATY, SERPENTYNY
  // ========================================

  function getGiftCenter() {
    const rect = giftContainer.getBoundingClientRect();
    return {
      x: rect.left + rect.width / 2,
      y: rect.top + rect.height * 0.3,
    };
  }

  function createConfetti(origin) {
    const el = document.createElement('div');
    el.classList.add('particle', 'particle--confetti');
    const color = CONFIG.confettiColors[Math.floor(Math.random() * CONFIG.confettiColors.length)];
    el.style.backgroundColor = color;
    el.style.width = (6 + Math.random() * 8) + 'px';
    el.style.height = (6 + Math.random() * 8) + 'px';
    if (Math.random() > 0.5) el.style.borderRadius = '50%';

    particlesContainer.appendChild(el);

    return {
      el,
      x: origin.x,
      y: origin.y,
      vx: (Math.random() - 0.5) * 16,
      vy: -(6 + Math.random() * 12),
      rotation: Math.random() * 360,
      rotationSpeed: (Math.random() - 0.5) * 15,
      alpha: 1,
      scale: 0.5 + Math.random() * 0.8,
    };
  }

  function createFlower(origin) {
    const el = document.createElement('div');
    el.classList.add('particle', 'particle--flower');
    const emoji = CONFIG.flowers[Math.floor(Math.random() * CONFIG.flowers.length)];
    el.textContent = emoji;
    el.style.fontSize = (1.4 + Math.random() * 1.2) + 'rem';

    particlesContainer.appendChild(el);

    return {
      el,
      x: origin.x,
      y: origin.y,
      vx: (Math.random() - 0.5) * 10,
      vy: -(8 + Math.random() * 10),
      rotation: Math.random() * 360,
      rotationSpeed: (Math.random() - 0.5) * 6,
      alpha: 1,
      scale: 0.3 + Math.random() * 0.7,
      wobblePhase: Math.random() * Math.PI * 2,
      wobbleSpeed: 0.03 + Math.random() * 0.04,
      wobbleAmount: 0.5 + Math.random() * 1.5,
    };
  }

  function createStreamer(origin) {
    const el = document.createElement('div');
    el.classList.add('particle', 'particle--streamer');
    const color = CONFIG.streamerColors[Math.floor(Math.random() * CONFIG.streamerColors.length)];
    el.style.backgroundColor = color;
    el.style.height = (25 + Math.random() * 30) + 'px';
    el.style.width = (5 + Math.random() * 5) + 'px';
    el.style.borderRadius = '3px';

    particlesContainer.appendChild(el);

    return {
      el,
      x: origin.x,
      y: origin.y,
      vx: (Math.random() - 0.5) * 14,
      vy: -(5 + Math.random() * 10),
      rotation: Math.random() * 360,
      rotationSpeed: (Math.random() - 0.5) * 20,
      alpha: 1,
      scale: 0.6 + Math.random() * 0.5,
      wobblePhase: Math.random() * Math.PI * 2,
      wobbleSpeed: 0.05 + Math.random() * 0.05,
      wobbleAmount: 1 + Math.random() * 2,
    };
  }

  
  function createHeart(origin) {
    const el = document.createElement('div');
    el.classList.add('particle', 'particle--heart');
    const hearts = ['💖', '💗', '💕', '❤️', '💘', '💝'];
    el.textContent = hearts[Math.floor(Math.random() * hearts.length)];

    particlesContainer.appendChild(el);

    return {
      el,
      x: origin.x,
      y: origin.y,
      vx: (Math.random() - 0.5) * 8,
      vy: -(7 + Math.random() * 9),
      rotation: (Math.random() - 0.5) * 30,
      rotationSpeed: (Math.random() - 0.5) * 4,
      alpha: 1,
      scale: 0.4 + Math.random() * 0.6,
    };
  }

  /** Uruchomienie BUMBUM */
  function launchParticles() {
    const origin = getGiftCenter();
    state.particles = [];

    for (let i = 0; i < CONFIG.particles.confettiCount; i++) {
      state.particles.push(createConfetti(origin));
    }
    for (let i = 0; i < CONFIG.particles.flowerCount; i++) {
      state.particles.push(createFlower(origin));
    }
    for (let i = 0; i < CONFIG.particles.streamerCount; i++) {
      state.particles.push(createStreamer(origin));
    }
    for (let i = 0; i < CONFIG.particles.heartCount; i++) {
      state.particles.push(createHeart(origin));
    }

    animateParticles();

    setTimeout(() => {
      showWishes();
    }, 3500);
  }

  function animateParticles() {
    let aliveCount = 0;

    state.particles.forEach((p) => {
      if (p.alpha <= 0) return;
      aliveCount++;

      p.vy += CONFIG.particles.gravity;
      p.vx *= CONFIG.particles.friction;
      p.x += p.vx;
      p.y += p.vy;
      p.rotation += p.rotationSpeed;
      p.alpha -= CONFIG.particles.fadeSpeed;

      let wobbleX = 0;
      if (p.wobblePhase !== undefined) {
        p.wobblePhase += p.wobbleSpeed;
        wobbleX = Math.sin(p.wobblePhase) * p.wobbleAmount;
        p.x += wobbleX;
      }

      if (p.alpha > 0) {
        p.el.style.transform = `translate(${p.x}px, ${p.y}px) rotate(${p.rotation}deg) scale(${p.scale})`;
        p.el.style.opacity = Math.max(0, p.alpha);
      } else {
        p.el.style.display = 'none';
      }
    });

    if (aliveCount > 0) {
      state.particleAnimFrameId = requestAnimationFrame(animateParticles);
    } else {
      setTimeout(() => {
        particlesContainer.innerHTML = '';
      }, 500);
    }
  }

  // ========================================
  // ŻYCZENIA
  // ========================================

  function showWishes() {
    if (state.phase === 'wishes') return;
    state.phase = 'wishes';

    giftContainer.style.transition = 'opacity 0.8s ease';
    giftContainer.style.opacity = '0';

    setTimeout(() => {
      giftContainer.classList.remove('visible');
      wishesSection.classList.add('visible');

      const texts = document.querySelectorAll('.wishes-card__text');
      texts.forEach((txt, idx) => {
        setTimeout(() => {
          txt.classList.add('visible');
        }, 1000 + (idx * 1500));
      });

      setTimeout(() => {
        const sig = document.getElementById('wishesSignature');
        if (sig) sig.classList.add('visible');
      }, 1000 + (texts.length * 1500));

      setTimeout(() => {
        const hearts = document.getElementById('wishesHearts');
        if (hearts) hearts.classList.add('visible');
      }, 1500 + (texts.length * 1500));

      setTimeout(() => {
        const btn = document.getElementById('nextActionBtn');
        if (btn) btn.classList.add('visible');
      }, 2500 + (texts.length * 1500));

    }, 800);
  }

  // ========================================
  // OBSŁUGA ZDARZEŃ
  // ========================================

  document.addEventListener('click', (e) => {
    if (state.phase === 'intro') {
      showGift(e.clientX, e.clientY);
    }
  });

  document.addEventListener('touchstart', (e) => {
    if (state.phase === 'intro' && e.touches.length > 0) {
      const touch = e.touches[0];
      showGift(touch.clientX, touch.clientY);
    }
  }, { passive: true });

  // ========================================
  // INICJALIZACJA
  // ========================================
  function init() {
    initStars();
  }

  // Start po załadowaniu DOM
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

})();
