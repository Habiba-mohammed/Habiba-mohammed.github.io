/* PARTICLES */
(function createParticles() {
  const container = document.getElementById('particles');
  if (!container) return;
  const colors = ['rgba(37, 99, 235, 0.4)', 'rgba(56, 189, 248, 0.3)', 'rgba(29, 78, 216, 0.3)', 'rgba(14, 165, 233, 0.4)'];
  for (let i = 0; i < 40; i++) {
    const p = document.createElement('span');
    p.classList.add('particle');
    const size = Math.random() * 10 + 4;
    const color = colors[Math.floor(Math.random() * colors.length)];
    const isSquare = Math.random() > 0.6;
    const isOutline = Math.random() > 0.5;

    let style = `width:${size}px;height:${size}px;left:${Math.random() * 100}%;animation-duration:${Math.random() * 20 + 12}s;animation-delay:${Math.random() * 10}s;`;
    if (isSquare) style += `border-radius: 3px;`;
    if (isOutline) style += `border: 1px solid ${color}; background: transparent;`;
    else style += `background:${color};`;

    p.style.cssText = style;
    container.appendChild(p);
  }
})();

/* TYPED.JS */
const typed = new Typed('.multiple-text', {
  strings: ['Data Pipelines', 'AI Solutions', 'ML Systems', 'Real-Time Streams', 'Scalable Architectures'],
  typeSpeed: 80, backSpeed: 50, backDelay: 1800, loop: true, smartBackspace: true,
});

/* MOBILE MENU */
const menuIcon = document.getElementById('menu-icon');
const navbar = document.getElementById('navbar');
menuIcon.addEventListener('click', () => {
  const isOpen = navbar.classList.toggle('open');
  menuIcon.classList.toggle('bx-x', isOpen);
});
document.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', () => { navbar.classList.remove('open'); menuIcon.classList.remove('bx-x'); });
});

/* STICKY HEADER */
const header = document.getElementById('header');
window.addEventListener('scroll', () => { header.classList.toggle('scrolled', window.scrollY > 60); updateActiveNav(); });

/* ACTIVE NAV */
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('header .nav-link');
function updateActiveNav() {
  const scrollY = window.scrollY + 120;
  sections.forEach(sec => {
    if (scrollY >= sec.offsetTop && scrollY < sec.offsetTop + sec.offsetHeight) {
      navLinks.forEach(l => l.classList.remove('active'));
      const active = document.querySelector(`header .nav-link[href="#${sec.id}"]`);
      if (active) active.classList.add('active');
    }
  });
}

/* PROJECT FILTER */
const filterBtns = document.querySelectorAll('.filter-btn');
const projectCards = document.querySelectorAll('.project-card');
filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const filter = btn.dataset.filter;
    projectCards.forEach((card, i) => {
      const show = filter === 'all' || card.dataset.category === filter;
      if (show) { card.classList.remove('hidden'); card.style.animationDelay = `${i * 0.06}s`; }
      else card.classList.add('hidden');
    });
  });
});

/* IMAGE MODAL */
function openModal(src) {
  const modal = document.getElementById('image-modal');
  document.getElementById('modal-img').src = src;
  modal.classList.add('open');
  document.body.style.overflow = 'hidden';
}
function closeModal() {
  document.getElementById('image-modal').classList.remove('open');
  document.body.style.overflow = '';
}
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });

/* SCROLL REVEAL */
ScrollReveal({ distance: '50px', duration: 900, delay: 100, easing: 'cubic-bezier(0.4,0,0.2,1)', reset: false });
ScrollReveal().reveal('.section-header', { origin: 'top', delay: 100 });
ScrollReveal().reveal('.hero-content', { origin: 'left', delay: 200 });
ScrollReveal().reveal('.hero-visual', { origin: 'right', delay: 300 });
ScrollReveal().reveal('.about-text', { origin: 'left', delay: 150 });
ScrollReveal().reveal('.about-aside', { origin: 'right', delay: 200 });
ScrollReveal().reveal('.timeline-item', { origin: 'left', delay: 100, interval: 100 });
ScrollReveal().reveal('.project-card', { origin: 'bottom', delay: 80, interval: 80 });
ScrollReveal().reveal('.skill-group', { origin: 'bottom', delay: 80, interval: 80 });
ScrollReveal().reveal('.achievement-highlight-card', { origin: 'bottom', delay: 80, interval: 80 });
ScrollReveal().reveal('.cert-card', { origin: 'bottom', delay: 80, interval: 80 });
ScrollReveal().reveal('.dash-card', { origin: 'bottom', delay: 80, interval: 80 });
ScrollReveal().reveal('.contact-card', { origin: 'bottom', delay: 80, interval: 80 });
ScrollReveal().reveal('.stat-card', { origin: 'bottom', delay: 80, interval: 80 });
ScrollReveal().reveal('.filter-tabs', { origin: 'top', delay: 150 });

/* SMOOTH SCROLL */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', e => {
    const target = document.querySelector(anchor.getAttribute('href'));
    if (!target) return;
    e.preventDefault();
    const top = target.getBoundingClientRect().top + window.scrollY - header.offsetHeight - 16;
    window.scrollTo({ top, behavior: 'smooth' });
  });
});
