/* ============================================
   Doctor Finder Pro — Frontend Authentication Interceptor
   ============================================ */

async function checkAuth() {
  const currentPath = window.location.pathname;
  const isLoginPage = currentPath.endsWith('login.html') || currentPath.endsWith('/login');

  try {
    const response = await fetch('/api/me');
    const data = await response.json();

    if (response.ok && data.loggedIn) {
      // User is logged in
      if (isLoginPage) {
        // Redirect to home if trying to visit login page while logged in
        window.location.href = '/index.html';
      } else {
        // Customize navbar for logged-in user
        updateNavbarForLoggedInUser(data.user);
      }
    } else {
      // User is not logged in
      if (!isLoginPage) {
        // Redirect to login page if trying to access secure pages
        window.location.href = '/login.html';
      }
    }
  } catch (err) {
    console.error('Auth verification failed:', err);
    // If server is not running (e.g., direct file open), do not block testing
    if (window.location.protocol === 'file:') {
      console.warn('Running website from local file. Authentication redirection bypassed.');
    }
  }
}

function updateNavbarForLoggedInUser(user) {
  // 1. Add User Greeting in navbar-links if exists
  const navLinks = document.querySelector('.navbar-links');
  if (navLinks) {
    // Check if greeting already exists
    if (!document.getElementById('nav-user-greeting')) {
      const greetingLi = document.createElement('li');
      greetingLi.id = 'nav-user-greeting';
      const isInDepts = window.location.pathname.includes('/depts/');
      const profilePath = isInDepts ? '../profile.html' : 'profile.html';
      greetingLi.innerHTML = `<a href="${profilePath}" style="font-size: 13px; font-weight: 600; color: var(--primary);">Hello, ${escapeHtml(user.name)}</a>`;
      navLinks.appendChild(greetingLi);
    }
  }

  // 2. Add Logout icon button to navbar-icons
  const navIcons = document.querySelector('.navbar-icons');
  if (navIcons) {
    if (!document.getElementById('nav-btn-logout')) {
      // Create logout button
      const logoutBtn = document.createElement('button');
      logoutBtn.id = 'nav-btn-logout';
      logoutBtn.className = 'nav-icon';
      logoutBtn.title = 'Log Out';
      logoutBtn.innerHTML = '<i class="fa-solid fa-right-from-bracket"></i>';
      logoutBtn.style.borderColor = 'var(--danger)';
      logoutBtn.style.color = 'var(--danger)';
      logoutBtn.addEventListener('click', logoutUser);

      // Insert before the hamburger menu button
      const hamburger = document.querySelector('.hamburger');
      if (hamburger) {
        navIcons.insertBefore(logoutBtn, hamburger);
      } else {
        navIcons.appendChild(logoutBtn);
      }
    }
  }
}

async function logoutUser() {
  try {
    const response = await fetch('/api/logout', { method: 'POST' });
    if (response.ok) {
      window.location.href = '/login.html';
    } else {
      alert('Logout failed. Please try again.');
    }
  } catch (err) {
    console.error('Logout error:', err);
  }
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

// Initialize Auth Check
checkAuth();
