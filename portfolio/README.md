# Indhu B — Personal Portfolio Website

A clean, modern, and responsive **Personal Portfolio Website** built with pure **HTML5**, **CSS3**, and **Vanilla JavaScript** (no frameworks). Designed to showcase Indhu B's background, technical skills, projects, education, achievements, and contact information to recruiters.

---

## Project Overview

This portfolio presents Indhu B as a B.Tech undergraduate interested in software development and programming. It includes light and dark themes, interactive project filtering and detail modals, scroll-reveal animations, and client-side contact form validation.

---

## Features

- **Responsive Design:** Adapts cleanly across mobile, tablet, and desktop screens with a collapsible hamburger menu.
- **Light & Dark Mode:** Toggleable theme persisted in `localStorage`.
- **Smooth Scrolling & Active Navigation:** Smooth section transitions and automatic active link highlighting while scrolling.
- **Scroll Reveal Animations & Back-to-Top:** Subtle entrance transitions and quick return-to-top navigation.
- **Interactive Project Cards:** Category filtering (`All Projects`, `Web`, `Application`) plus an interactive Project Details modal.
- **Honest Contact Form Validation:** Validates Full Name, Email Address, Subject, and Message, and provides a pre-filled `mailto:` action instead of pretending to send without a backend.
- **Dynamic Footer Year:** Automatically displays the current year.

---

## Technologies Used

- **HTML5** (Semantic markup & accessible forms)
- **CSS3** (Custom properties, CSS Grid, Flexbox, animations, Light/Dark themes)
- **Vanilla JavaScript (ES6+)** (DOM manipulation, `IntersectionObserver`, `localStorage`, form validation)

---

## Folder Structure

```text
portfolio/
│
├── index.html
├── style.css
├── script.js
├── README.md
├── .gitignore
│
└── assets/
    ├── images/
    │   └── profile.jpg
    └── icons/
        ├── favicon.svg
        ├── java.svg
        └── python.svg
```

---

## Installation Instructions

1. Clone or download the repository:
   ```bash
   git clone https://github.com/indhu-123-c/indhu-portfolio.git
   ```
2. Navigate into the project folder:
   ```bash
   cd indhu-portfolio
   ```
   *(Or open your local `portfolio/` folder directly.)*

---

## How to Run Locally

### Option 1: Open in Browser
Double-click `index.html` to open it in Chrome, Edge, or Firefox.

### Option 2: Run a Local Development Server
If Python is installed, start a local server inside the `portfolio/` directory:

```bash
python -m http.server 8000
```

Then open [http://localhost:8000](http://localhost:8000) in your browser.

---

## Customization Notes

- **Profile Photograph:** Replace `assets/images/profile.jpg` with your own square portrait photo.
- **Education Fields:** Edit the College Name, Branch, and Academic Year inside `#education` in `index.html`.
- **Project & Achievement Links:** Replace `href="#"` placeholders and remove `data-placeholder="true"` in `index.html` once your project repositories, live demos, and certificate links are ready.

---

## GitHub Repository Information

- **Repository Name:** `indhu-portfolio`
- **Repository URL:** `https://github.com/indhu-123-c/indhu-portfolio.git`
- **Branch:** `main`

---

## Live Website URL

Once deployed via **GitHub Pages** (`Settings -> Pages -> Deploy from a branch -> main / (root)`):

- **Live URL:** [https://indhu-123-c.github.io/indhu-portfolio/](https://indhu-123-c.github.io/indhu-portfolio/)
