/* ============================================================
   ABHISHEK BAWANE PORTFOLIO — script.js
   Features: Loader, Navbar, Typed.js, AOS, Particles,
             Skill Bars, Counters, Dark/Light Mode, Contact
   ============================================================ */

'use strict';

/* ─── LOADER ─── */
window.addEventListener('load', () => {
  const loader = document.getElementById('loader');
  if (!loader) return;
  setTimeout(() => {
    loader.classList.add('hidden');
    setTimeout(() => loader.remove(), 600);
    initAOS();
  }, 2200);
});

/* ─── INIT AOS (Animate on Scroll) ─── */
function initAOS() {
  if (typeof AOS !== 'undefined') {
    AOS.init({
      duration: 800,
      once: true,
      easing: 'ease-out-cubic',
      offset: 60,
    });
  }
}

/* ─── STICKY NAVBAR ─── */
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  if (!navbar) return;
  navbar.classList.toggle('scrolled', window.scrollY > 50);
});

/* ─── ACTIVE NAV LINK ON SCROLL ─── */
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-link');

const sectionObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navLinks.forEach(l => l.classList.remove('active'));
      const activeLink = document.querySelector(`.nav-link[href="#${entry.target.id}"]`);
      if (activeLink) activeLink.classList.add('active');
    }
  });
}, { threshold: 0.4, rootMargin: '-70px 0px 0px 0px' });

sections.forEach(s => sectionObserver.observe(s));

/* ─── SMOOTH SCROLL FOR NAV LINKS ─── */
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const target = document.querySelector(a.getAttribute('href'));
    if (!target) return;
    e.preventDefault();
    const offset = 80;
    const top = target.getBoundingClientRect().top + window.scrollY - offset;
    window.scrollTo({ top, behavior: 'smooth' });
    // Close mobile menu
    const collapse = document.getElementById('navbarNav');
    if (collapse && collapse.classList.contains('show')) {
      const bsCollapse = bootstrap.Collapse.getInstance(collapse);
      if (bsCollapse) bsCollapse.hide();
    }
  });
});

/* ─── TYPED.JS ANIMATION ─── */
window.addEventListener('DOMContentLoaded', () => {
  const el = document.getElementById('typed-text');
  if (!el || typeof Typed === 'undefined') return;
  new Typed('#typed-text', {
    strings: [
      'Data Analyst',
      'Power BI Developer',
      'SQL Enthusiast',
      'Python Developer',
      'Dashboard Designer',
    ],
    typeSpeed: 65,
    backSpeed: 40,
    backDelay: 1600,
    loop: true,
    cursorChar: '|',
    smartBackspace: true,
  });
});

/* ─── PARTICLES.JS BACKGROUND ─── */
window.addEventListener('DOMContentLoaded', () => {
  if (typeof particlesJS === 'undefined') return;
  particlesJS('particles-js', {
    particles: {
      number: { value: 55, density: { enable: true, value_area: 900 } },
      color: { value: '#00d4ff' },
      shape: { type: 'circle' },
      opacity: { value: 0.18, random: true, anim: { enable: true, speed: 0.6, opacity_min: 0.05 } },
      size: { value: 2.5, random: true },
      line_linked: { enable: true, distance: 160, color: '#00d4ff', opacity: 0.08, width: 1 },
      move: {
        enable: true, speed: 0.8, direction: 'none', random: true,
        straight: false, out_mode: 'out', bounce: false
      }
    },
    interactivity: {
      detect_on: 'canvas',
      events: {
        onhover: { enable: true, mode: 'grab' },
        onclick: { enable: true, mode: 'push' },
        resize: true
      },
      modes: {
        grab: { distance: 160, line_linked: { opacity: 0.3 } },
        push: { particles_nb: 3 }
      }
    },
    retina_detect: true,
  });
});

/* ─── SKILL BAR ANIMATION ─── */
const skillObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    entry.target.querySelectorAll('.skill-fill').forEach(fill => {
      const w = fill.getAttribute('data-width');
      if (w) {
        setTimeout(() => { fill.style.width = w + '%'; }, 200);
      }
    });
    skillObserver.unobserve(entry.target);
  });
}, { threshold: 0.3 });

document.querySelectorAll('.skill-group').forEach(g => skillObserver.observe(g));

/* ─── ANIMATED COUNTERS ─── */
function animateCounter(el, target, duration = 1600) {
  const isDecimal = target % 1 !== 0;
  const start = performance.now();
  const update = (time) => {
    const elapsed = time - start;
    const progress = Math.min(elapsed / duration, 1);
    const ease = 1 - Math.pow(1 - progress, 3); // ease-out-cubic
    const current = ease * target;
    el.textContent = isDecimal ? current.toFixed(1) : Math.floor(current);
    if (progress < 1) requestAnimationFrame(update);
    else el.textContent = isDecimal ? target.toFixed(1) : target;
  };
  requestAnimationFrame(update);
}

const counterObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    const el = entry.target;
    const target = parseFloat(el.getAttribute('data-target'));
    if (!isNaN(target)) animateCounter(el, target);
    counterObserver.unobserve(el);
  });
}, { threshold: 0.5 });

document.querySelectorAll('.stat-num').forEach(el => counterObserver.observe(el));

/* ─── DARK / LIGHT MODE TOGGLE ─── */
const themeToggle = document.getElementById('themeToggle');
const themeIcon   = document.getElementById('themeIcon');

const savedTheme = localStorage.getItem('portfolioTheme') || 'dark';
document.documentElement.setAttribute('data-theme', savedTheme);
updateThemeIcon(savedTheme);

themeToggle && themeToggle.addEventListener('click', () => {
  const current = document.documentElement.getAttribute('data-theme');
  const next = current === 'dark' ? 'light' : 'dark';
  document.documentElement.setAttribute('data-theme', next);
  localStorage.setItem('portfolioTheme', next);
  updateThemeIcon(next);
});

function updateThemeIcon(theme) {
  if (!themeIcon) return;
  if (theme === 'light') {
    themeIcon.className = 'fas fa-moon';
  } else {
    themeIcon.className = 'fas fa-sun';
  }
}

/* ─── CONTACT FORM (simulated) ─── */
const contactForm = document.getElementById('contactForm');
contactForm && contactForm.addEventListener('submit', async e => {
  e.preventDefault();
  const btn = contactForm.querySelector('.btn-submit');
  const btnText    = btn.querySelector('.btn-submit-text');
  const btnSuccess = btn.querySelector('.btn-submit-success');

  // Simulate sending
  btn.disabled = true;
  btn.style.opacity = '0.7';
  btnText.textContent = 'Sending...';

  await new Promise(r => setTimeout(r, 1800));

  btnText.classList.add('d-none');
  btnSuccess.classList.remove('d-none');
  btn.style.opacity = '1';
  btn.style.background = 'linear-gradient(135deg, #10b981, #059669)';
  contactForm.reset();

  setTimeout(() => {
    btnText.classList.remove('d-none');
    btnText.innerHTML = 'Send Message <i class="fas fa-paper-plane ms-2"></i>';
    btnSuccess.classList.add('d-none');
    btn.disabled = false;
    btn.style.background = '';
  }, 4000);
});

/* ─── SCROLL PROGRESS BAR ─── */
const progressBar = document.createElement('div');
progressBar.id = 'scrollProgress';
progressBar.style.cssText = `
  position: fixed;
  top: 0; left: 0;
  height: 3px;
  background: linear-gradient(90deg, #00d4ff, #7c3aed);
  z-index: 9999;
  width: 0%;
  transition: width 0.1s linear;
  pointer-events: none;
`;
document.body.prepend(progressBar);

window.addEventListener('scroll', () => {
  const scrollTop  = window.scrollY;
  const docHeight  = document.body.scrollHeight - window.innerHeight;
  const pct = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
  progressBar.style.width = pct + '%';
});

/* ─── REVEAL CURSOR GLOW ON MOUSE MOVE ─── */
let glow = document.querySelector('.cursor-glow');
if (!glow) {
  glow = document.createElement('div');
  glow.className = 'cursor-glow';
  glow.style.cssText = `
    position:fixed; pointer-events:none; z-index:0;
    width:500px; height:500px; border-radius:50%;
    background: radial-gradient(circle, rgba(0,212,255,0.04) 0%, transparent 70%);
    transform: translate(-50%,-50%);
    transition: top 0.6s ease, left 0.6s ease;
  `;
  document.body.appendChild(glow);
}
document.addEventListener('mousemove', e => {
  glow.style.left = e.clientX + 'px';
  glow.style.top  = e.clientY  + 'px';
});

/* ─── HOVER TILT ON PROJECT CARDS ─── */
document.querySelectorAll('.project-card').forEach(card => {
  card.addEventListener('mousemove', e => {
    const rect   = card.getBoundingClientRect();
    const cx     = rect.left + rect.width  / 2;
    const cy     = rect.top  + rect.height / 2;
    const rotX   = ((e.clientY - cy) / (rect.height / 2)) * -4;
    const rotY   = ((e.clientX - cx) / (rect.width  / 2)) *  4;
    card.style.transform = `perspective(800px) rotateX(${rotX}deg) rotateY(${rotY}deg) scale(1.02)`;
  });
  card.addEventListener('mouseleave', () => {
    card.style.transform = '';
  });
});

/* ─── MOBILE: COLLAPSE MENU ON LINK CLICK ─── */
document.querySelectorAll('.navbar-nav .nav-link').forEach(link => {
  link.addEventListener('click', () => {
    const collapseEl = document.getElementById('navbarNav');
    if (collapseEl && collapseEl.classList.contains('show')) {
      const instance = bootstrap.Collapse.getOrCreateInstance(collapseEl);
      instance.hide();
    }
  });
});
