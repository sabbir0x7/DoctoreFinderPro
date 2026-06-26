/* ============================================
   Doctor Finder Pro — Render Doctors
   Builds and renders doctor cards
   ============================================ */

function getDeptFromURL() {
  const path = window.location.pathname;
  const filename = path.split('/').pop().replace('.html', '');
  return filename;
}

function escapeHtml(str) {
  if (str == null) return '';
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function getStatusLabel(status) {
  if (status === 'free') return 'Free';
  if (status === 'busy') return 'Busy';
  if (status === 'on-leave') return 'On Leave';
  return status;
}

function getRandomRating(id) {
  // Deterministic rating based on doctor id (4.5 - 5.0)
  let hash = 0;
  for (let i = 0; i < id.length; i++) {
    hash = ((hash << 5) - hash) + id.charCodeAt(i);
    hash |= 0;
  }
  const rating = (4.5 + (Math.abs(hash) % 50) / 100).toFixed(1);
  return rating;
}

function createDoctorCard(doctor) {
  const isDemo = window.location.search.includes('demo=true');
  const rating = getRandomRating(doctor.id);
  const reviews = 30 + (Math.abs(doctor.id.charCodeAt(0)) * 7) % 200;

  return `
    <div class="doctor-card detailed" data-name="${escapeHtml(doctor.name)}" data-status="${escapeHtml(doctor.status)}" data-id="${escapeHtml(doctor.id)}">
      <span class="availability-badge ${escapeHtml(doctor.status)}">${getStatusLabel(doctor.status)}</span>
      <div class="doctor-photo-row">
        <div class="doctor-photo"><i class="fa-solid fa-user-doctor"></i></div>
      </div>
      <div class="doctor-name">${escapeHtml(doctor.name)}</div>
      <div class="doctor-rating">★ ${rating} <span>(${reviews} reviews)</span></div>
      <div class="doctor-specialty">${escapeHtml(doctor.specialization)}</div>
      <div class="doctor-qualifications">${escapeHtml(doctor.qualifications)} · ${escapeHtml(doctor.experience)}</div>
      <div class="doctor-divider"></div>
      <div class="doctor-info-rows">
        <div class="info-row"><i class="fa-regular fa-calendar"></i><span>${escapeHtml(doctor.schedule)}</span></div>
        <div class="info-row"><i class="fa-solid fa-hospital"></i><span>${escapeHtml(doctor.hospital)}, ${escapeHtml(doctor.address)}</span></div>
        <div class="info-row"><i class="fa-solid fa-bangladeshi-taka-sign"></i><span>${escapeHtml(doctor.fee)} per consultation</span></div>
      </div>
      <button class="btn-book" onclick="contactDoctor('${escapeHtml(doctor.name)}', '${escapeHtml(doctor.phone)}')">
        <i class="fa-solid fa-phone"></i> Book / Contact
      </button>
      ${isDemo ? `<button class="btn-toggle-status" onclick="toggleDoctorStatus('${escapeHtml(doctor.id)}', '${escapeHtml(doctor.status)}')">
        <i class="fa-solid fa-arrows-rotate"></i> Toggle Status
      </button>` : ''}
    </div>
  `;
}

function contactDoctor(name, phone) {
  if (window.showToast) {
    window.showToast(`<i class="fa-solid fa-phone"></i> Calling <strong>${name}</strong> at ${phone}... (Demo)`);
  }
}

function renderDoctors(dept, filterStatus = 'all', searchQuery = '') {
  const grid = document.getElementById('doctors-grid');
  if (!grid) return;

  if (!window.DOCTORS || !window.DOCTORS[dept]) {
    grid.innerHTML = '<div class="no-results"><i class="fa-solid fa-circle-exclamation"></i><p>No doctor data found.</p></div>';
    return;
  }

  let doctors = [...window.DOCTORS[dept]];

  // Check for highlight parameter — move that doctor to first position
  const urlParams = new URLSearchParams(window.location.search);
  const highlightId = urlParams.get('highlight');

  if (highlightId) {
    const idx = doctors.findIndex(d => d.id === highlightId);
    if (idx > 0) {
      const [target] = doctors.splice(idx, 1);
      doctors.unshift(target);
    }
  }

  // Filter by status
  if (filterStatus !== 'all') {
    doctors = doctors.filter(d => d.status === filterStatus);
  }

  // Filter by search
  if (searchQuery.trim()) {
    const q = searchQuery.toLowerCase();
    doctors = doctors.filter(d => d.name.toLowerCase().includes(q));
  }

  if (doctors.length === 0) {
    grid.innerHTML = `
      <div class="no-results">
        <i class="fa-solid fa-user-slash"></i>
        <p>No doctors found. Try a different search.</p>
      </div>`;
  } else {
    grid.innerHTML = doctors.map(createDoctorCard).join('');
  }

  // Apply highlight animation to the target card
  if (highlightId) {
    const targetCard = grid.querySelector(`[data-id="${highlightId}"]`);
    if (targetCard) {
      targetCard.classList.add('doctor-highlight');
      // Remove highlight after animation completes
      setTimeout(() => {
        targetCard.classList.remove('doctor-highlight');
      }, 3000);
    }
  }

  const countEl = document.getElementById('results-count');
  if (countEl) {
    countEl.textContent = 'Showing ' + doctors.length + ' doctor' + (doctors.length !== 1 ? 's' : '');
  }
}

function renderFeaturedDoctors() {
  const featuredGrid = document.getElementById('featured-grid');
  if (!featuredGrid || !window.DOCTORS) return;

  const featured = [
    { dept: 'cardiology', doctorId: 'card-001' },
    { dept: 'neurology', doctorId: 'neur-001' },
    { dept: 'pediatrics', doctorId: 'ped-001' },
    { dept: 'orthopedics', doctorId: 'ortho-001' }
  ];

  const html = featured.map(item => {
    const deptDoctors = window.DOCTORS[item.dept] || [];
    const doc = deptDoctors.find(d => d.id === item.doctorId);
    if (!doc) return '';

    const rating = getRandomRating(doc.id);
    const reviews = 30 + (Math.abs(doc.id.charCodeAt(0)) * 7) % 200;
    const location = doc.address.split(',').pop().trim();

    return `
      <a href="depts/${item.dept}.html" class="doctor-card" style="text-decoration: none; display: block; color: inherit;">
        <span class="availability-badge ${escapeHtml(doc.status)}">${getStatusLabel(doc.status)}</span>
        <div class="doctor-photo-row">
          <div class="doctor-photo"><i class="fa-solid fa-user-doctor"></i></div>
        </div>
        <div class="doctor-name" style="margin-top: 4px;">${escapeHtml(doc.name)}</div>
        <div class="doctor-rating">★ ${rating} <span>(${reviews} reviews)</span></div>
        <div class="doctor-specialty">${escapeHtml(doc.specialization)}</div>
        <div class="doctor-location"><i class="fa-solid fa-location-dot"></i> ${escapeHtml(location)}</div>
      </a>
    `;
  }).join('');

  if (html.trim()) {
    featuredGrid.innerHTML = html;
  }
}

document.addEventListener('DOMContentLoaded', () => {
  const grid = document.getElementById('doctors-grid');
  if (grid) {
    const dept = getDeptFromURL();
    renderDoctors(dept);
  }

  const featuredGrid = document.getElementById('featured-grid');
  if (featuredGrid) {
    renderFeaturedDoctors();
  }
});
