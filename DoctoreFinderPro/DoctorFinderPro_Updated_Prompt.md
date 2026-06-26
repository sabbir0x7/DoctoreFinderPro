# Doctor Finder Pro — Updated Build Prompt (UI-Based)
> UI Reference: Dark green theme, left sidebar filter, doctor cards with photo/rating/location

---

## 🎨 DESIGN SYSTEM (সব page-এ follow করতে হবে)

```css
/* CSS Variables — style.css এর একদম উপরে রাখো */
:root {
  /* Colors */
  --bg-darkest:   #0D1F0D;   /* outer background */
  --bg-dark:      #122912;   /* main page bg */
  --bg-card:      #1A3A1A;   /* card/panel background */
  --bg-card-hover:#1F4A1F;   /* card hover state */
  --bg-sidebar:   #152815;   /* left sidebar bg */

  --primary:      #2ECC71;   /* bright green — buttons, accents */
  --primary-dark: #27AE60;   /* button hover */
  --primary-glow: rgba(46,204,113,0.15); /* glow effect */

  --text-white:   #FFFFFF;
  --text-light:   #E8F5E8;
  --text-muted:   #7FA97F;
  --text-dim:     #4A6B4A;

  --border:       rgba(46,204,113,0.15);
  --border-hover: rgba(46,204,113,0.4);

  --success:      #2ECC71;   /* Free status */
  --warning:      #F39C12;   /* Busy status */
  --danger:       #E74C3C;   /* On Leave status */
  --rating-star:  #F1C40F;   /* star color */

  /* Typography */
  --font-heading: 'Syne', sans-serif;
  --font-body:    'DM Sans', sans-serif;

  /* Spacing */
  --radius-sm:    8px;
  --radius-md:    12px;
  --radius-lg:    16px;
  --radius-xl:    24px;

  /* Shadows */
  --shadow-card:  0 4px 24px rgba(0,0,0,0.4);
  --shadow-glow:  0 0 20px rgba(46,204,113,0.2);
}
```

---

## 🔷 PHASE 1 PROMPT — Foundation (Homepage + Global Files)

```
Create the foundation for "Doctor Finder Pro" — a dark-themed medical doctor finder website.

TECH STACK: Pure HTML5, CSS3, JavaScript (ES6+). No frameworks. No backend.
FONTS (Google Fonts CDN): 'Syne' (headings, weights 400/700/800), 'DM Sans' (body, weights 400/500)
ICONS: Font Awesome 6 Free CDN

DESIGN REFERENCE:
- Dark forest green theme (bg: #0D1F0D, cards: #1A3A1A)
- Bright green accent (#2ECC71) for buttons and highlights
- Subtle glowing orbs in background (CSS radial-gradient, blurred circles)
- All cards have dark bg + thin green border + hover glow effect

=== FILES TO CREATE ===

--- 1. index.html ---

<head>:
  - Google Fonts: Syne + DM Sans
  - Font Awesome 6 Free CDN
  - <link rel="stylesheet" href="css/style.css">
  - <title>Doctor Finder Pro — Find Your Specialist</title>
  - <meta name="description" content="Find qualified doctors by specialty, check availability, and book consultations.">

<body> layout — TWO COLUMN (sidebar + main):
  ┌─────────────────────────────────────────────┐
  │  NAVBAR (full width, fixed top)             │
  ├──────────┬──────────────────────────────────┤
  │          │  HERO BANNER                     │
  │ SIDEBAR  │  (right side, large)             │
  │ (fixed   ├──────────────────────────────────┤
  │  left)   │  FEATURED DOCTORS grid           │
  │          │                                  │
  └──────────┴──────────────────────────────────┘

NAVBAR:
  - Background: #0D1F0D with bottom border rgba(46,204,113,0.2)
  - Left: Logo — green "D+" icon + "DOCTOR FINDER PRO" (Syne font, white, bold)
  - Center: nav links — Find Doctor | Specialties | Departments | About (white, hover: #2ECC71)
  - Right: 3 icon buttons (user icon, search icon, message icon) — circular, border rgba(46,204,113,0.3)
  - Active link gets underline with #2ECC71 color

LEFT SIDEBAR (#sidebar):
  - Width: 220px, fixed height, bg: #152815
  - Title: "FIND & FILTER" (Syne, 11px, letter-spacing 2px, color: #7FA97F)
  - 5 filter buttons stacked vertically, each:
    * bg: #1A3A1A, border: 1px solid rgba(46,204,113,0.2)
    * border-radius: 10px, padding: 14px 16px
    * Icon (Font Awesome) + Label text
    * Hover: bg #1F4A1F, border-color #2ECC71, slight left translateX(-2px)
  - Buttons:
    1. 🧑 Find by Name (opens search modal)
    2. 🩺 By Specialty (links to departments.html)
    3. 📍 By Location (future feature — show "Coming Soon" toast)
    4. ⭐ By Ratings (future feature — show "Coming Soon" toast)
    5. 📅 By Availability (links to departments.html#filter=free)
  - Bottom of sidebar: decorative stethoscope SVG icon (green, low opacity)

HERO BANNER (right side, top):
  - bg: linear-gradient(135deg, #1A3A1A, #0F2F0F)
  - border: 1px solid rgba(46,204,113,0.25), border-radius: 16px
  - Left content:
    * Heading (Syne, 28px, white): "FIND THE RIGHT"
    * Subheading (Syne, 28px, #2ECC71, bold): "DOCTOR. RIGHT NOW."
    * Body text (DM Sans, 14px, #7FA97F): "Browse 20+ specializations, check real-time availability."
    * CTA button: bg #2ECC71, color #0D1F0D, font-weight 700, border-radius 50px,
      padding 12px 28px, text "Find a Doctor Now", hover: bg #27AE60 + box-shadow glow
  - Right: placeholder area for doctor image (use a green gradient placeholder div, 
    or an <img> tag with src="images/hero-doctor.png" — students add their own image)
  - Decorative: 2–3 blurred green circles (position absolute, z-index 0)

FEATURED DOCTORS SECTION:
  - Section title: "Featured Doctors" (Syne, 22px, white)
  - 4-column grid of doctor cards (see Doctor Card spec below)
  - Show 4 hardcoded sample doctors (will be replaced dynamically in Phase 3)

DOCTOR CARD (used everywhere — define as reusable CSS class .doctor-card):
  - bg: #1A3A1A, border: 1px solid rgba(46,204,113,0.15)
  - border-radius: 14px, padding: 16px
  - overflow: hidden, position: relative
  - Hover: border-color rgba(46,204,113,0.5), box-shadow 0 0 20px rgba(46,204,113,0.15),
    translateY(-4px) — smooth 0.3s transition
  INSIDE THE CARD (top to bottom):
    1. Doctor photo — circular, 72px × 72px, border: 2px solid #2ECC71
       (use placeholder: bg #1F4A1F with a person icon)
    2. Availability badge (top-right corner, absolute):
       - "Free" → bg rgba(46,204,113,0.2), color #2ECC71, border 1px solid #2ECC71
       - "Busy" → bg rgba(243,156,18,0.2), color #F39C12, border 1px solid #F39C12
       - "On Leave" → bg rgba(231,76,60,0.2), color #E74C3C, border 1px solid #E74C3C
       - font-size: 11px, border-radius: 50px, padding: 3px 10px
    3. Doctor name (Syne, 14px, white, font-weight 600): "Dr. Sarah Khan"
    4. Star rating: ★ 4.9 (color #F1C40F, font-size 12px) — hardcode for now
    5. Specialty (DM Sans, 12px, #7FA97F): "Cardiology"
    6. Location row: 📍 icon + location text (12px, #7FA97F): "Dhaka"

FOOTER:
  - bg: #0A1F0A, border-top: 1px solid rgba(46,204,113,0.1)
  - Logo left + nav links center + copyright right
  - "© 2026 Doctor Finder Pro | Built with HTML · CSS · JavaScript"
  - All text: #4A6B4A, hover: #2ECC71

=== 2. css/style.css ===

- Paste the full CSS variables block from the DESIGN SYSTEM above
- Global reset: *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
- body: background #0D1F0D, color #E8F5E8, font-family var(--font-body)
- Background effect: body::before { content:''; position:fixed; top:-200px; right:-200px;
  width:600px; height:600px; background:radial-gradient(circle, rgba(46,204,113,0.08) 0%, transparent 70%);
  border-radius:50%; pointer-events:none; z-index:0; }
- Two-column layout: .layout { display:flex; min-height:100vh; }
  .sidebar { width:220px; flex-shrink:0; position:sticky; top:64px; height:calc(100vh - 64px); overflow-y:auto; }
  .main-content { flex:1; padding:24px; }
- All other component styles (navbar, hero, cards, badges, buttons, footer)
- Smooth scroll: html { scroll-behavior: smooth; }

=== 3. js/main.js ===

- Hamburger menu toggle for mobile (adds .open class to nav)
- Active nav link: compare window.location.pathname, add .active class
- Navbar scroll effect: on scroll > 10px, add .scrolled class (adds subtle shadow)
- Sidebar "Coming Soon" buttons: show a small toast notification
  Toast style: fixed bottom-right, bg #1A3A1A, border 1px solid #2ECC71,
  color white, border-radius 10px, padding 12px 20px, fade in/out animation
- Smooth scroll for all anchor href links
```

---

## 🔷 PHASE 2 PROMPT — Department Listing + Doctor Cards

```
(Doctor Finder Pro — Phase 2. Continuing from Phase 1 dark green theme.)

FILES TO CREATE:
1. departments.html
2. depts/cardiology.html (template — will be duplicated for all 20 depts)
3. data/doctors.js

=== departments.html ===

LAYOUT: Same sidebar + navbar + footer from index.html.

PAGE HEADER (inside main-content):
  - Breadcrumb: Home > Departments (small, #7FA97F)
  - Title (Syne, 28px, white): "All Medical Departments"
  - Subtitle (DM Sans, 14px, #7FA97F): "Select a specialty to browse available doctors"
  - Doctor count badge: "200+ Doctors · 20 Departments" (green pill)

DEPARTMENT GRID:
  - CSS Grid: repeat(auto-fill, minmax(240px, 1fr)), gap 16px
  - Each DEPARTMENT CARD (.dept-card):
    * bg: #1A3A1A, border: 1px solid rgba(46,204,113,0.15), border-radius: 14px
    * padding: 20px, cursor: pointer
    * Hover: border-color #2ECC71, translateY(-4px), box-shadow glow
    * Top: circular icon container (48px, bg rgba(46,204,113,0.1), icon color #2ECC71)
    * Dept name (Syne, 15px, white, font-weight 600)
    * Short description (DM Sans, 12px, #7FA97F, 1 line)
    * Bottom row: "10+ Doctors" badge (green) + "View →" link (#2ECC71)
    * onclick → navigate to that dept's HTML page

20 DEPARTMENTS with Font Awesome icons:
  1.  General Medicine      fa-user-md
  2.  Cardiology            fa-heart-pulse
  3.  Neurology             fa-brain
  4.  Orthopedics           fa-bone
  5.  Pediatrics            fa-baby
  6.  Gynecology            fa-venus
  7.  Dermatology           fa-hand-dots
  8.  Ophthalmology         fa-eye
  9.  ENT                   fa-ear-listen
  10. Psychiatry            fa-head-side-brain
  11. Psychology            fa-comments
  12. Sexology              fa-ribbon
  13. Endocrinology         fa-flask
  14. Gastroenterology      fa-stomach
  15. Oncology              fa-microscope
  16. Urology               fa-kidneys
  17. Pulmonology           fa-lungs
  18. Nephrology            fa-droplet
  19. Dental / Oral Health  fa-tooth
  20. Emergency Medicine    fa-truck-medical

=== depts/cardiology.html (TEMPLATE — duplicate for all 20) ===

LAYOUT: Same sidebar + navbar + footer.

DEPT HERO (top of main-content):
  - Breadcrumb: Home > Departments > Cardiology
  - Left: dept icon (large, 56px, green) + dept name (Syne, 26px) + description
  - Right: stats pill — "10 Doctors Available"

SEARCH + FILTER BAR (.search-filter-bar):
  - bg: #152815, border-radius: 12px, padding: 16px 20px
  - Flex row with gap
  - Search input:
    * bg: #1A3A1A, border: 1px solid rgba(46,204,113,0.2), border-radius: 50px
    * color white, placeholder color #4A6B4A
    * padding: 10px 16px 10px 40px (icon inside left)
    * Font Awesome search icon inside (absolute position)
    * Focus: border-color #2ECC71, box-shadow 0 0 0 3px rgba(46,204,113,0.1)
    * id="search-input", placeholder="Search doctor by name..."
  - Filter dropdown:
    * Same dark style as input
    * id="filter-select"
    * Options: All Doctors | 🟢 Available Now | 🟡 Busy | 🔴 On Leave
  - Results count: "Showing 10 doctors" (small text, #7FA97F, updates via JS)

DOCTORS GRID (#doctors-grid):
  - CSS Grid: repeat(auto-fill, minmax(260px, 1fr)), gap 16px
  - Each DOCTOR CARD (full version, more detail than homepage cards):
    .doctor-card { bg #1A3A1A, border 1px solid rgba(46,204,113,0.15),
                   border-radius 14px, padding 20px, position relative }
    INSIDE (top to bottom):
      1. Top row: circular photo (80px, border 2px solid #2ECC71) 
                  + availability badge (absolute top-right)
      2. Name: "Dr. [Name]" (Syne, 16px, white, font-weight 700)
      3. Specialization: "Cardiology — Interventional" (12px, #2ECC71)
      4. Qualifications: "MBBS, MD, FCPS" (12px, #7FA97F)
      5. Divider line (rgba(46,204,113,0.1))
      6. Info rows (each: icon + text, 12px, #7FA97F):
         📅 Schedule: "Sat–Thu, 9AM–2PM"
         🏥 Hospital: "National Heart Foundation, Dhaka"
         💵 Fee: "৳ 800–1200 per consultation"
      7. [Book / Contact] button:
         Full width, bg #2ECC71, color #0D1F0D, font-weight 700,
         border-radius 50px, padding 10px, hover bg #27AE60
    DATA ATTRIBUTES: data-name="..." data-status="free|busy|on-leave"

=== data/doctors.js ===

Structure (pure browser JS — no import/export):
window.DOCTORS = {
  cardiology: [
    {
      id: "card-001",
      name: "Dr. Farida Hossain",
      photo: "../images/placeholder-doctor.jpg",
      specialization: "Cardiology — Interventional",
      qualifications: "MBBS, MD (Cardiology), FCPS",
      experience: "12 years",
      schedule: "Sat–Thu, 9AM–2PM",
      status: "free",           // "free" | "busy" | "on-leave"
      hospital: "National Heart Foundation",
      address: "Mirpur, Dhaka",
      fee: "৳ 800–1200",
      phone: "+880-1XXX-XXXXXX"
    },
    // ... 9 more doctors
  ],
  neurology: [ /* 10 doctors */ ],
  // ... all 20 departments
};

NAMING: Use realistic Bangladeshi names.
Hospitals: Use real Bangladeshi hospitals
  (Square Hospital, Dhaka Medical, BIRDEM, National Heart Foundation,
   Bangabandhu Sheikh Mujib Medical University, Popular Medical, etc.)
Fees: realistic BDT ranges (500–3000 range depending on specialty)
Status distribution per dept: ~5 free, ~3 busy, ~2 on-leave (mix it up)
```

---

## 🔷 PHASE 3 PROMPT — JavaScript Functionality

```
(Doctor Finder Pro — Phase 3: JS Features. Dark green theme continues.)

FILES TO CREATE:
1. js/render.js       — Dynamic card rendering
2. js/search.js       — Live search
3. js/filter.js       — Availability filter
4. js/availability.js — Status toggle (demo)

=== js/render.js ===

function getDeptFromURL() {
  // Extract dept name from filename e.g. "cardiology.html" → "cardiology"
  const path = window.location.pathname;
  const filename = path.split('/').pop().replace('.html','');
  return filename;
}

function createDoctorCard(doctor) {
  // Returns HTML string for one doctor card
  // Uses all fields from doctors.js data object
  // Status badge: "free" → green badge, "busy" → yellow, "on-leave" → red
  // Badge text: "Free" | "Busy" | "On Leave"
  // All card HTML must match the .doctor-card structure defined in Phase 2
}

function renderDoctors(dept, filterStatus = 'all', searchQuery = '') {
  const grid = document.getElementById('doctors-grid');
  if (!window.DOCTORS || !window.DOCTORS[dept]) {
    grid.innerHTML = '<p class="no-results">No doctor data found.</p>';
    return;
  }
  let doctors = window.DOCTORS[dept];
  // 1. Filter by status
  if (filterStatus !== 'all') {
    doctors = doctors.filter(d => d.status === filterStatus);
  }
  // 2. Filter by search query (name match, case insensitive)
  if (searchQuery.trim()) {
    const q = searchQuery.toLowerCase();
    doctors = doctors.filter(d => d.name.toLowerCase().includes(q));
  }
  // 3. Render or show empty state
  if (doctors.length === 0) {
    grid.innerHTML = `
      <div class="no-results">
        <i class="fa-solid fa-user-slash"></i>
        <p>No doctors found. Try a different search.</p>
      </div>`;
  } else {
    grid.innerHTML = doctors.map(createDoctorCard).join('');
  }
  // 4. Update results count text
  document.getElementById('results-count').textContent =
    'Showing ' + doctors.length + ' doctor' + (doctors.length !== 1 ? 's' : '');
}

// Call on page load
document.addEventListener('DOMContentLoaded', () => {
  const dept = getDeptFromURL();
  renderDoctors(dept);
});

=== js/search.js ===

- Listen to input event on #search-input
- Debounce: wait 300ms after user stops typing before filtering
- On each search: call renderDoctors(dept, currentFilter, searchValue)
- currentFilter = document.getElementById('filter-select').value
- Show a small animated loading spinner briefly (CSS only) before results appear

=== js/filter.js ===

- Listen to change event on #filter-select
- On change: call renderDoctors(dept, selectedValue, currentSearch)
- currentSearch = document.getElementById('search-input').value
- Smooth transition: grid fades out (opacity 0, 150ms) → renders → fades in

=== js/availability.js ===

- Each doctor card rendered by render.js gets a [Toggle Status] button
  (small, ghost style — border #2ECC71, color #2ECC71, bg transparent)
  Only show this button if URL contains "?demo=true" (demo mode only)
- Clicking cycles: free → busy → on-leave → free
- Updates: window.DOCTORS data, badge class, badge text
- Shows a toast (bottom-right):
  "Status updated (Demo mode — not saved to server)"
  Toast style: bg #1A3A1A, border 1px solid #2ECC71, color white,
  border-radius 10px, padding 12px 20px, slide-in animation from right

=== INTEGRATION (add to bottom of every dept HTML page) ===
<script src="../data/doctors.js"></script>
<script src="../js/render.js"></script>
<script src="../js/search.js"></script>
<script src="../js/filter.js"></script>
<script src="../js/availability.js"></script>
<script src="../js/main.js"></script>
```

---

## 🔷 PHASE 4 PROMPT — Responsive Design + About + Contact

```
(Doctor Finder Pro — Phase 4: Final Polish. Dark green theme.)

=== RESPONSIVE CSS (add to style.css) ===

/* Tablet — max-width: 1024px */
@media (max-width: 1024px) {
  .sidebar { width: 180px; }
  .doctors-grid { grid-template-columns: repeat(2, 1fr); }
  .dept-grid { grid-template-columns: repeat(3, 1fr); }
}

/* Mobile — max-width: 768px */
@media (max-width: 768px) {
  .sidebar { display: none; }           /* hide sidebar */
  .sidebar.mobile-open { display: flex; /* shown when hamburger tapped */
    position: fixed; left: 0; top: 64px; height: 100vh;
    z-index: 100; width: 260px; box-shadow: 4px 0 20px rgba(0,0,0,0.5); }
  .main-content { padding: 16px; }
  .doctors-grid { grid-template-columns: 1fr; }
  .dept-grid { grid-template-columns: repeat(2, 1fr); }
  .hero-banner { flex-direction: column; }
  .hero-banner .hero-image { display: none; }
  .search-filter-bar { flex-direction: column; gap: 10px; }
  .navbar-links { display: none; }
  .navbar-icons { gap: 8px; }
  .hamburger { display: flex; }         /* show hamburger on mobile */
}

/* Small mobile — max-width: 480px */
@media (max-width: 480px) {
  .dept-grid { grid-template-columns: 1fr; }
  .featured-grid { grid-template-columns: repeat(2, 1fr); }
}

=== about.html ===

LAYOUT: Same sidebar + navbar + footer.
SECTIONS:
1. Page header: "About Doctor Finder Pro"
2. Project overview card (dark card, green border):
   - What it does, why built, social impact in Bangladesh
3. Features list (icon grid):
   20+ Departments | 200+ Doctors | Live Availability
   Free to Use | Mobile Friendly | No Login Required
4. Tech stack section (horizontal pill badges):
   HTML5 | CSS3 | JavaScript | VS Code | Git/GitHub
   Google Fonts | Font Awesome | Responsive Design
5. Team section (4 cards):
   Each card: placeholder avatar (green circle) + name + role
   Roles: Project Lead | Frontend Developer | UI Designer | Content Manager

=== contact.html ===

LAYOUT: Same sidebar + navbar + footer.
CONTACT FORM (dark card, centered, max-width 600px):
  - All inputs: dark bg #1A3A1A, border rgba(46,204,113,0.2),
    color white, focus: border #2ECC71 + green glow
  - Fields: Full Name | Email Address | Subject | Message (textarea, 5 rows)
  - Submit button: full width, green, "Send Message"
  - JS Validation (inline, no library):
    * All fields required
    * Email format: must contain @ and .
    * On invalid: red border + error message below field
    * On success: hide form, show success card:
      Green checkmark icon + "Message received!"
      + "This is a demo — messages are not actually sent."

=== FINAL FOLDER STRUCTURE ===

DoctorFinderPro/
├── index.html
├── departments.html
├── about.html
├── contact.html
├── depts/
│   ├── general-medicine.html
│   ├── cardiology.html
│   ├── neurology.html
│   ├── orthopedics.html
│   ├── pediatrics.html
│   ├── gynecology.html
│   ├── dermatology.html
│   ├── ophthalmology.html
│   ├── ent.html
│   ├── psychiatry.html
│   ├── psychology.html
│   ├── sexology.html
│   ├── endocrinology.html
│   ├── gastroenterology.html
│   ├── oncology.html
│   ├── urology.html
│   ├── pulmonology.html
│   ├── nephrology.html
│   ├── dental.html
│   └── emergency.html
├── css/
│   └── style.css
├── js/
│   ├── main.js
│   ├── render.js
│   ├── search.js
│   ├── filter.js
│   └── availability.js
├── data/
│   └── doctors.js
├── images/
│   └── (add doctor photos here — placeholder ok)
└── README.md

=== README.md ===
# Doctor Finder Pro
> A responsive web platform to find medical specialists in Bangladesh.

## Features
- Browse 20+ medical departments
- View 200+ doctor profiles
- Live search by doctor name
- Filter by availability (Free / Busy / On Leave)
- Fully responsive (mobile, tablet, desktop)
- No login required — free to use

## Tech Stack
HTML5 · CSS3 · JavaScript (ES6+) · Font Awesome · Google Fonts

## How to Run
1. Download/clone this repository
2. Open `index.html` in any browser
3. No server or installation needed

## Team
- [Name 1] — Project Lead
- [Name 2] — Frontend Developer
- [Name 3] — UI Designer
- [Name 4] — Content Manager

## Course
CSE — Web Development Group Project | [University Name] | 2026
```

---

## ✅ UI থেকে যা যা নেওয়া হয়েছে এই prompt-এ

| UI Element | Prompt-এ কোথায় আছে |
|---|---|
| Dark green background | CSS variables `--bg-darkest`, `--bg-dark` |
| Left sidebar with filters | Phase 1 — SIDEBAR section |
| Logo style (D+ icon) | Phase 1 — NAVBAR section |
| Doctor cards with circular photo | Phase 2 — DOCTOR CARD spec |
| Availability badge (corner) | Phase 2 + Phase 3 render.js |
| Star rating display | Phase 2 doctor card |
| Location with 📍 icon | Phase 2 doctor card |
| Green CTA button style | Phase 1 — button CSS |
| Search input dark style | Phase 2 — SEARCH BAR |
| Featured Doctors section | Phase 1 — homepage |

## ⛔ UI থেকে যা বাদ দেওয়া হয়েছে

| Removed | কারণ |
|---|---|
| "-30% OFF" banner | Payment নেই project-এ |
| Appointments nav link | Backend ছাড়া সম্ভব না |
| By Ratings filter (functional) | Data নেই — "Coming Soon" রাখা হয়েছে |
| By Location filter (functional) | Scope-এর বাইরে — "Coming Soon" রাখা হয়েছে |
