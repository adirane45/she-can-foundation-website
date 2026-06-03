const componentTargets = document.querySelectorAll('[data-include]');
const openModalButtons = document.querySelectorAll('[data-open-modal]');
const modal = document.querySelector('[data-modal]');
const closeModalTriggers = document.querySelectorAll('[data-close-modal]');
const volunteerForm = document.getElementById('volunteer-form');
const emailInput = document.getElementById('email');
const focusableModalSelector = 'button, input, a, textarea, select, [tabindex]:not([tabindex="-1"])';
const revealElements = document.querySelectorAll('.section-reveal');
let previousFocus = null;
let menuToggle = null;
let siteNav = null;

async function loadComponent(target) {
  const name = target.dataset.include;
  const response = await fetch(`components/${name}.html`);
  if (!response.ok) {
    throw new Error(`Failed to load component: ${name}`);
  }

  target.outerHTML = await response.text();
}

function setActiveNavLink() {
  const page = document.body.dataset.page;
  document.querySelectorAll('[data-nav-link]').forEach((link) => {
    const isActive = link.dataset.navLink === page;
    link.setAttribute('aria-current', isActive ? 'page' : 'false');
    link.classList.toggle('is-active', isActive);
  });
}

function openModal() {
  if (!modal) {
    return;
  }

  previousFocus = document.activeElement;
  modal.hidden = false;
  document.body.style.overflow = 'hidden';
  window.setTimeout(() => emailInput?.focus(), 0);
}

function closeModal() {
  if (!modal) {
    return;
  }

  modal.hidden = true;
  document.body.style.overflow = '';
  previousFocus?.focus?.();
}

function handleBackdropClick(event) {
  if (event.target?.hasAttribute?.('data-close-modal') || event.target === modal) {
    closeModal();
  }
}

function initInteractions() {
  menuToggle = document.querySelector('[data-menu-toggle]');
  siteNav = document.querySelector('[data-site-nav]');

  openModalButtons.forEach((button) => button.addEventListener('click', openModal));
  closeModalTriggers.forEach((trigger) => trigger.addEventListener('click', closeModal));
  modal?.addEventListener('click', handleBackdropClick);

  volunteerForm?.addEventListener('submit', (event) => {
    event.preventDefault();
    alert('Thank you for joining She Can Foundation! We will contact you soon.');
    volunteerForm.reset();
    closeModal();
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && modal && !modal.hidden) {
      closeModal();
    }

    if (event.key !== 'Tab' || !modal || modal.hidden) {
      return;
    }

    const focusableElements = Array.from(modal.querySelectorAll(focusableModalSelector)).filter(
      (element) => !element.hasAttribute('disabled') && element.offsetParent !== null
    );

    if (focusableElements.length === 0) {
      return;
    }

    const firstFocusable = focusableElements[0];
    const lastFocusable = focusableElements[focusableElements.length - 1];

    if (event.shiftKey && document.activeElement === firstFocusable) {
      event.preventDefault();
      lastFocusable.focus();
    } else if (!event.shiftKey && document.activeElement === lastFocusable) {
      event.preventDefault();
      firstFocusable.focus();
    }
  });

  menuToggle?.addEventListener('click', () => {
    const isExpanded = menuToggle.getAttribute('aria-expanded') === 'true';
    menuToggle.setAttribute('aria-expanded', String(!isExpanded));
    siteNav?.classList.toggle('is-open', !isExpanded);
  });

  siteNav?.addEventListener('click', (event) => {
    if (event.target instanceof HTMLAnchorElement && window.innerWidth < 768) {
      menuToggle?.setAttribute('aria-expanded', 'false');
      siteNav.classList.remove('is-open');
    }
  });

  window.addEventListener('resize', () => {
    if (window.innerWidth >= 768) {
      menuToggle?.setAttribute('aria-expanded', 'false');
      siteNav?.classList.remove('is-open');
    }
  });
}

function initScrollReveal() {
  if (!('IntersectionObserver' in window)) {
    revealElements.forEach((element) => element.classList.add('is-visible'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries, observerInstance) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observerInstance.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.15,
      rootMargin: '0px 0px -40px 0px'
    }
  );

  revealElements.forEach((element) => observer.observe(element));
}

async function bootstrap() {
  await Promise.all(
    Array.from(componentTargets).map(async (target) => {
      try {
        await loadComponent(target);
      } catch (error) {
        console.error(error);
      }
    })
  );

  setActiveNavLink();
  initInteractions();
  initScrollReveal();
}

bootstrap();
