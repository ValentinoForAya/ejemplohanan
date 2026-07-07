/* ═══════════════════════════════════════════════════════════════
   BIRTHDAY  Hanan 🌸
═══════════════════════════════════════════════════════════════ */

'use strict';

/* ── CONSTANTS ──────────────────────────────────────────────── */
const PASSWORD = '0504';

const HEART_SYMBOLS = ['❤', '♡', '♥', '💖', '💗', '💕', '💞', '💓', '💘', '🌸'];
const TOUCH_HEARTS  = ['💖', '💗', '💕', '💞', '💓', '❤', '♥', '🌸', '✨', '💫'];

const SONG_TITLES = [
  'Canción 1', 'Canción 2', 'Canción 3', 'Canción 4', 'Canción 5'
];

const LETTER_SALUTATION = 'For Hanan...,';

const LETTER_PARAGRAPHS = [
  'Well Hanan, this is where your text that you want to say to your friend was supposed to go, but you didnt give it to me.',

  'Well, Im going to take this opportunity to say a few brief words to you.',

  'I sincerely hope you like this project. I made it with so much love because I know how important it is to you. I prepared every detail with the best intentions.',

  'I also hope that both you and your friend receive it with the same love with which it was made. I know we come from very different religions and cultures, but I want you to know that Ive never had any ill intentions toward you. On the contrary, I consider you like a sister, and I truly care for you deeply.',

  'I understand that you might not feel comfortable with me seeing your photos. As a Christian, there are aspects of your religion that I still dont fully understand, but that doesnt mean I dont respect them. I respect your beliefs, your decisions, and the way you choose to live your faith.',

  'I only ask that you dont take this project in a negative way. Lets both finish this project so you can give it to your friend, since this will be forever. This page is under my domain and as long as "GITHUB" exists, which is where I upload all my projects, the page will be visible forever. Even if 20 years pass, it will still be viewable; this will be a treasure over time.',

  
];

const LETTER_SIGNATURE_TEXT = 'With all my love, always,';
const LETTER_SIGNATURE_NAME = 'Hanan';

/* ── GLOBALS ────────────────────────────────────────────────── */
let lockInput        = '';
let lockLocked       = false;
let experienceStarted = false;
let musicPlaying     = false;
let currentTrack     = 0;
let audioElements    = [];
let animFrameId      = null;
let lockAnimId       = null;
let typewriterTimer  = null;
let touchStartY      = 0;
let lightboxOpen     = false;
let isScrubbing      = false;

/* ── DOM REFERENCES ─────────────────────────────────────────── */
const $ = id => document.getElementById(id);

/* ═══════════════════════════════════════════════════════════════
   LOCK SCREEN CANVAS
═══════════════════════════════════════════════════════════════ */
(function initLockCanvas() {
  const canvas = $('lockCanvas');
  const ctx    = canvas.getContext('2d');
  let W, H;
  let particles = [];
  let t = 0;

  function resize() {
    W = canvas.width  = window.innerWidth;
    H = canvas.height = window.innerHeight;
    buildParticles();
  }

  function buildParticles() {
    particles = [];
    const count = Math.min(60, Math.floor((W * H) / 14000));
    for (let i = 0; i < count; i++) {
      particles.push({
        x:    Math.random() * W,
        y:    Math.random() * H,
        r:    Math.random() * 1.8 + 0.3,
        dx:   (Math.random() - 0.5) * 0.15,
        dy:   (Math.random() - 0.5) * 0.12,
        a:    Math.random(),
        maxA: Math.random() * 0.5 + 0.1,
        phase: Math.random() * Math.PI * 2,
        speed: Math.random() * 0.008 + 0.003,
        hue:  Math.random() > 0.5 ? '340,60%,75%' : '280,40%,75%'
      });
    }
  }

  function drawLockBg() {
    ctx.clearRect(0, 0, W, H);

    // Deep background
    const grad = ctx.createLinearGradient(0, 0, W, H);
    grad.addColorStop(0, '#1a0e14');
    grad.addColorStop(0.5, '#160c18');
    grad.addColorStop(1, '#1c1020');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, W, H);

    // Ambient glow orbs
    const r1 = W * 0.55;
    const g1 = ctx.createRadialGradient(W * 0.2, H * 0.25, 0, W * 0.2, H * 0.25, r1);
    g1.addColorStop(0, 'rgba(180,100,120,0.10)');
    g1.addColorStop(1, 'transparent');
    ctx.fillStyle = g1;
    ctx.fillRect(0, 0, W, H);

    const r2 = W * 0.5;
    const g2 = ctx.createRadialGradient(W * 0.8, H * 0.75, 0, W * 0.8, H * 0.75, r2);
    g2.addColorStop(0, 'rgba(140,100,180,0.09)');
    g2.addColorStop(1, 'transparent');
    ctx.fillStyle = g2;
    ctx.fillRect(0, 0, W, H);

    // Breathing center glow
    const pulse = (Math.sin(t * 0.3) + 1) * 0.5;
    const r3 = W * (0.35 + pulse * 0.05);
    const g3 = ctx.createRadialGradient(W * 0.5, H * 0.5, 0, W * 0.5, H * 0.5, r3);
    g3.addColorStop(0, `rgba(200,140,160,${0.05 + pulse * 0.04})`);
    g3.addColorStop(1, 'transparent');
    ctx.fillStyle = g3;
    ctx.fillRect(0, 0, W, H);

    // Particles
    for (const p of particles) {
      p.x += p.dx;
      p.y += p.dy;
      if (p.x < -5) p.x = W + 5;
      if (p.x > W + 5) p.x = -5;
      if (p.y < -5) p.y = H + 5;
      if (p.y > H + 5) p.y = -5;
      const a = p.maxA * (0.5 + 0.5 * Math.sin(t * p.speed + p.phase));
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = `hsla(${p.hue},${a})`;
      ctx.fill();
    }

    t += 0.016;
  }

  function loop() {
    drawLockBg();
    lockAnimId = requestAnimationFrame(loop);
  }

  window.addEventListener('resize', resize);
  resize();
  loop();

  window._stopLockAnim = function() {
    if (lockAnimId) {
      cancelAnimationFrame(lockAnimId);
      lockAnimId = null;
    }
  };
})();

/* ═══════════════════════════════════════════════════════════════
   LOCK SCREEN LOGIC
═══════════════════════════════════════════════════════════════ */
function updateDots() {
  for (let i = 0; i < 4; i++) {
    const dot = $(`dot${i}`);
    if (i < lockInput.length) {
      dot.classList.add('filled');
    } else {
      dot.classList.remove('filled');
    }
  }
}

function showLockError(msg) {
  const el = $('lockError');
  el.textContent = msg;
  el.classList.add('visible');
  setTimeout(() => el.classList.remove('visible'), 2500);
}

function clearLockError() {
  const el = $('lockError');
  el.classList.remove('visible');
}

function vibrate(pattern) {
  if (navigator.vibrate) {
    navigator.vibrate(pattern);
  }
}

function shakeNumpad() {
  const numpad = $('numpad');
  numpad.classList.remove('shake');
  void numpad.offsetWidth;
  numpad.classList.add('shake');
  setTimeout(() => numpad.classList.remove('shake'), 600);
}

function clearDotsAnimated(callback) {
  const dots = document.querySelectorAll('.dot');
  dots.forEach((d, i) => {
    setTimeout(() => {
      d.classList.remove('filled');
      d.style.transform = 'scale(0.5)';
      d.style.opacity = '0.2';
      setTimeout(() => {
        d.style.transform = '';
        d.style.opacity = '';
      }, 300);
    }, i * 60);
  });
  setTimeout(callback || (() => {}), 500);
}

function handleNumInput(num) {
  if (lockLocked) return;
  if (lockInput.length >= 4) return;

  lockInput += num;
  updateDots();
  vibrate(10);

  if (lockInput.length === 4) {
    lockLocked = true;
    setTimeout(() => {
      if (lockInput === PASSWORD) {
        handleCorrectPassword();
      } else {
        handleWrongPassword();
      }
    }, 200);
  }
}

function handleDelete() {
  if (lockLocked) return;
  if (lockInput.length === 0) return;
  lockInput = lockInput.slice(0, -1);
  updateDots();
  vibrate(8);
  clearLockError();
}

function handleWrongPassword() {
  vibrate([40, 30, 40, 30, 40]);
  shakeNumpad();
  showLockError('Código incorrecto');
  clearDotsAnimated(() => {
    lockInput  = '';
    lockLocked = false;
  });
}

function handleCorrectPassword() {
  vibrate([20, 50, 20]);
  clearLockError();

  // Fade out dots smoothly
  const dots = document.querySelectorAll('.dot');
  dots.forEach((d, i) => {
    setTimeout(() => {
      d.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
      d.style.opacity    = '0';
      d.style.transform  = 'scale(0.3)';
    }, i * 80);
  });

  // Fade numpad
  setTimeout(() => {
    const numpad = $('numpad');
    numpad.style.transition = 'opacity 1s ease, transform 1s ease';
    numpad.style.opacity    = '0';
    numpad.style.transform  = 'scale(0.92) translateY(10px)';
  }, 400);

  // Start lock screen exit
  setTimeout(() => {
    const lockScreen = $('lockScreen');
    lockScreen.classList.add('unlocking');
    window._stopLockAnim();
  }, 600);

  // Begin main experience
  setTimeout(() => {
    const lockScreen = $('lockScreen');
    lockScreen.style.pointerEvents = 'none';
    startMainExperience();
  }, 900);

  setTimeout(() => {
    const lockScreen = $('lockScreen');
    lockScreen.style.display = 'none';
  }, 3200);
}

/* ── Numpad event binding ───────────────────────────────────── */
document.querySelectorAll('.num-btn[data-num]').forEach(btn => {
  btn.addEventListener('click', () => handleNumInput(btn.dataset.num));
  btn.addEventListener('touchstart', e => {
    e.preventDefault();
    handleNumInput(btn.dataset.num);
  }, { passive: false });
});

$('deleteBtn').addEventListener('click', handleDelete);
$('deleteBtn').addEventListener('touchstart', e => {
  e.preventDefault();
  handleDelete();
}, { passive: false });

// Physical keyboard support
document.addEventListener('keydown', e => {
  if (!$('lockScreen') || $('lockScreen').style.display === 'none') return;
  if (e.key >= '0' && e.key <= '9') handleNumInput(e.key);
  if (e.key === 'Backspace') handleDelete();
});

/* ═══════════════════════════════════════════════════════════════
   MAIN EXPERIENCE INITIALIZATION
═══════════════════════════════════════════════════════════════ */
function startMainExperience() {
  if (experienceStarted) return;
  experienceStarted = true;

  const main = $('mainExperience');
  main.classList.remove('hidden');
  main.style.opacity = '0';

  // Fade in main experience
  requestAnimationFrame(() => {
    main.style.transition = 'opacity 1.5s ease';
    main.style.opacity    = '1';
  });

  // Initialize all modules in sequence
  setTimeout(() => initMainCanvas(),       300);
  setTimeout(() => startAmbientHearts(),   800);
  setTimeout(() => startParticles(),      1000);
  setTimeout(() => initMusic(),           1200);
  setTimeout(() => showEnvelope(),        2000);
}

/* ═══════════════════════════════════════════════════════════════
   MAIN CANVAS — Background particles & bokeh
═══════════════════════════════════════════════════════════════ */
function initMainCanvas() {
  const canvas = $('mainCanvas');
  if (!canvas) return;
  const ctx    = canvas.getContext('2d');
  let W, H;
  let bokeh    = [];
  let t        = 0;

  function resize() {
    W = canvas.width  = window.innerWidth;
    H = canvas.height = window.innerHeight;
    buildBokeh();
  }

  function buildBokeh() {
    bokeh = [];
    const count = Math.min(30, Math.floor((W * H) / 22000));
    const colors = [
      '340,70%,85%', '320,60%,88%', '280,50%,88%',
      '20,70%,88%',  '350,65%,90%', '300,45%,87%'
    ];
    for (let i = 0; i < count; i++) {
      bokeh.push({
        x:     Math.random() * W,
        y:     Math.random() * H,
        r:     Math.random() * 60 + 20,
        a:     0,
        maxA:  Math.random() * 0.07 + 0.02,
        phase: Math.random() * Math.PI * 2,
        speed: Math.random() * 0.004 + 0.001,
        dx:    (Math.random() - 0.5) * 0.06,
        dy:    (Math.random() - 0.5) * 0.05,
        color: colors[Math.floor(Math.random() * colors.length)]
      });
    }
  }

  function draw() {
    ctx.clearRect(0, 0, W, H);

    for (const b of bokeh) {
      b.x += b.dx;
      b.y += b.dy;
      if (b.x < -b.r * 2) b.x = W + b.r;
      if (b.x > W + b.r * 2) b.x = -b.r;
      if (b.y < -b.r * 2) b.y = H + b.r;
      if (b.y > H + b.r * 2) b.y = -b.r;

      const alpha = b.maxA * (0.5 + 0.5 * Math.sin(t * b.speed + b.phase));
      const grad  = ctx.createRadialGradient(b.x, b.y, 0, b.x, b.y, b.r);
      grad.addColorStop(0, `hsla(${b.color},${alpha})`);
      grad.addColorStop(1, 'transparent');
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2);
      ctx.fill();
    }

    t += 0.016;
    animFrameId = requestAnimationFrame(draw);
  }

  window.addEventListener('resize', resize);
  resize();
  draw();
}

/* ═══════════════════════════════════════════════════════════════
   FLOATING HEARTS
═══════════════════════════════════════════════════════════════ */
function startAmbientHearts() {
  const container = $('heartsContainer');
  if (!container) return;

  function spawnHeart() {
    const el = document.createElement('div');
    el.className = 'floating-heart';
    el.textContent = HEART_SYMBOLS[Math.floor(Math.random() * HEART_SYMBOLS.length)];

    const size    = Math.random() * 18 + 10;
    const x       = Math.random() * 100;
    const dur     = Math.random() * 10 + 8;
    const delay   = Math.random() * 4;
    const rotS    = (Math.random() - 0.5) * 30;
    const rotE    = (Math.random() - 0.5) * 60;
    const travel  = -(Math.random() * 40 + 30);
    const maxOpac = Math.random() * 0.25 + 0.08;

    el.style.cssText = `
      left: ${x}%;
      bottom: -5%;
      font-size: ${size}px;
      --duration: ${dur}s;
      --delay: ${delay}s;
      --rot-start: ${rotS}deg;
      --rot-end: ${rotE}deg;
      --travel: ${travel}vh;
      --max-opacity: ${maxOpac};
    `;

    container.appendChild(el);
    const totalDur = (dur + delay) * 1000;
    setTimeout(() => {
      if (el.parentNode) el.parentNode.removeChild(el);
    }, totalDur + 500);
  }

  // Spawn hearts periodically
  for (let i = 0; i < 6; i++) {
    setTimeout(spawnHeart, i * 1200);
  }
  setInterval(spawnHeart, 2000);
}

/* ═══════════════════════════════════════════════════════════════
   PARTICLES
═══════════════════════════════════════════════════════════════ */
function startParticles() {
  const container = $('particlesContainer');
  if (!container) return;

  function spawnParticle() {
    const el   = document.createElement('div');
    el.className = 'particle';
    const size  = Math.random() * 5 + 2;
    const x     = Math.random() * 100;
    const y     = Math.random() * 100;
    const dur   = Math.random() * 8 + 6;
    const delay = Math.random() * 5;
    const hue   = Math.random() > 0.5 ? '340' : '290';
    const sat   = Math.random() * 20 + 60;
    const lig   = Math.random() * 15 + 75;

    el.style.cssText = `
      width: ${size}px;
      height: ${size}px;
      left: ${x}%;
      top: ${y}%;
      background: hsla(${hue},${sat}%,${lig}%,0);
      animation: particleAnim ${dur}s ${delay}s ease-in-out infinite;
    `;

    const style = document.createElement('style');
    const id    = 'pa' + Math.random().toString(36).substr(2, 8);
    el.id = id;
    const tx    = (Math.random() - 0.5) * 60;
    const ty    = (Math.random() - 0.5) * 60;
    const maxA  = Math.random() * 0.35 + 0.05;

    style.textContent = `
      @keyframes ${id}anim {
        0%,100% { transform: translate(0,0) scale(0.5); opacity: 0; }
        20%     { opacity: ${maxA}; }
        50%     { transform: translate(${tx}px,${ty}px) scale(1.2); opacity: ${maxA * 0.8}; }
        80%     { opacity: ${maxA * 0.3}; }
      }
    `;
    el.style.animationName = `${id}anim`;
    document.head.appendChild(style);
    container.appendChild(el);
  }

  const total = Math.min(25, Math.floor((window.innerWidth * window.innerHeight) / 18000));
  for (let i = 0; i < total; i++) {
    setTimeout(spawnParticle, i * 80);
  }
}

/* ═══════════════════════════════════════════════════════════════
   MUSIC
═══════════════════════════════════════════════════════════════ */
function initMusic() {
  audioElements = [
    $('audio1'), $('audio2'), $('audio3'),
    $('audio4'), $('audio5'), $('audio6'),
    $('audio7'), $('audio8'), $('audio9'), $('audio10')
  ].filter(Boolean);

  audioElements.forEach((audio, i) => {
    audio.volume = 0.6;
    audio.addEventListener('ended', () => playNext());
    audio.addEventListener('timeupdate', updateProgress);
    audio.addEventListener('loadedmetadata', updateProgress);
    audio.addEventListener('error', () => {
      // Silently skip tracks that can't load
      setTimeout(playNext, 500);
    });
  });

  // Show player
  const player = $('musicPlayer');
  if (player) {
    player.style.opacity = '0';
    player.style.transform = 'translateY(-16px)';
    player.classList.remove('hidden');
    setTimeout(() => {
      player.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
      player.style.opacity    = '1';
      player.style.transform  = 'translateY(0)';
    }, 200);
  }

  updateTrackInfo();
  attemptAutoplay();
  bindMusicControls();
}

function attemptAutoplay() {
  if (audioElements.length === 0) return;
  const audio = audioElements[currentTrack];
  if (!audio) return;
  audio.load();
  const promise = audio.play();
  if (promise !== undefined) {
    promise.then(() => {
      musicPlaying = true;
      updatePlayBtn();
    }).catch(() => {
      showAutoplayButton();
    });
  }
}

function showAutoplayButton() {
  const btn = $('autoplayBtn');
  if (btn) btn.classList.remove('hidden');
  const startBtn = $('startMusicBtn');
  if (startBtn) {
    startBtn.addEventListener('click', () => {
      const audio = audioElements[currentTrack];
      if (audio) {
        audio.play().then(() => {
          musicPlaying = true;
          updatePlayBtn();
          btn.style.opacity = '0';
          btn.style.transform = 'translateY(20px) translate(-50%, -50%)';
          setTimeout(() => btn.classList.add('hidden'), 600);
        }).catch(() => {});
      }
    });
  }
}

function playTrack(index) {
  audioElements.forEach(a => { a.pause(); a.currentTime = 0; });
  currentTrack = ((index % audioElements.length) + audioElements.length) % audioElements.length;
  const audio = audioElements[currentTrack];
  if (!audio) return;
  updateTrackInfo();
  audio.play().then(() => {
    musicPlaying = true;
    updatePlayBtn();
  }).catch(() => { musicPlaying = false; updatePlayBtn(); });
}

function playNext() {
  playTrack(currentTrack + 1);
}

function playPrev() {
  const audio = audioElements[currentTrack];
  if (audio && audio.currentTime > 3) {
    audio.currentTime = 0;
  } else {
    playTrack(currentTrack - 1);
  }
}

function togglePlay() {
  const audio = audioElements[currentTrack];
  if (!audio) return;
  if (musicPlaying) {
    audio.pause();
    musicPlaying = false;
  } else {
    audio.play().then(() => { musicPlaying = true; updatePlayBtn(); }).catch(() => {});
    return;
  }
  updatePlayBtn();
}

function updatePlayBtn() {
  const playBtn   = $('musicPlayBtn');
  if (!playBtn) return;
  const iconPlay  = playBtn.querySelector('.icon-play');
  const iconPause = playBtn.querySelector('.icon-pause');
  if (iconPlay && iconPause) {
    iconPlay.style.display  = musicPlaying ? 'none' : 'block';
    iconPause.style.display = musicPlaying ? 'block' : 'none';
  }
}

function updateTrackInfo() {
  const title      = SONG_TITLES[currentTrack] || `Canción ${currentTrack + 1}`;
  const titleEl    = $('musicTitle');
  const pillTitle  = $('musicPillTitle');
  if (titleEl)   titleEl.textContent   = title;
  if (pillTitle) pillTitle.textContent = `♪ ${title}`;
}

function updateProgress() {
  const audio = audioElements[currentTrack];
  if (!audio || isNaN(audio.duration)) return;

  const pct  = audio.currentTime / audio.duration * 100;
  const fill  = $('musicProgressFill');
  const thumb = $('musicProgressThumb');
  if (fill)  fill.style.width = `${pct}%`;
  if (thumb) thumb.style.left = `${pct}%`;

  const cur = $('musicCurrentTime');
  const dur = $('musicDuration');
  if (cur) cur.textContent = formatTime(audio.currentTime);
  if (dur) dur.textContent = formatTime(audio.duration);
}

function formatTime(sec) {
  if (isNaN(sec)) return '0:00';
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${m}:${s.toString().padStart(2, '0')}`;
}

function seekTo(e) {
  const bar   = $('musicProgressBar');
  const audio = audioElements[currentTrack];
  if (!bar || !audio || isNaN(audio.duration)) return;
  const rect  = bar.getBoundingClientRect();
  const x     = (e.touches ? e.touches[0].clientX : e.clientX) - rect.left;
  const pct   = Math.max(0, Math.min(1, x / rect.width));
  audio.currentTime = pct * audio.duration;
  updateProgress();
}

function bindMusicControls() {
  const playBtn   = $('musicPlayBtn');
  const prevBtn   = $('musicPrev');
  const nextBtn   = $('musicNext');
  const minBtn    = $('musicMinimizeBtn');
  const pillToggle= $('musicPillToggle');
  const volSlider = $('musicVolume');
  const progBar   = $('musicProgressBar');

  if (playBtn)  playBtn.addEventListener('click', togglePlay);
  if (prevBtn)  prevBtn.addEventListener('click', playPrev);
  if (nextBtn)  nextBtn.addEventListener('click', playNext);

  if (volSlider) {
    volSlider.addEventListener('input', () => {
      const vol = parseFloat(volSlider.value);
      audioElements.forEach(a => a.volume = vol);
    });
  }

  if (progBar) {
    progBar.addEventListener('click', seekTo);
    progBar.addEventListener('touchstart', e => { isScrubbing = true; seekTo(e); }, { passive: true });
    progBar.addEventListener('touchmove',  e => { if (isScrubbing) seekTo(e); }, { passive: true });
    progBar.addEventListener('touchend',   () => { isScrubbing = false; });
  }

  if (minBtn) {
    minBtn.addEventListener('click', () => {
      const player = $('musicPlayer');
      const pill   = $('musicPill');
      if (player && pill) {
        player.classList.add('hidden');
        pill.classList.remove('hidden');
      }
    });
  }

  if (pillToggle) {
    pillToggle.addEventListener('click', () => {
      const player = $('musicPlayer');
      const pill   = $('musicPill');
      if (player && pill) {
        pill.classList.add('hidden');
        player.classList.remove('hidden');
        player.style.opacity   = '0';
        player.style.transform = 'translateY(-12px)';
        setTimeout(() => {
          player.style.transition = 'opacity 0.4s ease, transform 0.4s ease';
          player.style.opacity    = '1';
          player.style.transform  = 'translateY(0)';
        }, 10);
      }
    });
  }
}

/* ═══════════════════════════════════════════════════════════════
   ENVELOPE
═══════════════════════════════════════════════════════════════ */
function showEnvelope() {
  const section = $('envelopeSection');
  if (!section) return;
  section.style.transition = 'opacity 1.2s ease';
  section.classList.remove('opacity-0');
  section.style.opacity = '1';

  const wrapper = $('envelopeWrapper');
  if (wrapper) {
    wrapper.addEventListener('click', openEnvelope);
    wrapper.addEventListener('touchstart', e => {
      touchStartY = e.touches[0].clientY;
    }, { passive: true });
    wrapper.addEventListener('touchend', e => {
      const dy = Math.abs(e.changedTouches[0].clientY - touchStartY);
      if (dy < 15) openEnvelope();
    }, { passive: true });
  }
}

let envelopeOpened = false;

function openEnvelope() {
  if (envelopeOpened) return;
  envelopeOpened = true;

  vibrate([15, 20, 10]);

  const wrapper = $('envelopeWrapper');
  const hint    = $('envelopeHint');
  const seal    = $('envelopeSeal');
  const flap    = $('envelopeFlap');
  const inside  = $('letterInside');

  // Hide hint
  if (hint) {
    hint.style.transition = 'opacity 0.4s ease';
    hint.style.opacity    = '0';
  }

  // Stop floating animation
  if (wrapper) {
    wrapper.style.animation = 'none';
    wrapper.style.transform = 'translateY(0)';
  }

  // Slight press
  if (wrapper) {
    wrapper.style.transition = 'transform 0.2s ease';
    wrapper.style.transform  = 'scale(0.97)';
    setTimeout(() => {
      wrapper.style.transform = 'scale(1)';
    }, 200);
  }

  // Seal fades
  setTimeout(() => {
    if (seal) seal.classList.add('hidden-seal');
  }, 300);

  // Flap opens
  setTimeout(() => {
    if (flap) flap.classList.add('open');
  }, 600);

  // Letter emerges
  setTimeout(() => {
    if (inside) inside.classList.add('emerging');
  }, 1400);

  // Transition to letter view
  setTimeout(() => {
    showLetter();
  }, 2800);
}

/* ═══════════════════════════════════════════════════════════════
   LETTER
═══════════════════════════════════════════════════════════════ */
function showLetter() {
  const envSection    = $('envelopeSection');
  const letterSection = $('letterSection');
  const paper         = $('letterPaper');

  // Fade out envelope
  if (envSection) {
    envSection.style.transition = 'opacity 0.8s ease';
    envSection.style.opacity    = '0';
    setTimeout(() => {
      envSection.style.display = 'none';
    }, 900);
  }

  // Show letter section
  if (letterSection) {
    letterSection.classList.remove('hidden');
    letterSection.style.opacity = '0';
    setTimeout(() => {
      letterSection.style.transition = 'opacity 0.8s ease';
      letterSection.style.opacity    = '1';
    }, 100);
  }

  // Animate paper in
  setTimeout(() => {
    if (paper) paper.classList.add('visible');
    startTypewriter();
  }, 500);

  // Setup touch interactions
  setupTouchHearts();
  setupGallery();
}

/* ═══════════════════════════════════════════════════════════════
   TYPEWRITER
═══════════════════════════════════════════════════════════════ */
function startTypewriter() {
  const salEl  = $('letterSalutation');
  const textEl = $('letterText');
  const sigEl  = $('letterSignature');

  if (!salEl || !textEl) return;

  // First write salutation
  typeText(salEl, LETTER_SALUTATION, 45, () => {
    setTimeout(() => {
      typeAllParagraphs(textEl, LETTER_PARAGRAPHS, 0, () => {
        // Show signature
        setTimeout(() => {
          if (sigEl) {
            sigEl.innerHTML = `
              <p class="letter-signature-text">${LETTER_SIGNATURE_TEXT}</p>
              <p class="letter-signature-name">${LETTER_SIGNATURE_NAME}</p>
              <span class="letter-signature-heart">💗</span>
            `;
            sigEl.classList.add('visible');
          }
          // Show gallery and footer after reading
          setTimeout(() => {
            revealGallery();
            revealFooter();
          }, 1200);
        }, 600);
      });
    }, 400);
  });
}

function typeText(element, text, speed, callback) {
  element.textContent = '';
  let i = 0;
  const cursor = document.createElement('span');
  cursor.className = 'letter-cursor';
  element.appendChild(cursor);

  function typeChar() {
    if (i < text.length) {
      element.insertBefore(document.createTextNode(text[i]), cursor);
      i++;
      typewriterTimer = setTimeout(typeChar, speed + (Math.random() * 20 - 10));
    } else {
      cursor.remove();
      if (callback) callback();
    }
  }
  typeChar();
}

function typeAllParagraphs(container, paragraphs, index, onComplete) {
  if (index >= paragraphs.length) {
    if (onComplete) onComplete();
    return;
  }

  const p = document.createElement('p');
  container.appendChild(p);

  // Cursor for this paragraph
  const cursor = document.createElement('span');
  cursor.className = 'letter-cursor';
  p.appendChild(cursor);

  const text  = paragraphs[index];
  let i       = 0;
  const speed = 22;

  function typeChar() {
    if (i < text.length) {
      p.insertBefore(document.createTextNode(text[i]), cursor);
      i++;
      // Scroll to keep cursor visible
      const container = $('letterScrollContainer');
      if (container) {
        container.scrollTop = container.scrollHeight;
      }
      typewriterTimer = setTimeout(typeChar, speed + (Math.random() * 14 - 7));
    } else {
      cursor.remove();
      // Pause between paragraphs
      const pause = index < paragraphs.length - 1 ? 700 : 400;
      setTimeout(() => {
        typeAllParagraphs(container, paragraphs, index + 1, onComplete);
      }, pause);
    }
  }
  typeChar();
}

/* ═══════════════════════════════════════════════════════════════
   GALLERY
═══════════════════════════════════════════════════════════════ */
function setupGallery() {
  const items = document.querySelectorAll('.gallery-item');
  const frames = document.querySelectorAll('.gallery-frame');

  // Intersection Observer for reveal
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        const item  = entry.target;
        const delay = parseInt(item.dataset.index || 0) * 150;
        setTimeout(() => item.classList.add('visible'), delay);
        observer.unobserve(item);
      }
    });
  }, { threshold: 0.15 });

  items.forEach(item => observer.observe(item));

  // Lightbox
  frames.forEach((frame, i) => {
    frame.addEventListener('click', () => openLightbox(i));
    frame.addEventListener('touchstart', e => {
      touchStartY = e.touches[0].clientY;
    }, { passive: true });
    frame.addEventListener('touchend', e => {
      const dy = Math.abs(e.changedTouches[0].clientY - touchStartY);
      if (dy < 12) openLightbox(i);
    }, { passive: true });
  });
}

function revealGallery() {
  const section = $('gallerySection');
  if (section) {
    setTimeout(() => section.classList.add('visible'), 200);
  }
}

function revealFooter() {
  const footer = document.querySelector('.experience-footer');
  if (footer) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.2 });
    observer.observe(footer);
  }
}

/* ═══════════════════════════════════════════════════════════════
   LIGHTBOX
═══════════════════════════════════════════════════════════════ */
function openLightbox(index) {
  if (lightboxOpen) return;
  lightboxOpen = true;

  vibrate(12);

  const lb  = $('lightbox');
  const img = $('lightboxImg');
  if (!lb || !img) return;

  const srcMap = { 0: '1.png', 1: '2.png', 2: '3.png', 3: '4.png' };
  img.src = srcMap[index] || `${index + 1}.png`;

  lb.classList.remove('hidden', 'closing');
  document.body.style.overflow = 'hidden';

  // Close methods
  const backdrop = $('lightboxBackdrop');
  if (backdrop) {
    backdrop.addEventListener('click', closeLightbox, { once: true });
  }
  $('lightboxClose').addEventListener('click', closeLightbox, { once: true });

  // Escape key
  document.addEventListener('keydown', handleLightboxKey);

  // Swipe to close
  let swipeStartY = 0;
  lb.addEventListener('touchstart', e => {
    swipeStartY = e.touches[0].clientY;
  }, { passive: true });
  lb.addEventListener('touchend', e => {
    const dy = e.changedTouches[0].clientY - swipeStartY;
    if (dy > 60) closeLightbox();
  }, { passive: true, once: true });
}

function closeLightbox() {
  if (!lightboxOpen) return;
  lightboxOpen = false;

  const lb = $('lightbox');
  if (!lb) return;

  lb.classList.add('closing');
  document.removeEventListener('keydown', handleLightboxKey);

  setTimeout(() => {
    lb.classList.add('hidden');
    lb.classList.remove('closing');
    document.body.style.overflow = '';
  }, 400);
}

function handleLightboxKey(e) {
  if (e.key === 'Escape') closeLightbox();
}

/* ═══════════════════════════════════════════════════════════════
   TOUCH HEARTS EFFECT
═══════════════════════════════════════════════════════════════ */
function setupTouchHearts() {
  const container = $('touchHeartsContainer');
  if (!container) return;

  function spawnTouchHearts(x, y) {
    const count = Math.floor(Math.random() * 4) + 4;
    for (let i = 0; i < count; i++) {
      setTimeout(() => {
        const el   = document.createElement('div');
        el.className = 'touch-heart';

        const symbol = TOUCH_HEARTS[Math.floor(Math.random() * TOUCH_HEARTS.length)];
        el.textContent = symbol;

        const size = Math.random() * 16 + 14;
        const tx   = (Math.random() - 0.5) * 80;
        const ty   = Math.random() * -60 - 20;
        const tx2  = tx + (Math.random() - 0.5) * 40;
        const ty2  = ty - (Math.random() * 40 + 30);
        const rot  = (Math.random() - 0.5) * 40;
        const rot2 = (Math.random() - 0.5) * 80;
        const dur  = Math.random() * 0.8 + 1.0;

        el.style.cssText = `
          left: ${x}px;
          top: ${y}px;
          font-size: ${size}px;
          --tx: ${tx}px;
          --ty: ${ty}px;
          --tx2: ${tx2}px;
          --ty2: ${ty2}px;
          --rot: ${rot}deg;
          --rot2: ${rot2}deg;
          --dur: ${dur}s;
        `;

        container.appendChild(el);
        setTimeout(() => {
          if (el.parentNode) el.parentNode.removeChild(el);
        }, dur * 1000 + 100);
      }, i * 60);
    }
  }

  // Main letter container
  const letterContainer = $('letterScrollContainer');
  if (letterContainer) {
    letterContainer.addEventListener('click', e => {
      // Don't trigger on interactive elements
      const tag = e.target.tagName.toLowerCase();
      if (['button', 'img', 'a', 'input'].includes(tag)) return;
      if (e.target.closest('.gallery-frame, .music-player, .music-pill, .lightbox')) return;
      spawnTouchHearts(e.clientX, e.clientY);
    });

    letterContainer.addEventListener('touchend', e => {
      const touch = e.changedTouches[0];
      const tag   = e.target.tagName.toLowerCase();
      if (['button', 'img', 'a', 'input'].includes(tag)) return;
      if (e.target.closest('.gallery-frame, .music-player, .music-pill, .lightbox')) return;
      spawnTouchHearts(touch.clientX, touch.clientY);
    }, { passive: true });
  }
}

/* ═══════════════════════════════════════════════════════════════
   DESKTOP CURSOR PARALLAX (subtle, desktop only)
═══════════════════════════════════════════════════════════════ */
(function initCursorParallax() {
  if ('ontouchstart' in window) return;

  let mx = 0, my = 0;
  let cx = 0, cy = 0;

  document.addEventListener('mousemove', e => {
    mx = e.clientX / window.innerWidth  - 0.5;
    my = e.clientY / window.innerHeight - 0.5;
  });

  function update() {
    cx += (mx - cx) * 0.04;
    cy += (my - cy) * 0.04;

    const orb1 = document.querySelector('.orb-1');
    const orb2 = document.querySelector('.orb-2');
    const orb3 = document.querySelector('.orb-3');

    if (orb1) orb1.style.transform = `translate(${cx * 18}px, ${cy * 12}px)`;
    if (orb2) orb2.style.transform = `translate(${cx * -14}px, ${cy * -10}px)`;
    if (orb3) orb3.style.transform = `translate(calc(-50% + ${cx * 10}px), calc(-50% + ${cy * 8}px))`;

    requestAnimationFrame(update);
  }
  update();
})();

/* ═══════════════════════════════════════════════════════════════
   PREVENT PULL-TO-REFRESH & OVERSCROLL
═══════════════════════════════════════════════════════════════ */
document.addEventListener('touchmove', (e) => {
  if (e.target.closest('.letter-scroll-container')) return;
  if (e.target.closest('.music-player-inner')) return;
  e.preventDefault();
}, { passive: false });

/* ═══════════════════════════════════════════════════════════════
   LETTER PAPER AMBIENT TILT (subtle, touch only)
═══════════════════════════════════════════════════════════════ */
(function initTilt() {
  if (!('ontouchstart' in window)) return;
  if (!window.DeviceOrientationEvent) return;

  window.addEventListener('deviceorientation', e => {
    const paper = $('letterPaper');
    if (!paper) return;
    const tiltX = Math.max(-3, Math.min(3, (e.gamma || 0) * 0.06));
    const tiltY = Math.max(-2, Math.min(2, (e.beta  || 0) * 0.03));
    paper.style.transition = 'transform 0.4s ease';
    paper.style.transform  = `perspective(1000px) rotateY(${tiltX}deg) rotateX(${-tiltY}deg)`;
  }, { passive: true });
})();

/* ═══════════════════════════════════════════════════════════════
   VISIBILITY API — Pause animations when hidden
═══════════════════════════════════════════════════════════════ */
document.addEventListener('visibilitychange', () => {
  if (document.hidden) {
    if (animFrameId) {
      cancelAnimationFrame(animFrameId);
      animFrameId = null;
    }
  }
});

/* ═══════════════════════════════════════════════════════════════
   PARCHE DE CORRECCIÓN (Añadir al final del archivo)
   Soluciona el salto del scroll ocultando elementos invisibles
═══════════════════════════════════════════════════════════════ */

// 1. Ocultamos la galería y el footer apenas carga el script.
// Así no generarán altura extra y el scroll seguirá a las letras.
(function fixScrollBug() {
  const gallery = document.getElementById('gallerySection');
  const footer = document.querySelector('.experience-footer');
  if (gallery) gallery.style.display = 'none';
  if (footer) footer.style.display = 'none';
})();

// 2. Sobrescribimos la función original (usando el hoisting de JS).
// Ahora primero devuelve el espacio a la galería y luego aplica tu animación.
function revealGallery() {
  const section = document.getElementById('gallerySection');
  if (section) {
    section.style.display = 'block';
    setTimeout(() => section.classList.add('visible'), 200);
  }
}

// 3. Sobrescribimos la función original del footer de la misma manera.
function revealFooter() {
  const footer = document.querySelector('.experience-footer');
  if (footer) {
    footer.style.display = 'block';
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.2 });
    observer.observe(footer);
  }
}

/* ═══════════════════════════════════════════════════════════════
   BLOQUEAR MENÚ CONTEXTUAL NATIVO EN MÓVILES
═══════════════════════════════════════════════════════════════ */
(function disableContextMenus() {
  document.addEventListener('contextmenu', function(e) {
    // Solo permitimos el clic derecho/long press si el usuario está interactuando con un input
    if (e.target.tagName !== 'INPUT' && e.target.tagName !== 'TEXTAREA') {
      e.preventDefault();
    }
  }, { passive: false });
})();

/* ═══════════════════════════════════════════════════════════════
   PARCHE: TRADUCCIÓN DE CANCIONES A INGLÉS
═══════════════════════════════════════════════════════════════ */
(function translateSongs() {
  // 1. Vaciamos el array original
  SONG_TITLES.length = 0;
  
  // 2. Llenamos el array con "Song 1" hasta "Song 10"
  for (let i = 1; i <= 10; i++) {
    SONG_TITLES.push(`Song ${i}`);
  }

  // 3. Forzamos la actualización de la interfaz gráfica
  if (typeof updateTrackInfo === 'function') {
    updateTrackInfo();
  }

  // 4. Parche por si el HTML inicial tiene "Canción 1" hardcodeado
  const pillTitle = document.getElementById('musicPillTitle');
  if (pillTitle && pillTitle.textContent.includes('Canción')) {
     pillTitle.textContent = '♪ Song 1';
  }
})();

/* ═══════════════════════════════════════════════════════════════
   EXTRAS: LÓGICA DE SELLO, POLVO Y MODO NOCHE
═══════════════════════════════════════════════════════════════ */

// 1. Inyectar Sello de Fecha Estática
(function initDateBadge() {
  // Esperamos un momento para asegurar que el DOM cargó
  setTimeout(() => {
    const footer = document.querySelector('.experience-footer');
    if (footer) {
      const badgeContainer = document.createElement('div');
      badgeContainer.style.textAlign = 'center';
      badgeContainer.style.width = '100%';
      
      const badge = document.createElement('div');
      badge.className = 'special-date-badge';
      badge.innerHTML = `
        <span class="badge-prefix">From the</span>
        <span class="badge-date">April 5th, 2026</span>
      `;
      
      badgeContainer.appendChild(badge);
      footer.insertBefore(badgeContainer, footer.firstChild);
    }
  }, 1000);
})();

