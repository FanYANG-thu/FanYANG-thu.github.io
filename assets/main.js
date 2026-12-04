/* ==========================================================================
   Fan Yang — Academic homepage
   Minimal progressive enhancement for navigation and section highlighting.
   ========================================================================== */

(() => {
  "use strict";

  const header = document.querySelector(".site-header");
  const nav = document.querySelector(".site-nav");
  const navToggle = document.querySelector(".nav-toggle");
  const navToggleLabel = document.querySelector(".nav-toggle-label");
  const navLinks = [...document.querySelectorAll(".nav-link")];
  const spySections = [...document.querySelectorAll("[data-spy]")];

  /* Section highlighting --------------------------------------------------- */

  let scrollTicking = false;

  const setActiveLink = () => {
    if (!header || !spySections.length) return;

    const readingLine = header.offsetHeight + window.innerHeight * 0.22;
    let activeSection = spySections[0];

    spySections.forEach((section) => {
      const rect = section.getBoundingClientRect();
      if (rect.top <= readingLine && rect.bottom > readingLine) {
        activeSection = section;
      }
    });

    navLinks.forEach((link) => {
      const isActive = link.getAttribute("href") === `#${activeSection.id}`;
      if (isActive) {
        link.setAttribute("aria-current", "true");
      } else {
        link.removeAttribute("aria-current");
      }
    });
  };

  const requestScrollUpdate = () => {
    if (!scrollTicking) {
      scrollTicking = true;
      window.requestAnimationFrame(() => {
        setActiveLink();
        scrollTicking = false;
      });
    }
  };

  setActiveLink();
  window.addEventListener("scroll", requestScrollUpdate, { passive: true });
  window.addEventListener("resize", requestScrollUpdate, { passive: true });

  /* Mobile navigation ------------------------------------------------------ */

  const closeMenu = ({ restoreFocus = false } = {}) => {
    if (!nav || !navToggle) return;
    nav.classList.remove("is-open");
    navToggle.setAttribute("aria-expanded", "false");
    if (navToggleLabel) navToggleLabel.textContent = "Menu";
    if (restoreFocus) navToggle.focus();
  };

  const openMenu = () => {
    if (!nav || !navToggle) return;
    nav.classList.add("is-open");
    navToggle.setAttribute("aria-expanded", "true");
    if (navToggleLabel) navToggleLabel.textContent = "Close";
  };

  navToggle?.addEventListener("click", () => {
    const isOpen = navToggle.getAttribute("aria-expanded") === "true";
    if (isOpen) {
      closeMenu();
    } else {
      openMenu();
    }
  });

  navLinks.forEach((link) => {
    link.addEventListener("click", () => closeMenu());
  });

  document.addEventListener("keydown", (event) => {
    if (
      event.key === "Escape" &&
      navToggle?.getAttribute("aria-expanded") === "true"
    ) {
      closeMenu({ restoreFocus: true });
    }
  });

  document.addEventListener("click", (event) => {
    if (
      navToggle?.getAttribute("aria-expanded") === "true" &&
      !header?.contains(event.target)
    ) {
      closeMenu();
    }
  });

  window.matchMedia("(min-width: 841px)").addEventListener("change", (event) => {
    if (event.matches) closeMenu();
  });

  /* Footer year ------------------------------------------------------------ */

  const yearElement = document.querySelector("#current-year");
  if (yearElement) yearElement.textContent = String(new Date().getFullYear());

  /* Recalculate the active section after fonts settle --------------------- */

  if (document.fonts?.ready) {
    document.fonts.ready.then(requestScrollUpdate);
  }
})();
