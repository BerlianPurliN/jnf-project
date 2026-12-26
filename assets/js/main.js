"use strict";

(() => {
  const config =
    typeof SITE_CONFIG !== "undefined"
      ? SITE_CONFIG
      : {
          firmName: "Firma Hukum Nusantara & Rekan",
          waNumber: "6285730560388",
          defaultWaMessage:
            "Halo Firma Hukum Nusantara & Rekan, saya ingin menanyakan informasi layanan konsultasi awal.",
          officeEmail: "halo@nusantarahukum-contoh.id",
          officePhoneDisplay: "+62 812-3456-7890",
        };

  function initStickyHeader() {
    const header = document.querySelector(".site-header");
    if (!header) return;

    const updateScrollState = () => {
      header.classList.toggle("is-scrolled", window.scrollY > 8);
    };

    updateScrollState();
    window.addEventListener("scroll", updateScrollState, { passive: true });
  }

  function initConfigBindings() {
    const defaultWaUrl =
      "https://wa.me/" +
      config.waNumber +
      "?text=" +
      encodeURIComponent(config.defaultWaMessage);

    const waLinks = document.querySelectorAll('[data-wa-link="default"]');
    waLinks.forEach((link) => {
      link.setAttribute("href", defaultWaUrl);
    });

    const phoneLinks = document.querySelectorAll("[data-config-phone]");
    phoneLinks.forEach((link) => {
      link.textContent = config.officePhoneDisplay;
      link.setAttribute("href", "tel:+" + config.waNumber);
    });

    const emailLinks = document.querySelectorAll("[data-config-email]");
    emailLinks.forEach((link) => {
      link.textContent = config.officeEmail;
      link.setAttribute("href", "mailto:" + config.officeEmail);
    });
  }

  function initMobileDrawer() {
    const toggleBtn = document.getElementById("nav-toggle");
    const drawer = document.getElementById("mobile-drawer");
    if (!toggleBtn || !drawer) return;

    const iconMenu = toggleBtn.querySelector(".icon-menu");
    const iconClose = toggleBtn.querySelector(".icon-close");
    const drawerLinks = drawer.querySelectorAll("a");
    const desktopQuery = window.matchMedia("(min-width: 1024px)");

    const setDrawerOpen = (isOpen, restoreFocus) => {
      toggleBtn.setAttribute("aria-expanded", isOpen ? "true" : "false");
      toggleBtn.setAttribute(
        "aria-label",
        isOpen ? "Tutup menu navigasi" : "Buka menu navigasi",
      );
      drawer.hidden = !isOpen;

      if (iconMenu && iconClose) {
        iconMenu.hidden = isOpen;
        iconClose.hidden = !isOpen;
      }

      document.body.style.overflow = isOpen ? "hidden" : "";

      if (!isOpen && restoreFocus) {
        toggleBtn.focus();
      }
    };

    toggleBtn.addEventListener("click", () => {
      const isCurrentlyOpen =
        toggleBtn.getAttribute("aria-expanded") === "true";
      setDrawerOpen(!isCurrentlyOpen, false);
    });

    drawerLinks.forEach((link) => {
      link.addEventListener("click", () => {
        setDrawerOpen(false, false);
      });
    });

    document.addEventListener("keydown", (event) => {
      if (
        event.key === "Escape" &&
        toggleBtn.getAttribute("aria-expanded") === "true"
      ) {
        setDrawerOpen(false, true);
      }
    });

    const handleDesktopChange = (event) => {
      if (event.matches && toggleBtn.getAttribute("aria-expanded") === "true") {
        setDrawerOpen(false, false);
      }
    };

    if (typeof desktopQuery.addEventListener === "function") {
      desktopQuery.addEventListener("change", handleDesktopChange);
    } else {
      window.addEventListener("resize", () => {
        if (
          window.innerWidth >= 1024 &&
          toggleBtn.getAttribute("aria-expanded") === "true"
        ) {
          setDrawerOpen(false, false);
        }
      });
    }
  }

  function initFaqAccordion() {
    const triggers = Array.from(document.querySelectorAll(".faq-trigger"));
    if (!triggers.length) return;

    triggers.forEach((trigger, index) => {
      const panelId = trigger.getAttribute("aria-controls");
      const panel = panelId ? document.getElementById(panelId) : null;
      if (!panel) return;

      trigger.addEventListener("click", () => {
        const isExpanded = trigger.getAttribute("aria-expanded") === "true";
        trigger.setAttribute("aria-expanded", isExpanded ? "false" : "true");
        panel.hidden = isExpanded;
      });

      trigger.addEventListener("keydown", (event) => {
        let nextIndex = null;

        if (event.key === "ArrowDown") {
          nextIndex = (index + 1) % triggers.length;
        } else if (event.key === "ArrowUp") {
          nextIndex = (index - 1 + triggers.length) % triggers.length;
        } else if (event.key === "Home") {
          nextIndex = 0;
        } else if (event.key === "End") {
          nextIndex = triggers.length - 1;
        }

        if (nextIndex !== null) {
          event.preventDefault();
          triggers[nextIndex].focus();
        }
      });
    });
  }

  function initLawyerModal() {
    const modal = document.getElementById("lawyer-modal");
    const closeBtn = document.getElementById("modal-lawyer-close");
    const openButtons = document.querySelectorAll(".js-open-lawyer-modal");
    if (!modal || !closeBtn || !openButtons.length) return;

    const photoEl = document.getElementById("modal-lawyer-photo");
    const nameEl = document.getElementById("modal-lawyer-name");
    const roleEl = document.getElementById("modal-lawyer-role");
    const focusEl = document.getElementById("modal-lawyer-focus");
    const educationEl = document.getElementById("modal-lawyer-education");
    const experienceEl = document.getElementById("modal-lawyer-experience");
    const bioEl = document.getElementById("modal-lawyer-bio");

    let lastTriggerEl = null;

    const getFocusableElements = () =>
      Array.from(
        modal.querySelectorAll(
          'button:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])',
        ),
      );

    const openModal = (trigger) => {
      lastTriggerEl = trigger;

      if (photoEl) {
        photoEl.setAttribute("src", trigger.dataset.photo || "");
        photoEl.setAttribute("alt", trigger.dataset.alt || "");
      }
      if (nameEl) nameEl.textContent = trigger.dataset.name || "";
      if (roleEl) roleEl.textContent = trigger.dataset.role || "";
      if (focusEl) focusEl.textContent = trigger.dataset.focus || "";
      if (educationEl)
        educationEl.textContent = trigger.dataset.education || "";
      if (experienceEl)
        experienceEl.textContent = trigger.dataset.experience || "";
      if (bioEl) bioEl.textContent = trigger.dataset.bio || "";

      modal.hidden = false;
      document.body.style.overflow = "hidden";
      closeBtn.focus();
    };

    const closeModal = () => {
      if (modal.hidden) return;
      modal.hidden = true;
      document.body.style.overflow = "";

      if (lastTriggerEl && typeof lastTriggerEl.focus === "function") {
        lastTriggerEl.focus();
      }
      lastTriggerEl = null;
    };

    openButtons.forEach((button) => {
      button.addEventListener("click", () => openModal(button));
    });

    closeBtn.addEventListener("click", closeModal);

    modal.addEventListener("click", (event) => {
      if (event.target === modal) {
        closeModal();
      }
    });

    document.addEventListener("keydown", (event) => {
      if (modal.hidden) return;

      if (event.key === "Escape") {
        closeModal();
        return;
      }

      if (event.key === "Tab") {
        const focusable = getFocusableElements();
        if (!focusable.length) return;
        const firstEl = focusable[0];
        const lastEl = focusable[focusable.length - 1];

        if (event.shiftKey && document.activeElement === firstEl) {
          event.preventDefault();
          lastEl.focus();
        } else if (!event.shiftKey && document.activeElement === lastEl) {
          event.preventDefault();
          firstEl.focus();
        }
      }
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    initStickyHeader();
    initConfigBindings();
    initMobileDrawer();
    initFaqAccordion();
    initLawyerModal();
  });
})();
