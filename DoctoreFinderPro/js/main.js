/* ============================================
   Doctor Finder Pro — Main JS
   Navbar, Sidebar, Toasts, Modals
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {
  initNavbar();
  initSidebar();
  initSidebarSupportCard();
  initSmoothScroll();
  initSearchModal();
  initAvailabilityFilterPersistence();
});

/* ---------- Navbar ---------- */
function initNavbar() {
  const navbar = document.querySelector('.navbar');
  const hamburger = document.querySelector('.hamburger');
  const sidebar = document.querySelector('.sidebar');

  // Active link
  const links = document.querySelectorAll('.navbar-links a');
  const path = window.location.pathname.split('/').pop() || 'index.html';
  links.forEach(link => {
    const href = link.getAttribute('href');
    if (href === path || (path === '' && href === 'index.html')) {
      link.classList.add('active');
    }
  });

  // Sticky shadow on scroll
  if (navbar) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 10) navbar.classList.add('scrolled');
      else navbar.classList.remove('scrolled');
    });
  }

  // Mobile hamburger toggles sidebar
  if (hamburger && sidebar) {
    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('open');
      sidebar.classList.toggle('mobile-open');
    });
  }

  // Activate Messages and Account icons
  const msgBtn = document.querySelector('.nav-icon[title="Messages"]');
  if (msgBtn) {
    msgBtn.addEventListener('click', () => {
      if (typeof showToast === 'function') {
        showToast('<i class="fa-solid fa-message" style="margin-right: 8px;"></i> Messages feature coming soon!');
      }
    });
  }

  const accBtn = document.querySelector('.nav-icon[title="Account"]');
  if (accBtn) {
    accBtn.addEventListener('click', () => {
      window.location.href = 'profile.html';
    });
  }
}

/* ---------- Sidebar ---------- */
function initSidebar() {
  const sidebarButtons = document.querySelectorAll('.sidebar-btn');
  const modal = document.getElementById('search-modal');
  const searchInput = document.getElementById('modal-search');
  const results = document.getElementById('modal-results');

  sidebarButtons.forEach(btn => {
    btn.addEventListener('click', e => {
      e.preventDefault();
      const action = btn.dataset.action;
      handleSidebarAction(action, btn, modal, searchInput, results);
    });
  });

  // Modal close
  document.querySelectorAll('.modal-close').forEach(closeBtn => {
    closeBtn.addEventListener('click', () => {
      const m = closeBtn.closest('.modal-overlay');
      if (m) m.classList.remove('open');
    });
  });

  document.querySelectorAll('.modal-overlay').forEach(overlay => {
    overlay.addEventListener('click', e => {
      if (e.target === overlay) overlay.classList.remove('open');
    });
  });

  // Live search inside modal
  if (searchInput) {
    searchInput.addEventListener('input', () => {
      runModalSearch(searchInput.value, results);
    });
  }
}

function initSidebarSupportCard() {
  if (window.location.pathname.endsWith('profile.html')) return;
  const sidebar = document.querySelector('aside.sidebar');
  if (!sidebar) return;

  // Remove old sidebar decorations or existing ones to prevent duplicates
  const decoration = sidebar.querySelector('.sidebar-decoration');
  if (decoration) decoration.remove();

  let card = sidebar.querySelector('.sidebar-support-card');
  if (!card) {
    card = document.createElement('div');
    card.className = 'sidebar-support-card';
    sidebar.appendChild(card);
  }

  // Determine path depth
  const isSubdir = window.location.pathname.includes('/depts/');
  const prefix = isSubdir ? '../' : '';

  card.style.marginTop = 'auto';
  card.style.background = 'var(--bg-card)';
  card.style.border = '1px solid var(--border)';
  card.style.borderRadius = 'var(--radius-md)';
  card.style.padding = '16px';
  card.style.textAlign = 'center';
  card.style.boxShadow = '0 4px 12px rgba(0,0,0,0.03)';
  card.style.display = 'flex';
  card.style.flexDirection = 'column';
  card.style.alignItems = 'center';
  card.style.gap = '8px';

  card.innerHTML = `
    <img src="${prefix}images/support-agent.png" alt="Support Agent" style="width: 70px; height: 70px; object-fit: contain; border-radius: 50%; background: #E0F2FE;">
    <div style="font-weight: 700; color: var(--text-dark); font-size: 13px;">Need Help?</div>
    <div style="font-size: 11px; color: var(--text-muted); line-height: 1.4;">We're here to help you find the best care.</div>
    <a href="${prefix}contact.html" class="btn-primary" style="padding: 8px 16px; font-size: 12px; width: 100%; border-radius: 6px; text-decoration: none; text-align: center; box-sizing: border-box; display: inline-block;">Contact Support</a>
  `;
}

function handleSidebarAction(action, btn, modal, searchInput, results) {
  switch (action) {
    case 'search-name':
      if (modal) {
        modal.classList.add('open');
        if (searchInput) {
          searchInput.value = '';
          setTimeout(() => searchInput.focus(), 100);
        }
        if (results) {
          results.innerHTML = '<p style="color: var(--text-muted); font-size: 13px; text-align: center; padding: 20px 0;">Type a doctor\'s name to search across all departments.</p>';
        }
      }
      break;
    case 'specialty':
      window.location.href = isInDepts() ? '../departments.html' : 'departments.html';
      break;
    case 'location':
      initLocationModal();
      const locModal = document.getElementById('location-modal');
      if (locModal) {
        locModal.classList.add('open');
        const locInput = document.getElementById('modal-location-search');
        if (locInput) {
          locInput.value = '';
          setTimeout(() => locInput.focus(), 100);
        }
        document.getElementById('location-modal-results').innerHTML = '<p style="color: var(--text-muted); font-size: 13px; text-align: center; padding: 20px 0;">Select or type a location to find doctors.</p>';
      }
      break;
    case 'ratings':
      initRatingsModal();
      const ratModal = document.getElementById('ratings-modal');
      if (ratModal) {
        ratModal.classList.add('open');
        document.getElementById('ratings-modal-results').innerHTML = '<p style="color: var(--text-muted); font-size: 13px; text-align: center; padding: 20px 0;">Select a rating range to filter doctors.</p>';
      }
      break;
    case 'availability':
      if (isInDepts()) {
        window.location.href = '../departments.html#filter=free';
      } else {
        window.location.href = 'departments.html#filter=free';
      }
      break;
  }
}

function isInDepts() {
  return window.location.pathname.includes('/depts/');
}

function runModalSearch(query, resultsEl) {
  if (!resultsEl) return;
  if (!query.trim()) {
    resultsEl.innerHTML = '<p style="color: var(--text-muted); font-size: 13px; text-align: center; padding: 20px 0;">Type a doctor\'s name to search across all departments.</p>';
    return;
  }
  if (!window.DOCTORS) {
    resultsEl.innerHTML = '<p style="color: var(--text-muted); font-size: 13px; text-align: center; padding: 20px 0;">Doctor data is loading...</p>';
    return;
  }
  const q = query.toLowerCase();
  const matches = [];
  Object.keys(window.DOCTORS).forEach(dept => {
    window.DOCTORS[dept].forEach(d => {
      if (d.name.toLowerCase().includes(q)) {
        matches.push({ ...d, dept });
      }
    });
  });

  if (matches.length === 0) {
    resultsEl.innerHTML = '<p style="color: var(--text-muted); font-size: 13px; text-align: center; padding: 20px 0;">No doctors found.</p>';
    return;
  }

  resultsEl.innerHTML = matches.slice(0, 20).map(d => `
    <a href="${isInDepts() ? '../' : ''}depts/${d.dept}.html?highlight=${d.id}" class="modal-result-item">
      <i class="fa-solid fa-user-doctor"></i>
      <div class="info">
        <strong>${d.name}</strong>
        <small>${d.specialization} · ${d.hospital}</small>
      </div>
      <i class="fa-solid fa-chevron-right" style="color: var(--primary); font-size: 12px;"></i>
    </a>
  `).join('');
}

/* ---------- Location Modal ---------- */
function initLocationModal() {
  if (document.getElementById('location-modal')) return;

  const pillStyle = 'padding:6px 12px;font-size:12px;cursor:pointer;border:1px solid var(--border);border-radius:6px;background:var(--bg-light);color:var(--text-dark);transition:all 0.2s;';
  const divPillStyle = 'padding:6px 12px;font-size:12px;cursor:pointer;border:1px solid var(--primary);border-radius:6px;background:rgba(13,148,136,0.08);color:var(--primary);font-weight:600;transition:all 0.2s;';

  const modalHtml = `
  <div class="modal-overlay" id="location-modal">
    <div class="modal" style="max-width: 560px;">
      <button class="modal-close"><i class="fa-solid fa-xmark"></i></button>
      <h3 class="modal-title"><i class="fa-solid fa-location-dot" style="color: var(--primary);"></i> Find Doctor by Location</h3>
      
      <p style="font-size: 12px; color: var(--text-muted); margin-bottom: 8px; font-weight: 600; text-transform: uppercase; letter-spacing: 0.5px;">📍 Divisions</p>
      <div style="display: flex; gap: 6px; flex-wrap: wrap; margin-bottom: 12px;">
        <button class="tech-pill" style="${divPillStyle}" onclick="window.searchLocation('Dhaka')">Dhaka</button>
        <button class="tech-pill" style="${divPillStyle}" onclick="window.searchLocation('Chittagong')">Chittagong</button>
        <button class="tech-pill" style="${divPillStyle}" onclick="window.searchLocation('Sylhet')">Sylhet</button>
        <button class="tech-pill" style="${divPillStyle}" onclick="window.searchLocation('Rajshahi')">Rajshahi</button>
        <button class="tech-pill" style="${divPillStyle}" onclick="window.searchLocation('Khulna')">Khulna</button>
        <button class="tech-pill" style="${divPillStyle}" onclick="window.searchLocation('Barisal')">Barisal</button>
        <button class="tech-pill" style="${divPillStyle}" onclick="window.searchLocation('Rangpur')">Rangpur</button>
        <button class="tech-pill" style="${divPillStyle}" onclick="window.searchLocation('Mymensingh')">Mymensingh</button>
      </div>
      
      <p style="font-size: 12px; color: var(--text-muted); margin-bottom: 8px; font-weight: 600; text-transform: uppercase; letter-spacing: 0.5px;">🏥 Popular Areas</p>
      <div style="display: flex; gap: 6px; flex-wrap: wrap; margin-bottom: 16px;">
        <button class="tech-pill" style="${pillStyle}" onclick="window.searchLocation('Dhanmondi')">Dhanmondi</button>
        <button class="tech-pill" style="${pillStyle}" onclick="window.searchLocation('Gulshan')">Gulshan</button>
        <button class="tech-pill" style="${pillStyle}" onclick="window.searchLocation('Shahbagh')">Shahbagh</button>
        <button class="tech-pill" style="${pillStyle}" onclick="window.searchLocation('Mirpur')">Mirpur</button>
        <button class="tech-pill" style="${pillStyle}" onclick="window.searchLocation('Panthapath')">Panthapath</button>
        <button class="tech-pill" style="${pillStyle}" onclick="window.searchLocation('Uttara')">Uttara</button>
        <button class="tech-pill" style="${pillStyle}" onclick="window.searchLocation('Bashundhara')">Bashundhara</button>
        <button class="tech-pill" style="${pillStyle}" onclick="window.searchLocation('Eskaton')">Eskaton</button>
      </div>
      
      <input type="text" id="modal-location-search" placeholder="Search by division, area, or hospital name..." style="width: 100%; padding: 10px 14px; border: 1px solid var(--border); border-radius: 6px; outline: none; margin-bottom: 12px; font-size: 14px;">
      <div class="modal-results" id="location-modal-results" style="max-height: 280px; overflow-y: auto;">
        <p style="color: var(--text-muted); font-size: 13px; text-align: center; padding: 20px 0;">Select a division/area or type to search.</p>
      </div>
    </div>
  </div>`;

  const container = document.createElement('div');
  container.innerHTML = modalHtml;
  const modalEl = container.firstElementChild;
  document.body.appendChild(modalEl);

  // Bind close events
  modalEl.querySelector('.modal-close').addEventListener('click', () => {
    modalEl.classList.remove('open');
  });
  modalEl.addEventListener('click', e => {
    if (e.target === modalEl) modalEl.classList.remove('open');
  });

  const searchInput = document.getElementById('modal-location-search');
  if (searchInput) {
    searchInput.addEventListener('input', () => {
      window.runLocationSearch(searchInput.value);
    });
  }
}

const LOCATION_MAP = {
  // Bangla to English mapping
  "ঢাকা": "dhaka",
  "ধানমন্ডি": "dhanmondi",
  "ধানমণ্ডি": "dhanmondi",
  "চট্টগ্রাম": "chittagong",
  "সিলেট": "sylhet",
  "গুলশান": "gulshan",
  "বনানী": "banani",
  "উত্তরা": "uttara",
  "মিরপুর": "mirpur",
  "মহাখালী": "mohakhali",
  "পান্থপথ": "panthapath",
  "শাহবাগ": "shahbagh",
  "এস্কাটন": "eskaton",
  "বশুন্ধরা": "bashundhara",
  "খুলনা": "khulna",
  "রাজশাহী": "rajshahi",
  "বরিশাল": "barisal",
  "রংপুর": "rangpur",
  "ময়মনসিংহ": "mymensingh",
  "কুমিল্লা": "comilla",
  "কক্সবাজার": "cox",
  
  // English shortcodes & variations
  "dhk": "dhaka",
  "dhanmondy": "dhanmondi",
  "ctg": "chittagong",
  "chatogram": "chittagong",
  "silet": "sylhet",
  "utara": "uttara",
  "mipur": "mirpur",
  "banany": "banani",
  "mohakhaly": "mohakhali",
  "panthopath": "panthapath",
  "cumilla": "comilla",
  "coxsbazar": "cox"
};

window.searchLocation = function(locationName) {
  const searchInput = document.getElementById('modal-location-search');
  if (searchInput) {
    searchInput.value = locationName;
    window.runLocationSearch(locationName);
  }
};

window.runLocationSearch = function(query) {
  const resultsEl = document.getElementById('location-modal-results');
  if (!resultsEl) return;
  if (!query.trim()) {
    resultsEl.innerHTML = '<p style="color: var(--text-muted); font-size: 13px; text-align: center; padding: 20px 0;">Select a division/area or type to search.</p>';
    return;
  }
  if (!window.DOCTORS) {
    resultsEl.innerHTML = '<p style="color: var(--text-muted); font-size: 13px; text-align: center; padding: 20px 0;">Doctor data is loading...</p>';
    return;
  }

  const q = query.toLowerCase().trim();
  
  // Find matching locations from map
  let searchTerms = [q];
  Object.keys(LOCATION_MAP).forEach(key => {
    if (q.includes(key.toLowerCase())) {
      searchTerms.push(LOCATION_MAP[key]);
    }
  });

  const matches = [];
  Object.keys(window.DOCTORS).forEach(dept => {
    window.DOCTORS[dept].forEach(d => {
      const addressLower = d.address.toLowerCase();
      const hospitalLower = d.hospital.toLowerCase();
      
      const isMatch = searchTerms.some(term => addressLower.includes(term) || hospitalLower.includes(term));
      if (isMatch) {
        matches.push({ ...d, dept });
      }
    });
  });

  if (matches.length === 0) {
    resultsEl.innerHTML = '<p style="color: var(--text-muted); font-size: 13px; text-align: center; padding: 20px 0;">No doctors found at this location.</p>';
    return;
  }

  // Show count header
  const countHeader = `<p style="font-size:12px;color:var(--text-muted);padding:4px 0 8px;border-bottom:1px solid var(--border);margin-bottom:8px;">Found <strong style="color:var(--primary);">${matches.length}</strong> doctor${matches.length > 1 ? 's' : ''}</p>`;

  resultsEl.innerHTML = countHeader + matches.slice(0, 30).map(d => `
    <a href="${isInDepts() ? '../' : ''}depts/${d.dept}.html?highlight=${d.id}" class="modal-result-item">
      <i class="fa-solid fa-user-doctor"></i>
      <div class="info">
        <strong>${d.name}</strong>
        <small>${d.specialization} · ${d.hospital}</small>
        <small style="color:var(--text-dim);"><i class="fa-solid fa-location-dot" style="font-size:10px;"></i> ${d.address}</small>
      </div>
      <i class="fa-solid fa-chevron-right" style="color: var(--primary); font-size: 12px;"></i>
    </a>
  `).join('');
};

/* ---------- Ratings Modal ---------- */
function initRatingsModal() {
  if (document.getElementById('ratings-modal')) return;

  const modalHtml = `
  <div class="modal-overlay" id="ratings-modal">
    <div class="modal">
      <button class="modal-close"><i class="fa-solid fa-xmark"></i></button>
      <h3 class="modal-title"><i class="fa-solid fa-star" style="color: #FBBF24;"></i> Find Doctor by Rating</h3>
      <div style="display: flex; flex-direction: column; gap: 10px; margin-bottom: 16px;">
        <button class="tech-pill" style="padding: 10px 14px; font-size:14px; cursor:pointer; text-align: left; border:1px solid var(--border); background:var(--bg-light); color:var(--text-dark); display: flex; align-items:center; justify-content:space-between;" onclick="window.filterRating(4.9)">
          <span><i class="fa-solid fa-star" style="color: #FBBF24;"></i> 4.9★ & Above (Top Tier Specialists)</span>
          <i class="fa-solid fa-chevron-right"></i>
        </button>
        <button class="tech-pill" style="padding: 10px 14px; font-size:14px; cursor:pointer; text-align: left; border:1px solid var(--border); background:var(--bg-light); color:var(--text-dark); display: flex; align-items:center; justify-content:space-between;" onclick="window.filterRating(4.7)">
          <span><i class="fa-solid fa-star" style="color: #FBBF24;"></i> 4.7★ & Above (Highly Recommended)</span>
          <i class="fa-solid fa-chevron-right"></i>
        </button>
        <button class="tech-pill" style="padding: 10px 14px; font-size:14px; cursor:pointer; text-align: left; border:1px solid var(--border); background:var(--bg-light); color:var(--text-dark); display: flex; align-items:center; justify-content:space-between;" onclick="window.filterRating(4.5)">
          <span><i class="fa-solid fa-star" style="color: #FBBF24;"></i> 4.5★ & Above (All Specialists)</span>
          <i class="fa-solid fa-chevron-right"></i>
        </button>
      </div>
      <div class="modal-results" id="ratings-modal-results" style="max-height: 280px; overflow-y: auto;">
        <p style="color: var(--text-muted); font-size: 13px; text-align: center; padding: 20px 0;">Select a rating range to filter doctors.</p>
      </div>
    </div>
  </div>`;

  const container = document.createElement('div');
  container.innerHTML = modalHtml;
  const modalEl = container.firstElementChild;
  document.body.appendChild(modalEl);

  // Bind close events
  modalEl.querySelector('.modal-close').addEventListener('click', () => {
    modalEl.classList.remove('open');
  });
  modalEl.addEventListener('click', e => {
    if (e.target === modalEl) modalEl.classList.remove('open');
  });
}

window.filterRating = function(minRating) {
  const resultsEl = document.getElementById('ratings-modal-results');
  if (!resultsEl) return;
  if (!window.DOCTORS) {
    resultsEl.innerHTML = '<p style="color: var(--text-muted); font-size: 13px; text-align: center; padding: 20px 0;">Doctor data is loading...</p>';
    return;
  }

  // Get dynamic rating generator helper (reproduced from render.js)
  function getRating(id) {
    let hash = 0;
    for (let i = 0; i < id.length; i++) {
      hash = ((hash << 5) - hash) + id.charCodeAt(i);
      hash |= 0;
    }
    return parseFloat((4.5 + (Math.abs(hash) % 50) / 100).toFixed(1));
  }

  const matches = [];
  Object.keys(window.DOCTORS).forEach(dept => {
    window.DOCTORS[dept].forEach(d => {
      const docRating = getRating(d.id);
      if (docRating >= minRating) {
        matches.push({ ...d, dept, rating: docRating });
      }
    });
  });

  // Sort matches by rating desc
  matches.sort((a, b) => b.rating - a.rating);

  if (matches.length === 0) {
    resultsEl.innerHTML = '<p style="color: var(--text-muted); font-size: 13px; text-align: center; padding: 20px 0;">No doctors found matching this rating range.</p>';
    return;
  }

  // Show count header
  const countHeader = `<p style="font-size:12px;color:var(--text-muted);padding:4px 0 8px;border-bottom:1px solid var(--border);margin-bottom:8px;">Found <strong style="color:#FBBF24;">${matches.length}</strong> doctor${matches.length > 1 ? 's' : ''} with ★ ${minRating}+</p>`;

  resultsEl.innerHTML = countHeader + matches.slice(0, 30).map(d => `
    <a href="${isInDepts() ? '../' : ''}depts/${d.dept}.html?highlight=${d.id}" class="modal-result-item">
      <i class="fa-solid fa-user-doctor"></i>
      <div class="info">
        <strong>${d.name} <span style="color: #FBBF24;">★ ${d.rating}</span></strong>
        <small>${d.specialization} · ${d.hospital}</small>
        <small style="color:var(--text-dim);"><i class="fa-solid fa-location-dot" style="font-size:10px;"></i> ${d.address}</small>
      </div>
      <i class="fa-solid fa-chevron-right" style="color: var(--primary); font-size: 12px;"></i>
    </a>
  `).join('');
};

/* ---------- Toast ---------- */
function showToast(html) {
  // Remove any existing
  document.querySelectorAll('.toast').forEach(t => t.remove());

  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.innerHTML = html;
  document.body.appendChild(toast);

  setTimeout(() => {
    toast.classList.add('hide');
    setTimeout(() => toast.remove(), 300);
  }, 2800);
}

/* Make showToast globally available */
window.showToast = showToast;

/* ---------- Smooth Scroll ---------- */
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      const id = a.getAttribute('href');
      if (id.length > 1) {
        const target = document.querySelector(id);
        if (target) {
          e.preventDefault();
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }
    });
  });
}

/* ---------- Search Modal ---------- */
function initSearchModal() {
  // already handled in initSidebar
}

/* ---------- Availability Filter Persistence ---------- */
function initAvailabilityFilterPersistence() {
  const updateLinks = () => {
    if (window.location.hash.includes('filter=free')) {
      const deptCards = document.querySelectorAll('a.dept-card');
      deptCards.forEach(card => {
        const href = card.getAttribute('href');
        if (href && !href.includes('#filter=free')) {
          card.setAttribute('href', href + '#filter=free');
        }
      });
    }
  };

  // Run immediately on page load
  updateLinks();

  // Also listen for hash changes on the current page
  window.addEventListener('hashchange', updateLinks);
}
