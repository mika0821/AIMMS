const header = document.querySelector('.site-header');
const navToggle = document.querySelector('.nav-toggle');
const navMenu = document.querySelector('.nav-menu');
const navLinks = document.querySelectorAll('.nav-menu a');
const revealItems = document.querySelectorAll('.reveal');
const filterButtons = document.querySelectorAll('.filter-btn');
const eventCards = document.querySelectorAll('.timeline-grid .event-card');
const messageForm = document.querySelector('#messageForm');

for (const year of document.querySelectorAll('#year')) year.textContent = new Date().getFullYear();

function updateHeader() {
  if (header) header.classList.toggle('scrolled', window.scrollY > 10);
}
updateHeader();
window.addEventListener('scroll', updateHeader, {passive: true});

function closeMenu() {
  if (!navMenu || !navToggle) return;
  navMenu.classList.remove('open');
  navToggle.setAttribute('aria-expanded', 'false');
  navToggle.setAttribute('aria-label', 'Open menu');
  document.body.classList.remove('menu-open');
}
if (navToggle && navMenu) {
  navToggle.addEventListener('click', () => {
    const open = !navMenu.classList.contains('open');
    navMenu.classList.toggle('open', open);
    navToggle.setAttribute('aria-expanded', String(open));
    navToggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    document.body.classList.toggle('menu-open', open);
  });
  for (const link of navLinks) link.addEventListener('click', closeMenu);
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && navMenu.classList.contains('open')) {
      closeMenu();
      navToggle.focus();
    }
  });
  document.addEventListener('click', event => {
    if (navMenu.classList.contains('open') && !header.contains(event.target)) closeMenu();
  });
  window.addEventListener('resize', () => {
    if (window.innerWidth > 760) closeMenu();
  });
}

if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    }
  }, {threshold: 0.08});
  for (const item of revealItems) observer.observe(item);
} else {
  for (const item of revealItems) item.classList.add('visible');
}

for (const button of filterButtons) {
  button.addEventListener('click', () => {
    const filter = button.dataset.filter;
    for (const btn of filterButtons) {
      const active = btn === button;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-pressed', String(active));
    }
    for (const card of eventCards) {
      const types = (card.dataset.type || '').split(/\s+/);
      card.classList.toggle('hidden', filter !== 'all' && !types.includes(filter));
    }
  });
}

if (messageForm) {
  messageForm.addEventListener('submit', event => {
    event.preventDefault();
    if (!messageForm.reportValidity()) return;
    const data = new FormData(messageForm);
    const name = String(data.get('name') || '').trim();
    const email = String(data.get('email') || '').trim();
    const message = String(data.get('message') || '').trim();
    const subject = encodeURIComponent(`AIMMS website inquiry from ${name}`);
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`);
    window.location.href = `mailto:AIMMS301@gmail.com?subject=${subject}&body=${body}`;
  });
}
