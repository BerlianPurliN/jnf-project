'use strict';

(() => {
  function initServicesFilter() {
    const grid = document.getElementById('services-grid');
    const chips = Array.from(document.querySelectorAll('.filter-chip'));
    const emptyNotice = document.getElementById('services-empty');
    if (!grid || !chips.length) return;

    const cards = Array.from(grid.querySelectorAll('.service-card'));
    if (!cards.length) return;

    const applyFilter = (selectedCategory) => {
      let visibleCount = 0;

      cards.forEach((card) => {
        const cardCategory = card.dataset.category || '';
        const isMatch =
          selectedCategory === 'all' || cardCategory === selectedCategory;
        card.hidden = !isMatch;
        if (isMatch) {
          visibleCount += 1;
        }
      });

      chips.forEach((chip) => {
        const isActive = (chip.dataset.filter || '') === selectedCategory;
        chip.setAttribute('aria-pressed', isActive ? 'true' : 'false');
      });

      if (emptyNotice) {
        emptyNotice.hidden = visibleCount > 0;
      }
    };

    chips.forEach((chip) => {
      chip.addEventListener('click', () => {
        const filterValue = chip.dataset.filter || 'all';
        applyFilter(filterValue);
      });
    });
  }

  document.addEventListener('DOMContentLoaded', initServicesFilter);
})();
