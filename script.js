/* ===========================================================
   Lumière Cosmiatría — Interactividad
   =========================================================== */

// ---- Año dinámico en el footer ----
document.getElementById('year').textContent = new Date().getFullYear();

// ---- Navbar: cambia de estilo al hacer scroll ----
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 60);
});

// ---- Menú móvil ----
const navToggle = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');

navToggle.addEventListener('click', () => {
  navLinks.classList.toggle('open');
  navToggle.classList.toggle('active');
});

// Cierra el menú al hacer clic en un enlace
navLinks.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    navToggle.classList.remove('active');
  });
});

// ---- Animación reveal al hacer scroll ----
const revealEls = document.querySelectorAll('.reveal');
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.15 }
);
revealEls.forEach((el) => observer.observe(el));

// ---- Formulario de contacto ----
// NOTA: cuando tengas tu número de WhatsApp, descomenta el bloque de WhatsApp
// y coloca tu número (código de país + número, sin + ni espacios).
// const WHATSAPP_NUMBER = '52XXXXXXXXXX';

const form = document.getElementById('contactForm');
form.addEventListener('submit', (e) => {
  e.preventDefault();

  const name = document.getElementById('name').value.trim();
  const service = document.getElementById('service').value;
  const message = document.getElementById('message').value.trim();

  // --- Opción WhatsApp (actívala cuando tengas número) ---
  // const text =
  //   `¡Hola Mirë! Quiero reservar una cita 💆‍♀️%0A%0A` +
  //   `*Nombre:* ${name}%0A` +
  //   `*Servicio:* ${service}%0A` +
  //   (message ? `*Mensaje:* ${message}` : '');
  // window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${text}`, '_blank');

  // --- Mensaje temporal mientras no hay canal de contacto ---
  alert(`¡Gracias, ${name || 'bienvenida'}! 💕\nTu solicitud para "${service}" fue registrada.\n\n(Este formulario se conectará a WhatsApp o correo cuando agregues tus datos de contacto.)`);
  form.reset();
});
