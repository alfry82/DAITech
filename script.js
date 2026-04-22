/*
  DAITech showcase website interactions:
  - Mobile menu toggle
  - Scroll reveal animation
  - Contact form validation
  - Dynamic footer year
*/

// Mobile navigation toggle
const menuToggle = document.getElementById('menuToggle');
const mainMenu = document.getElementById('mainMenu');

if (menuToggle && mainMenu) {
  menuToggle.addEventListener('click', () => {
    const isOpen = mainMenu.classList.toggle('open');
    menuToggle.setAttribute('aria-expanded', String(isOpen));
  });

  // Close menu when clicking a navigation link on mobile
  mainMenu.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      mainMenu.classList.remove('open');
      menuToggle.setAttribute('aria-expanded', 'false');
    });
  });
}

// Subtle section reveal on scroll
const revealElements = document.querySelectorAll('.reveal');

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.15 }
);

revealElements.forEach((element) => revealObserver.observe(element));

// Footer current year
const yearElement = document.getElementById('currentYear');
if (yearElement) {
  yearElement.textContent = new Date().getFullYear();
}

// Contact form validation
const contactForm = document.getElementById('contactForm');

if (contactForm) {
  const fields = {
    name: {
      element: document.getElementById('name'),
      error: document.getElementById('nameError'),
      validator: (value) => value.trim().length >= 2,
      message: 'Inserisci un nome valido (almeno 2 caratteri).',
    },
    email: {
      element: document.getElementById('email'),
      error: document.getElementById('emailError'),
      validator: (value) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value),
      message: 'Inserisci un indirizzo email valido.',
    },
    message: {
      element: document.getElementById('message'),
      error: document.getElementById('messageError'),
      validator: (value) => value.trim().length >= 10,
      message: 'Il messaggio deve contenere almeno 10 caratteri.',
    },
  };

  const formFeedback = document.getElementById('formFeedback');

  function validateField(fieldConfig) {
    const value = fieldConfig.element.value;
    const isValid = fieldConfig.validator(value);
    fieldConfig.error.textContent = isValid ? '' : fieldConfig.message;
    return isValid;
  }

  Object.values(fields).forEach((fieldConfig) => {
    fieldConfig.element.addEventListener('input', () => validateField(fieldConfig));
  });

  contactForm.addEventListener('submit', (event) => {
    event.preventDefault();

    const validity = Object.values(fields).map((fieldConfig) => validateField(fieldConfig));
    const isFormValid = validity.every(Boolean);

    if (!isFormValid) {
      formFeedback.textContent = 'Controlla i campi evidenziati e riprova.';
      return;
    }

    // Simulated submit success for static showcase website
    formFeedback.textContent = 'Messaggio inviato con successo! Ti ricontatteremo presto.';
    contactForm.reset();
  });
}
