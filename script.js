/* ═══════════════════════════════════════════
   script.js — Kasun Dweerasinghe Portfolio
═══════════════════════════════════════════ */

'use strict';

/* ─── DARK / LIGHT MODE ─────────────────── */
const html        = document.documentElement;
const themeToggle = document.getElementById('themeToggle');
const themeIcon   = document.getElementById('themeIcon');

function applyTheme(theme) {
  html.setAttribute('data-theme', theme);
  themeIcon.className = theme === 'dark' ? 'ph-bold ph-sun' : 'ph-bold ph-moon';
  localStorage.setItem('kd-theme', theme);
}

// Detect system preference or saved preference
(function initTheme() {
  const saved = localStorage.getItem('kd-theme');
  if (saved) { applyTheme(saved); return; }
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  applyTheme(prefersDark ? 'dark' : 'light');
})();

themeToggle.addEventListener('click', () => {
  const current = html.getAttribute('data-theme');
  applyTheme(current === 'dark' ? 'light' : 'dark');
});


/* ─── NAVIGATION ────────────────────────── */
const navbar   = document.getElementById('navbar');
const hamburger = document.getElementById('hamburger');
const navLinks  = document.getElementById('navLinks');
const navOverlay = document.getElementById('navOverlay');

// Sticky nav shadow on scroll
window.addEventListener('scroll', () => {
  navbar.style.boxShadow = window.scrollY > 50
    ? '0 4px 24px rgba(0,0,0,.3)' : 'none';
}, { passive:true });

// Mobile menu toggle
function toggleMenu(open) {
  navLinks.classList.toggle('open', open);
  navOverlay.classList.toggle('show', open);
  hamburger.classList.toggle('open', open);
  hamburger.setAttribute('aria-expanded', open);
  document.body.style.overflow = open ? 'hidden' : '';
}
hamburger.addEventListener('click', () => toggleMenu(!navLinks.classList.contains('open')));
navOverlay.addEventListener('click', () => toggleMenu(false));
navLinks.querySelectorAll('.nav__link').forEach(l =>
  l.addEventListener('click', () => toggleMenu(false))
);

// Active link on scroll
const sections = document.querySelectorAll('section[id]');
function updateActiveNav() {
  const scrollY = window.scrollY + 100;
  sections.forEach(sec => {
    const top = sec.offsetTop;
    const h   = sec.offsetHeight;
    const id  = sec.id;
    const link = document.querySelector(`.nav__link[href="#${id}"]`);
    if (link) link.classList.toggle('active', scrollY >= top && scrollY < top + h);
  });
}
window.addEventListener('scroll', updateActiveNav, { passive:true });
updateActiveNav();


/* ─── TYPEWRITER ─────────────────────────── */
const titles = ['Full Stack Developer', 'Webflow Developer', 'WordPress Developer'];
let titleIdx = 0, charIdx = 0, deleting = false;
const typedEl = document.getElementById('typedText');

function type() {
  const current = titles[titleIdx];
  if (!deleting) {
    typedEl.textContent = current.slice(0, ++charIdx);
    if (charIdx === current.length) {
      deleting = true;
      setTimeout(type, 1800);
      return;
    }
  } else {
    typedEl.textContent = current.slice(0, --charIdx);
    if (charIdx === 0) {
      deleting = false;
      titleIdx = (titleIdx + 1) % titles.length;
    }
  }
  setTimeout(type, deleting ? 55 : 80);
}
type();


/* ─── PARTICLE CANVAS ────────────────────── */
(function initParticles() {
  const canvas = document.getElementById('particleCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let W, H, particles = [];

  function resize() {
    W = canvas.width  = canvas.offsetWidth;
    H = canvas.height = canvas.offsetHeight;
  }

  class Particle {
    constructor() { this.reset(true); }
    reset(init = false) {
      this.x = Math.random() * W;
      this.y = init ? Math.random() * H : H + 10;
      this.r = Math.random() * 2 + .5;
      this.vx = (Math.random() - .5) * .4;
      this.vy = -(Math.random() * .6 + .2);
      this.alpha = Math.random() * .5 + .1;
    }
    update() {
      this.x += this.vx; this.y += this.vy;
      if (this.y < -10) this.reset();
    }
    draw() {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(99,102,241,${this.alpha})`;
      ctx.fill();
    }
  }

  function init() {
    resize();
    particles = Array.from({ length: 80 }, () => new Particle());
  }

  function loop() {
    ctx.clearRect(0, 0, W, H);
    particles.forEach(p => { p.update(); p.draw(); });
    requestAnimationFrame(loop);
  }

  window.addEventListener('resize', () => { resize(); }, { passive:true });
  init();
  loop();
})();


/* ─── SCROLL REVEAL ──────────────────────── */
const revealEls = document.querySelectorAll('.reveal');
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
revealEls.forEach(el => revealObserver.observe(el));


/* ─── SKILL BARS ─────────────────────────── */
const skillFills = document.querySelectorAll('.skill-fill');
const skillObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const fill = entry.target;
      const w = fill.getAttribute('data-w');
      setTimeout(() => { fill.style.width = w + '%'; }, 200);
      skillObserver.unobserve(fill);
    }
  });
}, { threshold: 0.5 });
skillFills.forEach(f => skillObserver.observe(f));


/* ─── BACK TO TOP ────────────────────────── */
const backTop = document.getElementById('backTop');
window.addEventListener('scroll', () => {
  backTop.classList.toggle('show', window.scrollY > 400);
}, { passive:true });
backTop.addEventListener('click', () => window.scrollTo({ top:0, behavior:'smooth' }));


/* ─── FOOTER YEAR ────────────────────────── */
const fyear = document.getElementById('fyear');
if (fyear) fyear.textContent = new Date().getFullYear();


/* ─── CONTACT FORM + EMAILJS ─────────────── */
/*
  TO ENABLE EMAIL SENDING:
  1. Sign up at https://www.emailjs.com (free tier available)
  2. Create a service, email template, and get your Public Key
  3. Replace the placeholder values below with your actual IDs
*/
const EMAILJS_PUBLIC_KEY  = 'YOUR_PUBLIC_KEY';   // Replace
const EMAILJS_SERVICE_ID  = 'YOUR_SERVICE_ID';   // Replace
const EMAILJS_TEMPLATE_ID = 'YOUR_TEMPLATE_ID';  // Replace

if (typeof emailjs !== 'undefined' && EMAILJS_PUBLIC_KEY !== 'YOUR_PUBLIC_KEY') {
  emailjs.init(EMAILJS_PUBLIC_KEY);
}

const contactForm = document.getElementById('contactForm');
const nameInput   = document.getElementById('cName');
const emailInput  = document.getElementById('cEmail');
const msgInput    = document.getElementById('cMsg');
const nameErr     = document.getElementById('nameErr');
const emailErr    = document.getElementById('emailErr');
const msgErr      = document.getElementById('msgErr');
const submitBtn   = document.getElementById('submitBtn');
const btnText     = document.getElementById('btnText');
const btnLoad     = document.getElementById('btnLoad');
const formFeedback = document.getElementById('formFeedback');

function setError(el, msg) { el.textContent = msg; }
function clearError(el)    { el.textContent = ''; }

function validateEmail(v) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
}

function validateForm() {
  let valid = true;
  clearError(nameErr); clearError(emailErr); clearError(msgErr);
  if (!nameInput.value.trim()) { setError(nameErr, 'Please enter your name.'); valid = false; }
  if (!emailInput.value.trim()) { setError(emailErr, 'Please enter your email.'); valid = false; }
  else if (!validateEmail(emailInput.value.trim())) { setError(emailErr, 'Please enter a valid email address.'); valid = false; }
  if (!msgInput.value.trim()) { setError(msgErr, 'Please enter a message.'); valid = false; }
  return valid;
}

function showFeedback(type, msg) {
  formFeedback.className = 'f-feedback ' + type;
  formFeedback.textContent = msg;
  formFeedback.style.display = 'block';
  setTimeout(() => { formFeedback.style.display = 'none'; }, 5000);
}

contactForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  if (!validateForm()) return;

  // Show loading state
  btnText.style.display = 'none';
  btnLoad.style.display = 'inline-flex';
  submitBtn.disabled = true;

  try {
    if (typeof emailjs !== 'undefined' && EMAILJS_PUBLIC_KEY !== 'YOUR_PUBLIC_KEY') {
      // Send via EmailJS
      await emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, {
        from_name:    nameInput.value.trim(),
        from_email:   emailInput.value.trim(),
        message:      msgInput.value.trim(),
        to_email:     'kasundweerasinghe@gmail.com',
      });
      contactForm.reset();
      showFeedback('success', '✓ Message sent! I\'ll get back to you soon.');
    } else {
      // Fallback: open mailto link
      const subject = encodeURIComponent('Portfolio Contact from ' + nameInput.value.trim());
      const body    = encodeURIComponent(
        'Name: ' + nameInput.value.trim() + '\n' +
        'Email: ' + emailInput.value.trim() + '\n\n' +
        msgInput.value.trim()
      );
      window.location.href = `mailto:kasundweerasinghe@gmail.com?subject=${subject}&body=${body}`;
      contactForm.reset();
      showFeedback('success', '✓ Your email client has been opened. Please send the email from there.');
    }
  } catch (err) {
    console.error('Email send error:', err);
    showFeedback('error', '✗ Something went wrong. Please try again or email me directly.');
  } finally {
    btnText.style.display = 'inline-flex';
    btnLoad.style.display = 'none';
    submitBtn.disabled = false;
  }
});

// Live validation on blur
[nameInput, emailInput, msgInput].forEach(el => {
  el.addEventListener('blur', validateForm);
});


/* ─── SMOOTH SCROLL FOR ALL ANCHOR LINKS ─── */
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', (e) => {
    const id  = link.getAttribute('href').slice(1);
    const target = document.getElementById(id);
    if (!target) return;
    e.preventDefault();
    const offset = 80; // nav height
    const top = target.getBoundingClientRect().top + window.scrollY - offset;
    window.scrollTo({ top, behavior:'smooth' });
  });
});


/* ─── RIPPLE EFFECT ON BUTTONS ─────────────── */
document.querySelectorAll('.btn').forEach(btn => {
  btn.addEventListener('click', function(e) {
    const r = document.createElement('span');
    const rect = btn.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    r.style.cssText = `
      position:absolute; border-radius:50%; pointer-events:none;
      width:${size}px; height:${size}px;
      left:${e.clientX - rect.left - size/2}px;
      top:${e.clientY - rect.top  - size/2}px;
      background:rgba(255,255,255,.2);
      transform:scale(0); animation:ripple .6s linear;
    `;
    btn.appendChild(r);
    r.addEventListener('animationend', () => r.remove());
  });
});

// Inject ripple keyframe
const style = document.createElement('style');
style.textContent = '@keyframes ripple { to { transform:scale(2.5); opacity:0; } }';
document.head.appendChild(style);


/* ─── CURSOR GLOW ON DESKTOP ─────────────── */
if (window.matchMedia('(pointer:fine)').matches) {
  const glow = document.createElement('div');
  glow.style.cssText = `
    position:fixed; width:300px; height:300px; border-radius:50%;
    background:radial-gradient(circle, rgba(99,102,241,.07) 0%, transparent 70%);
    pointer-events:none; z-index:0; transform:translate(-50%,-50%);
    transition:left .12s ease, top .12s ease;
  `;
  document.body.appendChild(glow);
  document.addEventListener('mousemove', e => {
    glow.style.left = e.clientX + 'px';
    glow.style.top  = e.clientY + 'px';
  });
}
