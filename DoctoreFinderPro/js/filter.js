/* ============================================
   Doctor Finder Pro — Filter
   Availability dropdown filter
   ============================================ */

(function() {
  document.addEventListener('DOMContentLoaded', () => {
    const filterSelect = document.getElementById('filter-select');
    if (!filterSelect) return;

    const dept = (function() {
      const path = window.location.pathname;
      return path.split('/').pop().replace('.html', '');
    })();

    // Check URL hash for initial filter
    if (window.location.hash.includes('filter=free')) {
      filterSelect.value = 'free';
      // Re-render after initial page load render to apply filter
      setTimeout(() => {
        renderDoctors(dept, 'free');
      }, 50);
    }

    filterSelect.addEventListener('change', () => {
      const value = filterSelect.value;
      const searchInput = document.getElementById('search-input');
      const searchValue = searchInput ? searchInput.value : '';
      const grid = document.getElementById('doctors-grid');

      if (grid) {
        grid.classList.add('fade-out');
        setTimeout(() => {
          renderDoctors(dept, value, searchValue);
          grid.classList.remove('fade-out');
        }, 150);
      } else {
        renderDoctors(dept, value, searchValue);
      }
    });
  });
})();
