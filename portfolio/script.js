/* ==========================================================================
   INDHU B. — PERSONAL PORTFOLIO JAVASCRIPT
   Vanilla JS | Zero External Frameworks
   ========================================================================== */

(function () {
  'use strict';

  /* ------------------------------------------------------------------------
   * 1. PROJECT DATA FOR INTERACTIVE MODAL
   *    EDITABLE: Update repoUrl / demoUrl when your project links are live.
   * ------------------------------------------------------------------------ */
  const PROJECTS = {
    'permission-system': {
      title: 'Smart College Permission System',
      category: 'Academic System Concept',
      description:
        'A digital permission management workflow designed to replace slow, manual paper slips in college. Students can submit leave or on-duty requests digitally while faculty review and track request statuses clearly.',
      highlights: [
        'Structured request submission for leave, on-duty, and event permissions.',
        'Clear status tracking workflow (Pending, Approved, Rejected).',
        'Designed to save time for students, mentors, and department staff.',
        'Planned with a clean, mobile-friendly student interface.'
      ],
      tech: ['HTML5', 'CSS3', 'JavaScript', 'Workflow Design'],
      repoUrl: '', // Add GitHub repository URL when ready
      demoUrl: ''  // Add live demo URL when ready
    },
    'medicine-reminder': {
      title: 'Smart Medicine Reminder Application',
      category: 'Utility Application',
      description:
        'A helpful reminder application built around improving daily medication adherence. It focuses on organizing dosage schedules clearly so users do not miss important doses.',
      highlights: [
        'Daily medicine schedule planning with clear time slots.',
        'Reminder notification workflow concept to prevent missed doses.',
        'Simple, readable layout suitable for users of all age groups.',
        'Opportunity to extend with Python/Java backend scheduling logic.'
      ],
      tech: ['Java / Python', 'Scheduling Logic', 'UI Design'],
      repoUrl: '', // Add GitHub repository URL when ready
      demoUrl: ''  // Add live demo URL when ready
    },
    'portfolio-website': {
      title: 'Personal Portfolio Website',
      category: 'Live Web Project',
      description:
        'My personal developer portfolio website created from scratch using only HTML5, CSS3, and Vanilla JavaScript. It highlights my academic profile, core languages, projects, and contact details with a responsive light/dark interface.',
      highlights: [
        'Built with zero frameworks — clean semantic HTML5, CSS3, and Vanilla JS.',
        'Light & dark theme toggle persisted via localStorage.',
        'Responsive navigation, active section highlighting, and scroll reveal animations.',
        'Client-side contact form validation with direct mailto fallback.'
      ],
      tech: ['HTML5', 'CSS3', 'Vanilla JavaScript', 'GitHub Pages'],
      repoUrl: 'https://github.com/indhu-123-c/indhu-portfolio',
      demoUrl: 'https://indhu-123-c.github.io/indhu-portfolio/'
    }
  };

  /* ------------------------------------------------------------------------
   * 2. THEME TOGGLE (LIGHT / DARK)
   * ------------------------------------------------------------------------ */
  const htmlEl = document.documentElement;
  const themeToggle = document.getElementById('theme-toggle');
  const THEME_STORAGE_KEY = 'indhu-portfolio-theme';

  function getPreferredTheme() {
    const saved = localStorage.getItem(THEME_STORAGE_KEY);
    if (saved === 'light' || saved === 'dark') {
      return saved;
    }
    return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches
      ? 'dark'
      : 'light';
  }

  function applyTheme(theme) {
    htmlEl.setAttribute('data-theme', theme);
    if (themeToggle) {
      const nextTheme = theme === 'dark' ? 'light' : 'dark';
      themeToggle.setAttribute('aria-label', `Switch to ${nextTheme} theme`);
      themeToggle.setAttribute('title', `Switch to ${nextTheme} theme`);
    }
  }

  applyTheme(getPreferredTheme());

  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      const current = htmlEl.getAttribute('data-theme') || 'light';
      const next = current === 'dark' ? 'light' : 'dark';
      applyTheme(next);
      localStorage.setItem(THEME_STORAGE_KEY, next);
    });
  }

  /* ------------------------------------------------------------------------
   * 3. RESPONSIVE MOBILE NAVIGATION
   * ------------------------------------------------------------------------ */
  const navToggle = document.getElementById('nav-toggle');
  const navLinks = document.getElementById('nav-links');
  const header = document.getElementById('site-header');

  function setMenuOpen(isOpen) {
    if (!navToggle || !navLinks) return;
    navLinks.classList.toggle('open', isOpen);
    navToggle.setAttribute('aria-expanded', String(isOpen));
    navToggle.setAttribute('aria-label', isOpen ? 'Close navigation menu' : 'Open navigation menu');
  }

  if (navToggle && navLinks) {
    navToggle.addEventListener('click', () => {
      const isOpen = navLinks.classList.contains('open');
      setMenuOpen(!isOpen);
    });

    navLinks.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => setMenuOpen(false));
    });

    document.addEventListener('click', (event) => {
      if (
        navLinks.classList.contains('open') &&
        !navLinks.contains(event.target) &&
        !navToggle.contains(event.target)
      ) {
        setMenuOpen(false);
      }
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && navLinks.classList.contains('open')) {
        setMenuOpen(false);
        navToggle.focus();
      }
    });
  }

  /* ------------------------------------------------------------------------
   * 4. HEADER SHADOW, ACTIVE NAV HIGHLIGHTING & BACK TO TOP
   * ------------------------------------------------------------------------ */
  const sections = document.querySelectorAll('main section[id]');
  const navLinkItems = document.querySelectorAll('.nav-link');
  const backToTopBtn = document.getElementById('back-to-top');

  function updateOnScroll() {
    const scrollY = window.scrollY;

    if (header) {
      header.classList.toggle('scrolled', scrollY > 12);
    }

    if (backToTopBtn) {
      backToTopBtn.classList.toggle('visible', scrollY > 420);
    }

    // Active nav link highlighting based on viewport position
    let currentSectionId = 'home';
    sections.forEach((section) => {
      const sectionTop = section.offsetTop - 130;
      if (scrollY >= sectionTop) {
        currentSectionId = section.getAttribute('id');
      }
    });

    navLinkItems.forEach((link) => {
      const href = link.getAttribute('href');
      link.classList.toggle('active', href === `#${currentSectionId}`);
    });
  }

  window.addEventListener('scroll', updateOnScroll, { passive: true });
  updateOnScroll();

  if (backToTopBtn) {
    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* ------------------------------------------------------------------------
   * 5. SCROLL REVEAL ANIMATIONS
   * ------------------------------------------------------------------------ */
  const revealElements = document.querySelectorAll('.reveal');
  const prefersReducedMotion =
    window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (prefersReducedMotion || !('IntersectionObserver' in window)) {
    revealElements.forEach((el) => el.classList.add('is-visible'));
  } else {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -36px 0px' }
    );

    revealElements.forEach((el) => revealObserver.observe(el));
  }

  /* ------------------------------------------------------------------------
   * 6. PROJECT FILTERING & INTERACTIVE MODAL
   * ------------------------------------------------------------------------ */
  const projectFilterBtns = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');

  projectFilterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.getAttribute('data-filter');

      projectFilterBtns.forEach((b) => {
        const isActive = b === btn;
        b.classList.toggle('active', isActive);
        b.setAttribute('aria-selected', String(isActive));
      });

      projectCards.forEach((card) => {
        const category = card.getAttribute('data-category');
        const matches = filter === 'all' || category === filter;
        card.classList.toggle('is-hidden', !matches);
      });
    });
  });

  // Modal controls
  const modal = document.getElementById('project-modal');
  const modalClose = document.getElementById('modal-close');
  const modalCategory = document.getElementById('modal-category');
  const modalTitle = document.getElementById('modal-title');
  const modalDesc = document.getElementById('modal-desc');
  const modalHighlights = document.getElementById('modal-highlights');
  const modalTech = document.getElementById('modal-tech');
  const modalActions = document.getElementById('modal-actions');
  let lastFocusedTrigger = null;

  function openProjectModal(projectId, triggerEl) {
    const project = PROJECTS[projectId];
    if (!project || !modal) return;

    lastFocusedTrigger = triggerEl || null;
    modalCategory.textContent = project.category;
    modalTitle.textContent = project.title;
    modalDesc.textContent = project.description;

    modalHighlights.innerHTML = '';
    project.highlights.forEach((item) => {
      const li = document.createElement('li');
      li.textContent = item;
      modalHighlights.appendChild(li);
    });

    modalTech.innerHTML = '';
    project.tech.forEach((techName) => {
      const li = document.createElement('li');
      li.textContent = techName;
      modalTech.appendChild(li);
    });

    modalActions.innerHTML = '';
    if (project.repoUrl) {
      const repoLink = document.createElement('a');
      repoLink.href = project.repoUrl;
      repoLink.target = '_blank';
      repoLink.rel = 'noopener noreferrer';
      repoLink.className = 'btn btn-primary btn-sm';
      repoLink.textContent = 'View GitHub Repository';
      modalActions.appendChild(repoLink);
    } else {
      const repoNote = document.createElement('span');
      repoNote.className = 'placeholder-link';
      repoNote.textContent = 'GitHub repository link coming soon';
      modalActions.appendChild(repoNote);
    }

    if (project.demoUrl) {
      const demoLink = document.createElement('a');
      demoLink.href = project.demoUrl;
      demoLink.target = '_blank';
      demoLink.rel = 'noopener noreferrer';
      demoLink.className = 'btn btn-outline btn-sm';
      demoLink.textContent = 'Open Live Demo';
      modalActions.appendChild(demoLink);
    } else {
      const demoNote = document.createElement('span');
      demoNote.className = 'placeholder-link';
      demoNote.textContent = 'Live demo link coming soon';
      modalActions.appendChild(demoNote);
    }

    modal.hidden = false;
    document.body.style.overflow = 'hidden';
    modalClose.focus();
  }

  function closeProjectModal() {
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    document.body.style.overflow = '';
    if (lastFocusedTrigger) {
      lastFocusedTrigger.focus();
    }
  }

  document.querySelectorAll('.view-details-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.getAttribute('data-project-id');
      openProjectModal(id, btn);
    });
  });

  if (modalClose) {
    modalClose.addEventListener('click', closeProjectModal);
  }

  if (modal) {
    modal.addEventListener('click', (event) => {
      if (event.target === modal) {
        closeProjectModal();
      }
    });
  }

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && modal && !modal.hidden) {
      closeProjectModal();
    }
  });

  /* ------------------------------------------------------------------------
   * 7. CERTIFICATIONS & ACHIEVEMENTS FILTERING
   * ------------------------------------------------------------------------ */
  const certFilterBtns = document.querySelectorAll('.cert-filter-btn');
  const certCards = document.querySelectorAll('.cert-card');

  certFilterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.getAttribute('data-cert-filter');

      certFilterBtns.forEach((b) => {
        const isActive = b === btn;
        b.classList.toggle('active', isActive);
        b.setAttribute('aria-selected', String(isActive));
      });

      certCards.forEach((card) => {
        const type = card.getAttribute('data-cert-type');
        const matches = filter === 'all' || type === filter;
        card.classList.toggle('is-hidden', !matches);
      });
    });
  });

  /* ------------------------------------------------------------------------
   * 8. CONTACT FORM VALIDATION (Honest Client-Side Validation + Mailto)
   * ------------------------------------------------------------------------ */
  const contactForm = document.getElementById('contact-form');
  const formFeedback = document.getElementById('form-feedback');

  const fields = {
    fullName: {
      input: document.getElementById('full-name'),
      error: document.getElementById('full-name-error'),
      validate(value) {
        if (!value.trim()) return 'Please enter your full name.';
        if (value.trim().length < 2) return 'Name must be at least 2 characters long.';
        return '';
      }
    },
    emailAddress: {
      input: document.getElementById('email-address'),
      error: document.getElementById('email-address-error'),
      validate(value) {
        if (!value.trim()) return 'Please enter your email address.';
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
        if (!emailRegex.test(value.trim())) return 'Please enter a valid email address.';
        return '';
      }
    },
    subject: {
      input: document.getElementById('subject'),
      error: document.getElementById('subject-error'),
      validate(value) {
        if (!value.trim()) return 'Please enter a subject.';
        if (value.trim().length < 3) return 'Subject must be at least 3 characters long.';
        return '';
      }
    },
    message: {
      input: document.getElementById('message'),
      error: document.getElementById('message-error'),
      validate(value) {
        if (!value.trim()) return 'Please enter your message.';
        if (value.trim().length < 10) return 'Message must be at least 10 characters long.';
        return '';
      }
    }
  };

  function validateField(key) {
    const field = fields[key];
    if (!field || !field.input || !field.error) return true;
    const errorMsg = field.validate(field.input.value);
    const group = field.input.closest('.form-group');
    field.error.textContent = errorMsg;
    if (group) {
      group.classList.toggle('invalid', Boolean(errorMsg));
    }
    return !errorMsg;
  }

  Object.keys(fields).forEach((key) => {
    const field = fields[key];
    if (field.input) {
      field.input.addEventListener('blur', () => validateField(key));
      field.input.addEventListener('input', () => {
        if (field.input.closest('.form-group')?.classList.contains('invalid')) {
          validateField(key);
        }
      });
    }
  });

  if (contactForm && formFeedback) {
    contactForm.addEventListener('submit', (event) => {
      event.preventDefault();

      const results = Object.keys(fields).map((key) => validateField(key));
      const allValid = results.every(Boolean);

      if (!allValid) {
        formFeedback.hidden = false;
        formFeedback.className = 'form-feedback error';
        formFeedback.textContent = 'Please fix the highlighted fields before continuing.';
        const firstInvalid = contactForm.querySelector('.form-group.invalid input, .form-group.invalid textarea');
        if (firstInvalid) firstInvalid.focus();
        return;
      }

      const name = fields.fullName.input.value.trim();
      const email = fields.emailAddress.input.value.trim();
      const subject = fields.subject.input.value.trim();
      const message = fields.message.input.value.trim();

      const mailtoSubject = encodeURIComponent(`[Portfolio Contact] ${subject}`);
      const mailtoBody = encodeURIComponent(
        `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`
      );
      const mailtoHref = `mailto:indhub568@gmail.com?subject=${mailtoSubject}&body=${mailtoBody}`;

      formFeedback.hidden = false;
      formFeedback.className = 'form-feedback success';
      formFeedback.innerHTML = '';

      const msgPara = document.createElement('p');
      msgPara.textContent =
        'Form validated successfully! Because this is a static site with no backend email service configured, your message has not been sent automatically.';
      formFeedback.appendChild(msgPara);

      const ctaWrap = document.createElement('div');
      ctaWrap.className = 'mailto-cta';

      const mailtoBtn = document.createElement('a');
      mailtoBtn.href = mailtoHref;
      mailtoBtn.className = 'btn btn-primary btn-sm';
      mailtoBtn.textContent = 'Open in Email App to Send';
      ctaWrap.appendChild(mailtoBtn);

      formFeedback.appendChild(ctaWrap);
    });
  }

  /* ------------------------------------------------------------------------
   * 9. DYNAMIC FOOTER YEAR
   * ------------------------------------------------------------------------ */
  const yearSpan = document.getElementById('current-year');
  if (yearSpan) {
    yearSpan.textContent = String(new Date().getFullYear());
  }
})();
