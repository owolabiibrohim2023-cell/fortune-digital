/* ==================================================================
   ALKHALILY — PORTFOLIO SCRIPTS
   Handles: mobile navigation, sticky navbar state, smooth scrolling,
   scroll-reveal animations, active nav highlighting, contact form UX.
   ================================================================== */

'use strict';

/* ------------------------------------------------------------------
   1. ELEMENT REFERENCES
------------------------------------------------------------------- */
const navbar     = document.getElementById('navbar');
const navToggle  = document.getElementById('nav-toggle');
const navLinks   = document.getElementById('nav-links');
const navAnchors = document.querySelectorAll('.nav-link');
const sections   = document.querySelectorAll('main section[id]');
const revealEls  = document.querySelectorAll('.reveal');
const form       = document.getElementById('contact-form');
const formStatus = document.getElementById('form-status');

/* ------------------------------------------------------------------
   2. MOBILE NAVIGATION MENU
------------------------------------------------------------------- */
function toggleMenu(forceClose = false) {
  const isOpen = navLinks.classList.contains('is-open');
  const shouldOpen = forceClose ? false : !isOpen;

  navLinks.classList.toggle('is-open', shouldOpen);
  navToggle.classList.toggle('is-open', shouldOpen);
  navToggle.setAttribute('aria-expanded', String(shouldOpen));
  navToggle.setAttribute(
    'aria-label',
    shouldOpen ? 'Close navigation menu' : 'Open navigation menu'
  );
}

navToggle.addEventListener('click', () => toggleMenu());

// Close the mobile menu when any nav link is clicked
navLinks.addEventListener('click', (event) => {
  if (event.target.closest('a')) toggleMenu(true);
});

// Close the mobile menu with the Escape key (accessibility)
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') toggleMenu(true);
});

/* ------------------------------------------------------------------
   3. STICKY NAVBAR — add shadow / solid background after scrolling
------------------------------------------------------------------- */
function updateNavbarState() {
  navbar.classList.toggle('is-scrolled', window.scrollY > 24);
}
window.addEventListener('scroll', updateNavbarState, { passive: true });
updateNavbarState(); // run once on load

/* ------------------------------------------------------------------
   4. SMOOTH SCROLLING for all in-page anchor links
      (with an offset so content isn't hidden behind the sticky nav)
------------------------------------------------------------------- */
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener('click', (event) => {
    const targetId = anchor.getAttribute('href');

    // Ignore placeholder links (project buttons use href="#")
    if (targetId === '#') {
      event.preventDefault();
      return;
    }

    const target = document.querySelector(targetId);
    if (!target) return;

    event.preventDefault();

    const navHeight = navbar.offsetHeight;
    const targetTop = target.getBoundingClientRect().top + window.scrollY - navHeight + 2;

    window.scrollTo({ top: targetTop, behavior: 'smooth' });
  });
});

/* ------------------------------------------------------------------
   5. SCROLL-REVEAL ANIMATIONS (IntersectionObserver — very performant)
------------------------------------------------------------------- */
const revealObserver = new IntersectionObserver(
  (entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target); // animate only once
      }
    });
  },
  { threshold: 0.15, rootMargin: '0px 0px -40px 0px' }
);

revealEls.forEach((el) => revealObserver.observe(el));

/* ------------------------------------------------------------------
   6. ACTIVE NAV LINK HIGHLIGHTING while scrolling
------------------------------------------------------------------- */
const sectionObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;

      const id = entry.target.getAttribute('id');
      navAnchors.forEach((link) => {
        link.classList.toggle('is-active', link.getAttribute('href') === `#${id}`);
      });
    });
  },
  // Section counts as "active" when it crosses the middle of the viewport
  { rootMargin: '-45% 0px -50% 0px', threshold: 0 }
);

sections.forEach((section) => sectionObserver.observe(section));

/* ------------------------------------------------------------------
   7. CONTACT FORM — lightweight client-side validation + feedback
      (Replace this with your own backend / email service later.)
------------------------------------------------------------------- */
form.addEventListener('submit', (event) => {
  event.preventDefault();

  const name    = form.name.value.trim();
  const email   = form.email.value.trim();
  const message = form.message.value.trim();
  const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  // Basic validation with friendly messages
  if (!name || !email || !message) {
    showStatus('Please fill in all fields before sending.', false);
    return;
  }
  if (!emailOk) {
    showStatus('Please enter a valid email address.', false);
    return;
  }

  // Simulated success (no backend attached)
  showStatus(`Thanks, ${name}! Your message has been sent. 🎉`, true);
  form.reset();
});

/** Displays the form status message and clears it after a delay. */
function showStatus(text, success) {
  formStatus.textContent = text;
  formStatus.classList.toggle('is-success', success);
  formStatus.classList.toggle('is-error', !success);

  setTimeout(() => {
    formStatus.textContent = '';
    formStatus.classList.remove('is-success', 'is-error');
  }, 5000);
}
