/* Centro Mirë — navegación y animación accesible */
const navbar = document.getElementById('navbar');
const navToggle = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');
const year = document.getElementById('year');

if (year) {
  year.textContent = new Date().getFullYear();
}

const updateNavbar = () => {
  if (navbar && !document.body.classList.contains('legal-body')) {
    navbar.classList.toggle('scrolled', window.scrollY > 24);
  }
};

updateNavbar();
window.addEventListener('scroll', updateNavbar, { passive: true });

const closeMenu = (restoreFocus = false) => {
  if (!navToggle || !navLinks) return;
  const wasOpen = navToggle.getAttribute('aria-expanded') === 'true';
  navLinks.classList.remove('open');
  navToggle.classList.remove('active');
  navToggle.setAttribute('aria-expanded', 'false');
  navToggle.setAttribute('aria-label', 'Abrir menú');
  document.body.classList.remove('nav-open');
  if (restoreFocus && wasOpen) navToggle.focus();
};

const openMenu = () => {
  if (!navToggle || !navLinks) return;
  navLinks.classList.add('open');
  navToggle.classList.add('active');
  navToggle.setAttribute('aria-expanded', 'true');
  navToggle.setAttribute('aria-label', 'Cerrar menú');
  document.body.classList.add('nav-open');
  const firstLink = navLinks.querySelector('a[href]');
  if (firstLink) requestAnimationFrame(() => firstLink.focus());
};

if (navToggle && navLinks) {
  navToggle.addEventListener('click', () => {
    const isOpen = navToggle.getAttribute('aria-expanded') === 'true';
    isOpen ? closeMenu(true) : openMenu();
  });

  navLinks.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => closeMenu());
  });

  document.addEventListener('keydown', (event) => {
    const isOpen = navToggle.getAttribute('aria-expanded') === 'true';
    if (!isOpen) return;

    if (event.key === 'Escape') {
      closeMenu(true);
      return;
    }

    if (event.key === 'Tab') {
      const focusableLinks = [...navLinks.querySelectorAll('a[href]')];
      const firstLink = focusableLinks[0];
      const lastLink = focusableLinks[focusableLinks.length - 1];
      if (event.shiftKey && document.activeElement === firstLink) {
        event.preventDefault();
        lastLink.focus();
      } else if (!event.shiftKey && document.activeElement === lastLink) {
        event.preventDefault();
        firstLink.focus();
      }
    }
  });

  document.addEventListener('click', (event) => {
    const isOpen = navToggle.getAttribute('aria-expanded') === 'true';
    if (isOpen && !navLinks.contains(event.target) && !navToggle.contains(event.target)) {
      closeMenu();
    }
  });

  window.addEventListener('resize', () => {
    if (window.innerWidth > 820) closeMenu();
  });
}

const revealElements = document.querySelectorAll('.reveal');
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if (prefersReducedMotion || !('IntersectionObserver' in window)) {
  revealElements.forEach((element) => element.classList.add('visible'));
} else {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    });
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });

  revealElements.forEach((element) => revealObserver.observe(element));
}
