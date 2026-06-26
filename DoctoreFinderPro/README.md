# Doctor Finder Pro

> A responsive web platform to find medical specialists in Bangladesh.

![Status](https://img.shields.io/badge/status-active-success.svg)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black)

A dark-themed, mobile-friendly directory of 200+ doctors across 20+ departments in Bangladesh. Browse by specialty, search by name, filter by availability, and see real-time status — all without logging in.

---

## ✨ Features

- **20+ Medical Departments** — From Cardiology to Dental, covering the full spectrum of care
- **200+ Doctor Profiles** — Realistic Bangladeshi names, qualifications, and hospitals
- **Live Search** — Debounced name search across all departments (300ms)
- **Availability Filter** — Filter by Free / Busy / On Leave status
- **Cross-Department Modal Search** — Find any doctor by name from any page
- **Fully Responsive** — Mobile, tablet, and desktop layouts
- **No Login Required** — Free to use, no sign-up
- **Demo Mode** — Append `?demo=true` to any department URL to enable the [Toggle Status] button

---

## 🛠️ Tech Stack

- **HTML5** — Semantic markup
- **CSS3** — Custom properties, grid, flexbox, animations, responsive
- **JavaScript (ES6+)** — Vanilla, no frameworks
- **Google Fonts** — Syne (headings) + DM Sans (body)
- **Font Awesome 6** — Icons

---

## 📂 Folder Structure

```
DoctorFinderPro/
├── index.html                  # Homepage (hero + featured doctors)
├── departments.html            # All 20 departments grid
├── about.html                  # About + team
├── contact.html                # Contact form (with validation)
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
│   └── style.css               # Master stylesheet
├── js/
│   ├── main.js                 # Navbar, sidebar, modal, toast
│   ├── render.js               # Doctor card rendering
│   ├── search.js               # Debounced live search
│   ├── filter.js               # Availability filter
│   └── availability.js         # Demo-mode status toggle
├── data/
│   └── doctors.js              # 200 doctors, 20 departments
├── images/                     # (placeholder folder)
└── README.md
```

---

## 🚀 How to Run

1. **Download** or clone this repository
2. **Open** `index.html` in any modern browser (Chrome, Firefox, Edge, Safari)
3. **No server, no build step, no installation required**

That's it. The site is fully static.

### Optional: Demo Mode

Visit any department page with `?demo=true` to enable the [Toggle Status] button on each card:

```
depts/cardiology.html?demo=true
```

Click to cycle doctor status: Free → Busy → On Leave → Free. A toast confirms the change. (Changes live only in browser memory — not persisted.)

---

## 🎨 Design System

- **Theme:** Dark forest green (`#0D1F0D` → `#1A3A1A`) with bright green accent (`#2ECC71`)
- **Typography:** Syne for headings, DM Sans for body
- **Status colors:** Green (Free) / Yellow (Busy) / Red (On Leave)
- **Effects:** Subtle glow orbs in background, hover lift on cards, smooth transitions

---

## 👥 Team

- **Sabbir Hossain** — Project Lead
- **Nusrat Jahan** — Frontend Developer
- **Fahim Ahmed** — UI/UX Designer
- **Tasnim Rahman** — Content Manager

---

## 📚 Course

CSE — Web Development Group Project · 2026

---

## 📝 License

This is an educational project. Doctor names, qualifications, and data are fictional samples built for demonstration purposes.
