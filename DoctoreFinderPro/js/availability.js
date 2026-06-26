/* ============================================
   Doctor Finder Pro — Availability Toggle
   Demo mode only (?demo=true)
   ============================================ */

(function() {
  function getDeptFromURL() {
    const path = window.location.pathname;
    return path.split('/').pop().replace('.html', '');
  }

  function getStatusLabel(status) {
    if (status === 'free') return 'Free';
    if (status === 'busy') return 'Busy';
    if (status === 'on-leave') return 'On Leave';
    return status;
  }

  // Expose globally for inline onclick
  window.toggleDoctorStatus = function(id, currentStatus) {
    if (!window.location.search.includes('demo=true')) return;
    if (!window.DOCTORS) return;

    const dept = getDeptFromURL();
    const list = window.DOCTORS[dept];
    if (!list) return;

    const doctor = list.find(d => d.id === id);
    if (!doctor) return;

    // Cycle: free → busy → on-leave → free
    const next = currentStatus === 'free' ? 'busy'
              : currentStatus === 'busy' ? 'on-leave'
              : 'free';
    doctor.status = next;

    // Update the card in DOM
    const card = document.querySelector(`.doctor-card[data-id="${id}"]`);
    if (card) {
      card.setAttribute('data-status', next);
      const badge = card.querySelector('.availability-badge');
      if (badge) {
        badge.className = 'availability-badge ' + next;
        badge.textContent = getStatusLabel(next);
      }
      // Update onclick of the toggle button
      const btn = card.querySelector('.btn-toggle-status');
      if (btn) {
        btn.setAttribute('onclick', `toggleDoctorStatus('${id}', '${next}')`);
      }
    }

    // Show toast
    if (window.showToast) {
      window.showToast(`<i class="fa-solid fa-arrows-rotate"></i> Status updated to <strong>${getStatusLabel(next)}</strong> (Demo mode — not saved)`);
    }
  };
})();
