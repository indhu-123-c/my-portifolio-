/* =========================================================
   INDHU B — PERSONAL PORTFOLIO JAVASCRIPT (VANILLA JS)
   Zero frameworks. Clean, modular DOM interactions.
   ========================================================= */

document.addEventListener("DOMContentLoaded", () => {
  initThemeToggle();
  initMobileMenu();
  initSmoothScrolling();
  initScrollSpy();
  initScrollReveal();
  initInteractiveProjects();
  initPlaceholderLinks();
  initContactForm();
  updateDynamicYear();
});

/* ---------------------------------------------------------
   1. DARK / LIGHT MODE TOGGLE
   --------------------------------------------------------- */
function initThemeToggle() {
  const root = document.documentElement;
  const toggleBtn = document.getElementById("theme-toggle");
  const storageKey = "indhu-portfolio-theme";

  try {
    const saved = localStorage.getItem(storageKey);
    if (saved === "dark" || saved === "light") {
      root.setAttribute("data-theme", saved);
    }
  } catch (err) {
    // Storage may be unavailable in restricted contexts
  }

  if (!toggleBtn) return;

  toggleBtn.addEventListener("click", () => {
    const current = root.getAttribute("data-theme") || "light";
    const next = current === "light" ? "dark" : "light";
    root.setAttribute("data-theme", next);

    try {
      localStorage.setItem(storageKey, next);
    } catch (err) {
      // Ignore storage error
    }

    showToast(`Switched to ${next === "dark" ? "Dark" : "Light"} Theme`);
  });
}

/* ---------------------------------------------------------
   2. RESPONSIVE MOBILE NAVIGATION
   --------------------------------------------------------- */
function initMobileMenu() {
  const hamburger = document.getElementById("hamburger");
  const navMenu = document.getElementById("nav-menu");
  const links = document.querySelectorAll(".nav-link");

  if (!hamburger || !navMenu) return;

  const closeMenu = () => {
    navMenu.classList.remove("open");
    hamburger.classList.remove("open");
    hamburger.setAttribute("aria-expanded", "false");
  };

  hamburger.addEventListener("click", () => {
    const open = navMenu.classList.toggle("open");
    hamburger.classList.toggle("open", open);
    hamburger.setAttribute("aria-expanded", String(open));
  });

  links.forEach((link) => link.addEventListener("click", closeMenu));

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeMenu();
  });
}

/* ---------------------------------------------------------
   3. SMOOTH SCROLLING & BACK-TO-TOP BUTTONS
   --------------------------------------------------------- */
function initSmoothScrolling() {
  const anchorLinks = document.querySelectorAll('a[href^="#"]');
  const topBtn = document.getElementById("back-to-top");
  const footerTopBtn = document.getElementById("footer-top-btn");

  anchorLinks.forEach((anchor) => {
    anchor.addEventListener("click", (event) => {
      const targetId = anchor.getAttribute("href");
      if (!targetId || targetId === "#") return;

      const target = document.querySelector(targetId);
      if (target) {
        event.preventDefault();
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    });
  });

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  if (topBtn) topBtn.addEventListener("click", scrollToTop);
  if (footerTopBtn) footerTopBtn.addEventListener("click", scrollToTop);
}

/* ---------------------------------------------------------
   4. ACTIVE NAVIGATION HIGHLIGHTING & HEADER/TOP VISIBILITY
   --------------------------------------------------------- */
function initScrollSpy() {
  const header = document.getElementById("site-header");
  const topBtn = document.getElementById("back-to-top");
  const sections = document.querySelectorAll("main section[id]");
  const navLinks = document.querySelectorAll(".nav-link");

  const updateOnScroll = () => {
    const y = window.scrollY;

    if (header) header.classList.toggle("scrolled", y > 20);
    if (topBtn) topBtn.classList.toggle("visible", y > 380);

    let activeId = "home";
    const offset = 135;

    sections.forEach((section) => {
      const top = section.offsetTop - offset;
      const height = section.offsetHeight;
      if (y >= top && y < top + height) {
        activeId = section.getAttribute("id");
      }
    });

    navLinks.forEach((link) => {
      link.classList.toggle("active", link.getAttribute("href") === `#${activeId}`);
    });
  };

  window.addEventListener("scroll", updateOnScroll, { passive: true });
  updateOnScroll();
}

/* ---------------------------------------------------------
   5. SCROLL REVEAL ANIMATIONS
   --------------------------------------------------------- */
function initScrollReveal() {
  const items = document.querySelectorAll(".reveal");

  if (!("IntersectionObserver" in window)) {
    items.forEach((el) => el.classList.add("visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -30px 0px" }
  );

  items.forEach((el) => observer.observe(el));
}

/* ---------------------------------------------------------
   6. INTERACTIVE PROJECT CARDS (FILTERING & DETAILS MODAL)
   --------------------------------------------------------- */
function initInteractiveProjects() {
  const filterButtons = document.querySelectorAll(".filter-btn");
  const projectCards = document.querySelectorAll(".project-card");
  const modal = document.getElementById("project-modal");
  const modalClose = document.getElementById("modal-close");
  const modalTitle = document.getElementById("modal-title");
  const modalBadge = document.getElementById("modal-tech-badge");
  const modalSummary = document.getElementById("modal-summary");
  const modalHighlights = document.getElementById("modal-highlights");

  // Category filter buttons
  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const category = btn.getAttribute("data-filter");

      filterButtons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");

      projectCards.forEach((card) => {
        const match = category === "all" || card.getAttribute("data-category") === category;
        card.classList.toggle("hidden-card", !match);
      });
    });
  });

  if (!modal) return;

  const closeModal = () => {
    modal.hidden = true;
    document.body.style.overflow = "";
  };

  // Open project details modal
  document.querySelectorAll(".project-details-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const card = btn.closest(".project-card");
      if (!card) return;

      modalTitle.textContent = card.getAttribute("data-title") || "";
      modalBadge.textContent = card.getAttribute("data-tech") || "Project Overview";
      modalSummary.textContent = card.getAttribute("data-summary") || "";

      const highlightsRaw = card.getAttribute("data-highlights") || "";
      modalHighlights.innerHTML = "";
      highlightsRaw.split("|").forEach((point) => {
        if (!point.trim()) return;
        const li = document.createElement("li");
        li.textContent = point.trim();
        modalHighlights.appendChild(li);
      });

      modal.hidden = false;
      document.body.style.overflow = "hidden";
    });
  });

  if (modalClose) modalClose.addEventListener("click", closeModal);

  modal.addEventListener("click", (event) => {
    if (event.target === modal) closeModal();
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !modal.hidden) closeModal();
  });
}

/* ---------------------------------------------------------
   7. PLACEHOLDER LINK HANDLER
   --------------------------------------------------------- */
function initPlaceholderLinks() {
  document.querySelectorAll('[data-placeholder="true"]').forEach((link) => {
    link.addEventListener("click", (event) => {
      event.preventDefault();
      const label = link.getAttribute("data-label") || "This link";
      showToast(`${label} is currently a placeholder. Add your URL in index.html when ready.`);
    });
  });
}

/* ---------------------------------------------------------
   8. CONTACT FORM VALIDATION (HONEST, NO FAKE SENDING)
   --------------------------------------------------------- */
function initContactForm() {
  const form = document.getElementById("contact-form");
  if (!form) return;

  const fullNameInput = document.getElementById("full-name");
  const emailInput = document.getElementById("email-address");
  const subjectInput = document.getElementById("subject");
  const messageInput = document.getElementById("message");

  const fullNameError = document.getElementById("full-name-error");
  const emailError = document.getElementById("email-address-error");
  const subjectError = document.getElementById("subject-error");
  const messageError = document.getElementById("message-error");
  const feedback = document.getElementById("form-feedback");

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  const setError = (input, errorEl, text) => {
    if (text) {
      input.classList.add("invalid");
      errorEl.textContent = text;
      return false;
    }
    input.classList.remove("invalid");
    errorEl.textContent = "";
    return true;
  };

  const validateFullName = () => {
    const val = fullNameInput.value.trim();
    if (!val) return setError(fullNameInput, fullNameError, "Please enter your full name.");
    if (val.length < 2) return setError(fullNameInput, fullNameError, "Full name must be at least 2 characters.");
    return setError(fullNameInput, fullNameError, "");
  };

  const validateEmail = () => {
    const val = emailInput.value.trim();
    if (!val) return setError(emailInput, emailError, "Please enter your email address.");
    if (!emailRegex.test(val)) return setError(emailInput, emailError, "Please enter a valid email address.");
    return setError(emailInput, emailError, "");
  };

  const validateSubject = () => {
    const val = subjectInput.value.trim();
    if (!val) return setError(subjectInput, subjectError, "Please enter a subject.");
    if (val.length < 3) return setError(subjectInput, subjectError, "Subject must be at least 3 characters.");
    return setError(subjectInput, subjectError, "");
  };

  const validateMessage = () => {
    const val = messageInput.value.trim();
    if (!val) return setError(messageInput, messageError, "Please enter a message.");
    if (val.length < 10) return setError(messageInput, messageError, "Message must be at least 10 characters.");
    return setError(messageInput, messageError, "");
  };

  fullNameInput.addEventListener("input", validateFullName);
  emailInput.addEventListener("input", validateEmail);
  subjectInput.addEventListener("input", validateSubject);
  messageInput.addEventListener("input", validateMessage);

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const ok =
      validateFullName() &
      validateEmail() &
      validateSubject() &
      validateMessage();

    if (!ok) {
      feedback.className = "form-feedback error";
      feedback.textContent = "Please correct the highlighted fields above before submitting.";
      return;
    }

    const name = fullNameInput.value.trim();
    const senderEmail = emailInput.value.trim();
    const subject = subjectInput.value.trim();
    const message = messageInput.value.trim();

    const mailtoBody = `From: ${name} (${senderEmail})\n\n${message}`;
    const mailtoUrl = `mailto:indhub568@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(mailtoBody)}`;

    feedback.className = "form-feedback info";
    feedback.innerHTML = "";

    const notice = document.createElement("p");
    notice.textContent =
      "All fields are valid! Because this is a static website without a backend server, your message was not sent automatically.";
    feedback.appendChild(notice);

    const actions = document.createElement("div");
    actions.className = "feedback-actions";

    const mailLink = document.createElement("a");
    mailLink.href = mailtoUrl;
    mailLink.className = "btn btn-sm btn-primary";
    mailLink.textContent = "Open in Email App to Send";
    actions.appendChild(mailLink);

    feedback.appendChild(actions);
    showToast("Form validated! Use the email button below to send via your mail app.");
  });
}

/* ---------------------------------------------------------
   9. TOAST & DYNAMIC FOOTER YEAR
   --------------------------------------------------------- */
let toastTimeout = null;

function showToast(message) {
  const toast = document.getElementById("toast");
  if (!toast) return;

  toast.textContent = message;
  toast.classList.add("show");

  clearTimeout(toastTimeout);
  toastTimeout = setTimeout(() => {
    toast.classList.remove("show");
  }, 3400);
}

function updateDynamicYear() {
  const yearEl = document.getElementById("current-year");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
}
