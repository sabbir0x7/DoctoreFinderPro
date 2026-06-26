/* ============================================
   Doctor Finder Pro — Search
   Debounced live search
   ============================================ */

(function() {
  document.addEventListener('DOMContentLoaded', () => {
    const searchInput = document.getElementById('search-input');
    if (!searchInput) return;

    let debounceTimer;
    const dept = (function() {
      const path = window.location.pathname;
      return path.split('/').pop().replace('.html', '');
    })();

    searchInput.addEventListener('input', () => {
      const value = searchInput.value;

      // Show spinner briefly
      const count = document.getElementById('results-count');
      if (count) {
        const originalText = count.textContent;
        count.innerHTML = 'Searching <span class="loading-spinner"></span>';

        clearTimeout(debounceTimer);
        debounceTimer = setTimeout(() => {
          const filter = document.getElementById('filter-select');
          const filterValue = filter ? filter.value : 'all';
          const grid = document.getElementById('doctors-grid');
          if (grid) {
            grid.classList.add('fade-out');
            setTimeout(() => {
              renderDoctors(dept, filterValue, value);
              grid.classList.remove('fade-out');
            }, 150);
          } else {
            renderDoctors(dept, filterValue, value);
          }
        }, 300);
      }
    });
  });
})();
