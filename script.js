/* ═══════════════════════════════════════
   OUR INFINITY STORY — script.js
═══════════════════════════════════════ */

'use strict';

// ─── Particle Canvas ───────────────────────────────────────────
const canvas = document.getElementById('particleCanvas');
const ctx    = canvas.getContext('2d');
let   particles = [];

function resizeCanvas() {
  canvas.width  = window.innerWidth;
  canvas.height = window.innerHeight;
}
resizeCanvas();
window.addEventListener('resize', resizeCanvas);

const COLORS = [
  'rgba(249,168,212,VAL)',
  'rgba(192,132,252,VAL)',
  'rgba(147,197,253,VAL)',
  'rgba(253,186,116,VAL)',
  'rgba(255,255,255,VAL)'
];

function createParticle() {
  return {
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    r: Math.random() * 2.5 + 0.5,
    dx: (Math.random() - 0.5) * 0.4,
    dy: (Math.random() - 0.5) * 0.4,
    alpha: Math.random() * 0.6 + 0.1,
    dAlpha: (Math.random() - 0.5) * 0.008,
    color: COLORS[Math.floor(Math.random() * COLORS.length)]
  };
}

for (let i = 0; i < 160; i++) particles.push(createParticle());

function animateParticles() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  particles.forEach(p => {
    p.x += p.dx; p.y += p.dy; p.alpha += p.dAlpha;
    if (p.alpha <= 0.05 || p.alpha >= 0.75) p.dAlpha *= -1;
    if (p.x < 0) p.x = canvas.width;
    if (p.x > canvas.width) p.x = 0;
    if (p.y < 0) p.y = canvas.height;
    if (p.y > canvas.height) p.y = 0;
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
    ctx.fillStyle = p.color.replace('VAL', p.alpha.toFixed(2));
    ctx.fill();
  });
  requestAnimationFrame(animateParticles);
}
animateParticles();

// ─── Mouse Light Trail ───────────────────────────────────────────
let mouseX = -200, mouseY = -200;
let trails = [];

document.addEventListener('mousemove', e => {
  mouseX = e.clientX; mouseY = e.clientY;
  for (let i = 0; i < 3; i++) {
    trails.push({
      x: mouseX + (Math.random()-0.5)*6,
      y: mouseY + (Math.random()-0.5)*6,
      r: Math.random() * 3 + 1,
      alpha: 0.7,
      color: COLORS[Math.floor(Math.random() * COLORS.length)]
    });
  }
  if (trails.length > 80) trails.splice(0, trails.length - 80);
});

function animateTrails() {
  trails.forEach(t => { t.alpha -= 0.025; t.r *= 0.97; });
  trails = trails.filter(t => t.alpha > 0);
  requestAnimationFrame(animateTrails);
}
animateTrails();

// Overlay trails on canvas (second pass)
const trail_canvas = document.createElement('canvas');
trail_canvas.id    = 'trailCanvas';
trail_canvas.style.cssText = 'position:fixed;inset:0;z-index:3;pointer-events:none;';
document.body.appendChild(trail_canvas);
const tCtx = trail_canvas.getContext('2d');

function drawTrails() {
  trail_canvas.width  = window.innerWidth;
  trail_canvas.height = window.innerHeight;
  tCtx.clearRect(0, 0, trail_canvas.width, trail_canvas.height);
  trails.forEach(t => {
    tCtx.beginPath();
    tCtx.arc(t.x, t.y, t.r, 0, Math.PI * 2);
    tCtx.fillStyle = t.color.replace('VAL', t.alpha.toFixed(2));
    tCtx.fill();
  });
  requestAnimationFrame(drawTrails);
}
drawTrails();

// ─── Floating Petals ─────────────────────────────────────────────
const petalContainer = document.getElementById('petalsContainer');
const PETALS = ['🌸','🌺','🌼','🌷','✿','❀','🍃','💮'];

function spawnPetal() {
  const el = document.createElement('span');
  el.className = 'petal';
  el.textContent = PETALS[Math.floor(Math.random() * PETALS.length)];
  const left     = Math.random() * 100;
  const duration = 7 + Math.random() * 10;
  const delay    = Math.random() * 8;
  const size     = 0.8 + Math.random() * 1;
  el.style.cssText = `
    left:${left}vw;
    font-size:${size}rem;
    animation-duration:${duration}s;
    animation-delay:${delay}s;
  `;
  petalContainer.appendChild(el);
  setTimeout(() => el.remove(), (duration + delay) * 1000);
}

// Spawn petals continuously
for (let i = 0; i < 18; i++) spawnPetal();
setInterval(() => spawnPetal(), 1800);

// ─── Navbar scroll effect ────────────────────────────────────────
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 40);
  document.getElementById('scrollTop').classList.toggle('show', window.scrollY > 300);
});

// ─── Scroll-to-top ───────────────────────────────────────────────
document.getElementById('scrollTop').addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// ─── Milestone IntersectionObserver ──────────────────────────────
const milestones = document.querySelectorAll('.milestone');
const obs = new IntersectionObserver(entries => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      setTimeout(() => entry.target.classList.add('visible'), i * 150);
    }
  });
}, { threshold: 0.2 });
milestones.forEach(m => obs.observe(m));

// ─── Photo Cards — Hover sparkle ────────────────────────────────
document.querySelectorAll('.photo-card').forEach(card => {
  card.addEventListener('mouseenter', () => {
    const sparkle = document.createElement('div');
    sparkle.style.cssText = `
      position:absolute; top:${Math.random()*80}%; left:${Math.random()*80}%;
      font-size:${0.8+Math.random()}rem; pointer-events:none; z-index:10;
      animation:sparklePop 0.6s ease forwards;
    `;
    sparkle.textContent = ['✦','✧','⋆','*','·'][Math.floor(Math.random()*5)];
    card.appendChild(sparkle);
    setTimeout(() => sparkle.remove(), 700);
  });
});

// ─── LIGHTBOX ────────────────────────────────────────────────────
const images = [
  { src:'1.jpeg', caption:'My Hajar — She is my sunshine' },
  { src:'2.jpeg', caption:'My Hajar — My forever muse' },
  { src:'3.jpeg', caption:'My Hajar — My everything' },
  { src:'4.jpeg', caption:'My Hajar — My heart\'s home' },
  { src:'5.jpeg', caption:'My Hajar — My beautiful soul' },
  { src:'6.jpeg', caption:'My Hajar — My world, my joy' },
  { src:'7.jpeg', caption:'My Hajar — My gentle rose' },
];

let currentImg = 0;
const lightbox        = document.getElementById('lightbox');
const lightboxImg     = document.getElementById('lightboxImg');
const lightboxCaption = document.getElementById('lightboxCaption');

function openLightbox(idx) {
  currentImg = idx;
  lightboxImg.src       = images[idx].src;
  lightboxCaption.textContent = images[idx].caption;
  lightbox.classList.add('open');
  document.body.style.overflow = 'hidden';
}
function closeLightbox() {
  lightbox.classList.remove('open');
  document.body.style.overflow = '';
}
function nextImg() {
  currentImg = (currentImg + 1) % images.length;
  lightboxImg.src       = images[currentImg].src;
  lightboxCaption.textContent = images[currentImg].caption;
}
function prevImg() {
  currentImg = (currentImg - 1 + images.length) % images.length;
  lightboxImg.src       = images[currentImg].src;
  lightboxCaption.textContent = images[currentImg].caption;
}

document.querySelectorAll('.photo-card').forEach((card, i) => {
  card.addEventListener('click', () => openLightbox(i));
});
document.getElementById('lightboxOverlay').addEventListener('click', closeLightbox);
document.getElementById('lightboxClose').addEventListener('click', closeLightbox);
document.getElementById('lightboxNext').addEventListener('click', nextImg);
document.getElementById('lightboxPrev').addEventListener('click', prevImg);
document.addEventListener('keydown', e => {
  if (!lightbox.classList.contains('open')) return;
  if (e.key === 'ArrowRight') nextImg();
  if (e.key === 'ArrowLeft')  prevImg();
  if (e.key === 'Escape')     closeLightbox();
});

// ─── Beating heart counter ───────────────────────────────────────
let heartCount = 0;
const counterEl = document.getElementById('heartCounter');
setInterval(() => {
  heartCount++;
  counterEl.textContent = heartCount.toLocaleString() + ' 💓';
  if (heartCount > 9999) {
    counterEl.textContent = '∞';
    heartCount = 0;
  }
}, 1200);

// ─── Add sparkle keyframe dynamically ─────────────────────────────
const styleSheet = document.createElement('style');
styleSheet.textContent = `
@keyframes sparklePop {
  0%  { opacity:1; transform:scale(0) rotate(0deg); }
  60% { opacity:1; transform:scale(1.5) rotate(45deg); }
  100%{ opacity:0; transform:scale(0) rotate(90deg); }
}`;
document.head.appendChild(styleSheet);

console.log('%c✦ Our Infinity Story ✦', 'color:#f9a8d4;font-family:serif;font-size:20px;font-style:italic;');
console.log('%cCrafted with ∞ love for Hajar 🌸', 'color:#c084fc;font-family:sans-serif;font-size:13px;');
