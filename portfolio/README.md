# Indhu B. — Personal Portfolio Website

A modern, responsive personal portfolio website built using pure **HTML5**, **CSS3**, and **Vanilla JavaScript** (no frameworks or external UI libraries).

## Overview

This portfolio showcases the academic profile, programming skills, projects, education timeline, and contact details of **Indhu B.**, a B.Tech student in **CSE (AI & ML)** at **Kuppam Engineering College**.

## Features

- **Modern Responsive Design** — Looks clean on mobile, tablet, and desktop screens.
- **Light & Dark Theme Toggle** — Remembers user preference with `localStorage` and detects system preference.
- **Current Education Highlight Card** — Clearly displays degree, branch, current year, semester placeholder, college, academic year, and status in an easy-to-edit layout.
- **Honest Skill Cards** — Dedicated cards for **Python** and **Java** with vector icons and focus indicators (no fabricated proficiency percentages).
- **Interactive Projects Section** — Category filter tabs and accessible project detail modals for:
  - Smart College Permission System
  - Smart Medicine Reminder Application
  - Personal Portfolio Website
- **Education Timeline** — Current B.Tech entry plus editable placeholders for Intermediate (12th) and Secondary School (10th).
- **Certifications & Achievements Section** — Filterable showcase with editable template cards.
- **Contact Form with Client-Side Validation** — Validates name, email, subject, and message in the browser and honestly offers a pre-filled `mailto:` link since no backend server is configured.
- **Smooth UX Enhancements** — Mobile hamburger menu, active navigation highlighting, scroll reveal animations (`prefers-reduced-motion` aware), back-to-top button, and dynamic footer year.

## Technologies Used

- **HTML5** (Semantic markup & accessibility attributes)
- **CSS3** (Custom properties, Flexbox, Grid, responsive media queries, transitions)
- **Vanilla JavaScript (ES6+)** (DOM manipulation, `IntersectionObserver`, `localStorage`, form validation)

## Folder Structure

```text
portfolio/
├── index.html
├── style.css
├── script.js
├── README.md
├── .gitignore
└── assets/
    ├── images/
    │   └── profile.jpg
    └── icons/
        ├── favicon.svg
        ├── python.svg
        └── java.svg
```

## Installation & Running Locally

1. **Clone the repository**
   ```bash
   git clone https://github.com/indhu-123-c/indhu-portfolio.git
   cd indhu-portfolio
   ```

2. **Open in browser**
   - Double-click `index.html`, **or**
   - Use VS Code's **Live Server** extension (`Right-click index.html` → `Open with Live Server`).

## Customizing Your Details

- **Profile photo:** Replace `assets/images/profile.jpg` with your own square portrait photo.
- **Current semester & previous education:** Search for `[Semester` or `[Year` in `index.html` and replace placeholders.
- **Project links:** Update `repoUrl` and `demoUrl` inside `PROJECTS` in `script.js` and the matching links/badges in `index.html`.
- **Certifications & achievements:** Edit or duplicate `.cert-card` entries in `index.html`.

## GitHub Repository & Live Website

- **GitHub Profile:** https://github.com/indhu-123-c
- **Repository URL:** https://github.com/indhu-123-c/indhu-portfolio
- **Live Website URL (GitHub Pages):** https://indhu-123-c.github.io/indhu-portfolio/

## Contact

- **Email:** indhub568@gmail.com
- **LinkedIn:** https://www.linkedin.com/in/indhu-b-45a64443b/
- **GitHub:** https://github.com/indhu-123-c

---

*Built with HTML5, CSS3, and Vanilla JavaScript.*
