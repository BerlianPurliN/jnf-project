'use strict';

(() => {
  // Graceful fallback: tanpa Anime.js atau saat reduced motion, seluruh konten
  // tetap memakai state akhir dari HTML/CSS (tidak ada opacity: 0 permanen).
  if (typeof anime === 'undefined') return;
  if (
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  ) {
    return;
  }

  const MOTION = Object.freeze({
    hero: {
      duration: 920,
      easing: 'easeOutExpo',
      stagger: 100,
      translateY: 14
    },
    pageHeader: {
      duration: 720,
      easing: 'easeOutQuart',
      stagger: 80,
      translateY: 10
    },
    accentRule: {
      duration: 660,
      delay: 120,
      easing: 'easeOutQuart'
    },
    cards: {
      duration: 740,
      easing: 'easeOutQuart',
      stagger: 110,
      translateY: 12
    },
    countUp: {
      duration: 1600,
      easing: 'easeOutQuart'
    },
    micro: {
      duration: 280,
      easing: 'easeOutQuart',
      stagger: 70,
      translateY: 6
    }
  });

  const STAT_PATTERN = /^(\D*)(\d+)(\D*)$/;
  const activeMicro = new WeakSet();
  const settledGrids = new WeakSet();

  function clearMotionStyles(el) {
    if (!el) return;
    el.style.opacity = '';
    el.style.transform = '';
    el.style.willChange = '';
  }

  function prepareEntrance(targets, translateY) {
    targets.forEach((el) => {
      el.style.willChange = 'opacity, transform';
    });
    anime.set(targets, { opacity: 0, translateY });
    return () => targets.forEach(clearMotionStyles);
  }

  function observeOnce(target, onEnter, threshold) {
    if (!target || typeof IntersectionObserver !== 'function') return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          observer.unobserve(entry.target);
          onEnter();
        });
      },
      { threshold }
    );
    observer.observe(target);
  }

  // Titik 1a — Hero entrance (index.html)
  function initHeroEntrance() {
    const hero = document.querySelector('.hero');
    if (!hero) return;

    const targets = Array.from(
      hero.querySelectorAll(
        '.eyebrow, .hero-title, .lead, .hero-actions, .hero-media'
      )
    );
    if (!targets.length) return;

    const cleanup = prepareEntrance(targets, MOTION.hero.translateY);
    anime({
      targets,
      opacity: [0, 1],
      translateY: [MOTION.hero.translateY, 0],
      duration: MOTION.hero.duration,
      easing: MOTION.hero.easing,
      delay: anime.stagger(MOTION.hero.stagger),
      complete: cleanup
    });
  }

  // Titik 1b — Page header & breadcrumb entrance (sub-halaman)
  function initPageHeaderEntrance() {
    const pageHeader = document.querySelector('.page-header');
    if (!pageHeader) return;

    const targets = Array.from(
      pageHeader.querySelectorAll('.breadcrumb, h1, .lead')
    );
    if (!targets.length) return;

    const cleanup = prepareEntrance(targets, MOTION.pageHeader.translateY);
    anime({
      targets,
      opacity: [0, 1],
      translateY: [MOTION.pageHeader.translateY, 0],
      duration: MOTION.pageHeader.duration,
      easing: MOTION.pageHeader.easing,
      delay: anime.stagger(MOTION.pageHeader.stagger),
      complete: cleanup
    });
  }

  // Titik 2 — Garis aksen emas (scaleX dari kiri, transform-origin di CSS)
  function initAccentRule() {
    const rules = Array.from(document.querySelectorAll('.accent-rule'));
    if (!rules.length) return;

    rules.forEach((rule) => {
      rule.style.willChange = 'transform';
      anime.set(rule, { scaleX: 0 });
      anime({
        targets: rule,
        scaleX: [0, 1],
        duration: MOTION.accentRule.duration,
        delay: MOTION.accentRule.delay,
        easing: MOTION.accentRule.easing,
        complete: () => clearMotionStyles(rule)
      });
    });
  }

  // Titik 3 — Stagger grid kartu (IntersectionObserver, sekali jalan)
  function initCardGrids() {
    const grids = Array.from(document.querySelectorAll('.grid'));
    if (!grids.length) return;

    grids.forEach((grid) => {
      const cards = Array.from(
        grid.querySelectorAll('.service-card, .value-card, .team-card')
      );
      if (!cards.length) {
        settledGrids.add(grid);
        return;
      }

      observeOnce(
        grid,
        () => {
          const visibleCards = cards.filter((card) => !card.hidden);
          if (!visibleCards.length) {
            settledGrids.add(grid);
            return;
          }

          settledGrids.add(grid);
          visibleCards.forEach((card) => {
            activeMicro.add(card);
            card.style.willChange = 'opacity, transform';
          });
          anime.set(visibleCards, {
            opacity: 0,
            translateY: MOTION.cards.translateY
          });
          anime({
            targets: visibleCards,
            opacity: [0, 1],
            translateY: [MOTION.cards.translateY, 0],
            duration: MOTION.cards.duration,
            easing: MOTION.cards.easing,
            delay: anime.stagger(MOTION.cards.stagger),
            complete: () => {
              visibleCards.forEach((card) => {
                activeMicro.delete(card);
                clearMotionStyles(card);
              });
            }
          });
        },
        0.12
      );
    });
  }

  // Titik 4 — Count-up angka statistik (index.html), format asli dipertahankan
  function runCountUp(el) {
    const finalText = el.textContent.trim();
    const match = STAT_PATTERN.exec(finalText);
    if (!match) return;

    const prefix = match[1];
    const targetValue = parseInt(match[2], 10);
    const suffix = match[3];
    const counter = { value: 0 };

    el.textContent = prefix + '0' + suffix;
    anime({
      targets: counter,
      value: targetValue,
      round: 1,
      duration: MOTION.countUp.duration,
      easing: MOTION.countUp.easing,
      update: () => {
        el.textContent = prefix + String(Math.round(counter.value)) + suffix;
      },
      complete: () => {
        el.textContent = finalText;
      }
    });
  }

  function initStatCounters() {
    const statsGrid = document.querySelector('.stats-grid');
    if (!statsGrid) return;

    const numbers = Array.from(statsGrid.querySelectorAll('.stat-number'));
    if (!numbers.length) return;

    observeOnce(
      statsGrid,
      () => numbers.forEach(runCountUp),
      0.15
    );
  }

  function animateMicro(el, delay) {
    if (!el || activeMicro.has(el)) return;

    activeMicro.add(el);
    el.style.willChange = 'opacity, transform';
    anime.set(el, { opacity: 0, translateY: MOTION.micro.translateY });
    anime({
      targets: el,
      opacity: [0, 1],
      translateY: [MOTION.micro.translateY, 0],
      duration: MOTION.micro.duration,
      delay: delay || 0,
      easing: MOTION.micro.easing,
      complete: () => {
        activeMicro.delete(el);
        clearMotionStyles(el);
      }
    });
  }

  // Titik 5a — Kartu hasil filter (services-filter.js tetap mengelola hidden)
  function initFilterTransitions() {
    const grid = document.getElementById('services-grid');
    if (!grid || typeof MutationObserver !== 'function') return;

    const observer = new MutationObserver((records) => {
      if (!settledGrids.has(grid)) return;

      const revealed = new Set();
      records.forEach((record) => {
        const el = record.target;
        if (el.nodeType !== 1 || !el.classList.contains('service-card')) return;
        if (el.hidden) {
          clearMotionStyles(el);
          return;
        }
        revealed.add(el);
      });

      let index = 0;
      revealed.forEach((el) => {
        animateMicro(el, index * MOTION.micro.stagger);
        index += 1;
      });
    });

    observer.observe(grid, {
      attributes: true,
      attributeFilter: ['hidden'],
      subtree: true
    });
  }

  // Titik 5b — Panel FAQ (main.js tetap mengelola hidden & aria-expanded)
  function initAccordionTransitions() {
    const panels = Array.from(document.querySelectorAll('.faq-panel'));
    if (!panels.length || typeof MutationObserver !== 'function') return;

    panels.forEach((panel) => {
      const observer = new MutationObserver(() => {
        if (panel.hidden) {
          clearMotionStyles(panel);
          return;
        }
        animateMicro(panel, 0);
      });
      observer.observe(panel, {
        attributes: true,
        attributeFilter: ['hidden']
      });
    });
  }

  // Titik 5c — Modal detail advokat (main.js tetap mengelola fokus & Escape)
  function initModalTransition() {
    const modal = document.getElementById('lawyer-modal');
    const dialog = modal ? modal.querySelector('.modal-dialog') : null;
    if (!modal || !dialog || typeof MutationObserver !== 'function') return;

    const observer = new MutationObserver(() => {
      if (modal.hidden) {
        clearMotionStyles(dialog);
        return;
      }
      animateMicro(dialog, 0);
    });
    observer.observe(modal, {
      attributes: true,
      attributeFilter: ['hidden']
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    initHeroEntrance();
    initPageHeaderEntrance();
    initAccentRule();
    initCardGrids();
    initStatCounters();
    initFilterTransitions();
    initAccordionTransitions();
    initModalTransition();
  });
})();
