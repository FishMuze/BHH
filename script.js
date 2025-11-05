// Mobile nav toggle
const navToggleButton = document.querySelector('.nav-toggle');
const navMenu = document.querySelector('#nav-menu');
if (navToggleButton && navMenu) {
  navToggleButton.addEventListener('click', () => {
    const isOpen = navMenu.classList.toggle('open');
    navToggleButton.setAttribute('aria-expanded', String(isOpen));
  });
}

// Footer year
const yearSpan = document.querySelector('#year');
if (yearSpan) {
  yearSpan.textContent = String(new Date().getFullYear());
}

// Simple contact form handling (client-side)
const contactForm = document.querySelector('#contact-form');
const formStatus = document.querySelector('.form-status');
if (contactForm && formStatus) {
  contactForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const formData = new FormData(contactForm);
    const name = (formData.get('name') || '').toString().trim();
    const email = (formData.get('email') || '').toString().trim();
    const message = (formData.get('message') || '').toString().trim();

    if (!name || !email || !message) {
      formStatus.textContent = 'Please fill out all fields.';
      return;
    }

    formStatus.textContent = 'Sending...';

    // Simulate async submit
    setTimeout(() => {
      formStatus.textContent = 'Thanks! Your message has been sent (demo).';
      contactForm.reset();
    }, 700);
  });
}

// Newsletter form handling
const newsletterForm = document.querySelector('#newsletter-form');
const newsletterStatus = document.querySelector('.newsletter-status');
if (newsletterForm && newsletterStatus) {
  newsletterForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const emailInput = newsletterForm.querySelector('#newsletter-email');
    const consent = newsletterForm.querySelector('#newsletter-consent');
    const email = (emailInput?.value || '').trim();
    if (!email || !consent?.checked) {
      newsletterStatus.textContent = 'Enter email and accept subscription consent.';
      return;
    }
    newsletterStatus.textContent = 'Subscribing...';
    setTimeout(() => {
      newsletterStatus.textContent = 'You are subscribed (demo).';
      newsletterForm.reset();
    }, 700);
  });
}

// Sticky overlapping cards scroll logic (reusable for multiple sections)
function initStickyCardsForSection(sectionSelector) {
  const section = document.querySelector(sectionSelector);
  if (!section) return;
  const leftItems = Array.from(section.querySelectorAll('.overlap-left .overlap-item'));
  const cards = Array.from(section.querySelectorAll('.o-card'));
  if (!cards.length) return;

  cards.forEach((card, i) => { card.style.zIndex = String(10 + i); });

  const activate = (idx) => {
    cards.forEach((c, i) => {
      c.classList.toggle('active', i === idx);
      c.classList.toggle('past', i < idx);
      c.style.zIndex = String(10 + i + (i === idx ? 100 : 0));
    });
  };

  if (leftItems.length) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const idx = leftItems.indexOf(entry.target);
          if (idx >= 0) activate(idx);
        }
      });
    }, { root: null, threshold: 0.55 });
    leftItems.forEach((el) => observer.observe(el));
  }
  activate(0);
}

initStickyCardsForSection('#sticky-cards');

// CyberVoyage-like replacing cards: reusable initializer
function initViewportSwap(sectionSelector) {
  const section = document.querySelector(sectionSelector);
  if (!section) return;
  const items = Array.from(section.querySelectorAll('.exp-left .exp-item'));
  const cards = Array.from(section.querySelectorAll('.exp-card'));
  if (!cards.length) return;

  cards.forEach((card, i) => {
    card.style.zIndex = String(10 + i);
    card.classList.toggle('active', i === 0);
  });

  const activate = (idx) => {
    cards.forEach((c, i) => {
      const isActive = i === idx;
      c.classList.toggle('active', isActive);
      c.style.zIndex = String(10 + i + (isActive ? 100 : 0));
    });
  };

  const targets = items.length ? items : cards;
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const idx = targets.indexOf(entry.target);
      if (idx >= 0) activate(idx);
    });
  }, { root: null, threshold: 0.6, rootMargin: '0px 0px -20%' });

  targets.forEach((el) => observer.observe(el));
}

initViewportSwap('#experience');
initViewportSwap('#solutions');


