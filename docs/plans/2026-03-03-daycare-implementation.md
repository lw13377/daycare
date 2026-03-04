# Daycare Website Implementation Plan

> **For Claude:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task.

**Goal:** Build a polished, 8-page daycare website with warm, friendly design — plain HTML/CSS/JS, no build tools.

**Architecture:** Multi-page static site. Shared navbar and footer injected via `nav.js`. Single stylesheet `css/styles.css` with CSS custom properties for theming. `main.js` handles page-specific interactions (lightbox, tabs, accordion, form validation). Mobile-first responsive using media queries.

**Tech Stack:** HTML5, CSS3 (custom properties, flexbox, grid), vanilla JavaScript (ES6+), Google Fonts (Nunito, Open Sans)

**Design doc:** `docs/plans/2026-03-03-daycare-design.md`

---

## Task 1: CSS Foundation & Custom Properties

**Files:**
- Create: `css/styles.css`

**Step 1: Create the stylesheet with reset, custom properties, and base typography**

```css
/* css/styles.css */

/* ── Reset ── */
*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

/* ── Custom Properties ── */
:root {
  --color-primary: #F4A825;
  --color-secondary: #4CAF7D;
  --color-accent: #5BABF0;
  --color-bg: #FFFDF5;
  --color-text: #2D2D2D;
  --color-white: #FFFFFF;
  --color-light-gray: #F0EDE6;
  --radius: 14px;
  --shadow: 0 4px 16px rgba(0,0,0,0.08);
  --shadow-lg: 0 8px 32px rgba(0,0,0,0.12);
  --font-heading: 'Nunito', sans-serif;
  --font-body: 'Open Sans', sans-serif;
  --max-width: 1200px;
  --nav-height: 72px;
}

/* ── Base ── */
html { scroll-behavior: smooth; }

body {
  font-family: var(--font-body);
  color: var(--color-text);
  background: var(--color-bg);
  line-height: 1.6;
  -webkit-font-smoothing: antialiased;
}

h1, h2, h3, h4 { font-family: var(--font-heading); font-weight: 700; line-height: 1.2; }
h1 { font-size: clamp(2rem, 5vw, 3.2rem); }
h2 { font-size: clamp(1.5rem, 3.5vw, 2.2rem); }
h3 { font-size: clamp(1.1rem, 2.5vw, 1.4rem); }

a { color: var(--color-accent); text-decoration: none; transition: color 0.2s; }
a:hover { color: var(--color-primary); }

img { max-width: 100%; display: block; }

/* ── Utility ── */
.container { max-width: var(--max-width); margin: 0 auto; padding: 0 1.5rem; }
.section { padding: 5rem 0; }
.section-title { text-align: center; margin-bottom: 3rem; }
.section-title span { color: var(--color-primary); }
.btn {
  display: inline-block; padding: 0.85rem 2rem; border-radius: 50px;
  font-family: var(--font-heading); font-weight: 700; font-size: 1rem;
  cursor: pointer; border: none; transition: transform 0.2s, box-shadow 0.2s;
}
.btn:hover { transform: translateY(-2px); box-shadow: var(--shadow-lg); }
.btn-primary { background: var(--color-primary); color: var(--color-white); }
.btn-secondary { background: var(--color-secondary); color: var(--color-white); }
.btn-accent { background: var(--color-accent); color: var(--color-white); }
```

**Step 2: Verify** — Open any HTML file that links this stylesheet; confirm fonts load and variables apply.

**Step 3: Commit**
```bash
git add css/styles.css
git commit -m "feat: add CSS foundation with custom properties, reset, typography, utilities"
```

---

## Task 2: Shared Nav & Footer (`nav.js`)

**Files:**
- Create: `js/nav.js`

**Step 1: Write nav.js that injects navbar and footer into every page**

The script detects the current page from `window.location.pathname` to highlight the active link. It also handles the mobile hamburger toggle.

```js
// js/nav.js
(function () {
  const pages = [
    { href: 'index.html', label: 'Home' },
    { href: 'gallery.html', label: 'Gallery' },
    { href: 'teachers.html', label: 'Teachers' },
    { href: 'programs.html', label: 'Programs' },
    { href: 'schedule.html', label: 'Schedule' },
    { href: 'testimonials.html', label: 'Reviews' },
    { href: 'contact.html', label: 'Contact' },
    { href: 'faq.html', label: 'FAQ' },
  ];

  const current = location.pathname.split('/').pop() || 'index.html';

  const navLinks = pages
    .map(p => `<a href="${p.href}" class="nav-link${current === p.href ? ' active' : ''}">${p.label}</a>`)
    .join('');

  const navHTML = `
    <nav class="navbar" id="navbar">
      <div class="container nav-container">
        <a href="index.html" class="nav-logo">🌻 Sunshine Daycare</a>
        <button class="nav-hamburger" id="nav-hamburger" aria-label="Toggle menu">
          <span></span><span></span><span></span>
        </button>
        <div class="nav-links" id="nav-links">${navLinks}</div>
      </div>
    </nav>
  `;

  const footerHTML = `
    <footer class="footer">
      <div class="container footer-container">
        <div class="footer-info">
          <h3>🌻 Sunshine Daycare</h3>
          <p>123 Maple Street, Springfield, IL 62704</p>
          <p>Phone: (555) 123-4567</p>
          <p>Hours: Mon–Fri 7:00 AM – 6:00 PM</p>
        </div>
        <div class="footer-social">
          <a href="#" aria-label="Facebook">Facebook</a>
          <a href="#" aria-label="Instagram">Instagram</a>
        </div>
        <div class="footer-copy">
          <p>&copy; ${new Date().getFullYear()} Sunshine Daycare. All rights reserved.</p>
        </div>
      </div>
    </footer>
  `;

  // Inject
  document.body.insertAdjacentHTML('afterbegin', navHTML);
  document.body.insertAdjacentHTML('beforeend', footerHTML);

  // Hamburger toggle
  const hamburger = document.getElementById('nav-hamburger');
  const navLinksEl = document.getElementById('nav-links');
  hamburger.addEventListener('click', () => {
    navLinksEl.classList.toggle('open');
    hamburger.classList.toggle('open');
  });

  // Close menu on link click (mobile)
  navLinksEl.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
      navLinksEl.classList.remove('open');
      hamburger.classList.remove('open');
    });
  });
})();
```

**Step 2: Add navbar and footer CSS to `css/styles.css`**

Append these styles for the navbar (sticky, responsive) and footer:

```css
/* ── Navbar ── */
.navbar {
  position: sticky; top: 0; z-index: 1000;
  background: var(--color-white);
  box-shadow: 0 2px 8px rgba(0,0,0,0.06);
  height: var(--nav-height);
}
.nav-container {
  display: flex; align-items: center; justify-content: space-between;
  height: 100%;
}
.nav-logo {
  font-family: var(--font-heading); font-size: 1.4rem; font-weight: 800;
  color: var(--color-text);
}
.nav-logo:hover { color: var(--color-primary); }
.nav-links { display: flex; gap: 0.25rem; }
.nav-link {
  padding: 0.5rem 0.75rem; border-radius: 8px;
  font-family: var(--font-heading); font-weight: 600; font-size: 0.9rem;
  color: var(--color-text); transition: background 0.2s, color 0.2s;
}
.nav-link:hover { background: var(--color-light-gray); color: var(--color-primary); }
.nav-link.active { background: var(--color-primary); color: var(--color-white); }
.nav-hamburger {
  display: none; flex-direction: column; gap: 5px;
  background: none; border: none; cursor: pointer; padding: 0.5rem;
}
.nav-hamburger span {
  display: block; width: 24px; height: 2px; background: var(--color-text);
  transition: transform 0.3s, opacity 0.3s;
}
.nav-hamburger.open span:nth-child(1) { transform: rotate(45deg) translate(5px, 5px); }
.nav-hamburger.open span:nth-child(2) { opacity: 0; }
.nav-hamburger.open span:nth-child(3) { transform: rotate(-45deg) translate(5px, -5px); }

@media (max-width: 768px) {
  .nav-hamburger { display: flex; }
  .nav-links {
    display: none; flex-direction: column; position: absolute;
    top: var(--nav-height); left: 0; right: 0;
    background: var(--color-white); padding: 1rem;
    box-shadow: var(--shadow);
  }
  .nav-links.open { display: flex; }
  .nav-link { padding: 0.75rem 1rem; font-size: 1rem; }
}

/* ── Footer ── */
.footer {
  background: var(--color-text); color: var(--color-white);
  padding: 3rem 0 1.5rem;
}
.footer-container {
  display: grid; grid-template-columns: 2fr 1fr; gap: 2rem;
}
.footer-info h3 { margin-bottom: 0.75rem; }
.footer-info p { opacity: 0.8; margin-bottom: 0.25rem; font-size: 0.95rem; }
.footer-social { display: flex; flex-direction: column; gap: 0.5rem; }
.footer-social a { color: var(--color-primary); font-weight: 600; }
.footer-copy {
  grid-column: 1 / -1; text-align: center;
  border-top: 1px solid rgba(255,255,255,0.1);
  padding-top: 1.5rem; margin-top: 1rem; opacity: 0.6; font-size: 0.85rem;
}
@media (max-width: 768px) {
  .footer-container { grid-template-columns: 1fr; text-align: center; }
  .footer-social { flex-direction: row; justify-content: center; }
}
```

**Step 3: Verify** — Create a minimal HTML page that loads both scripts; confirm navbar renders with all 8 links, footer shows, hamburger works at mobile width.

**Step 4: Commit**
```bash
git add js/nav.js css/styles.css
git commit -m "feat: add shared navbar and footer with responsive hamburger menu"
```

---

## Task 3: Home Page (`index.html`)

**Files:**
- Create: `index.html`

**Step 1: Build the home page with hero, feature cards, and wave divider**

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Sunshine Daycare — Where Little Ones Shine</title>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link href="https://fonts.googleapis.com/css2?family=Nunito:wght@600;700;800&family=Open+Sans:wght@400;600&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="css/styles.css">
</head>
<body>
  <!-- Nav injected by nav.js -->

  <section class="hero">
    <div class="container hero-content">
      <h1>Where Little Ones <span>Shine</span> ✨</h1>
      <p class="hero-subtitle">A safe, nurturing, and fun environment where your child grows through play, creativity, and discovery.</p>
      <a href="contact.html" class="btn btn-primary">Enroll Now</a>
    </div>
    <div class="hero-wave">
      <svg viewBox="0 0 1440 120" preserveAspectRatio="none"><path fill="var(--color-bg)" d="M0,64 C360,120 1080,0 1440,64 L1440,120 L0,120 Z"></path></svg>
    </div>
  </section>

  <section class="section features">
    <div class="container">
      <h2 class="section-title">Why Parents <span>Love</span> Us</h2>
      <div class="features-grid">
        <div class="feature-card">
          <div class="feature-icon">🎨</div>
          <h3>Creative Learning</h3>
          <p>Art, music, and hands-on projects that spark imagination and build confidence every single day.</p>
        </div>
        <div class="feature-card">
          <div class="feature-icon">🛡️</div>
          <h3>Safe & Secure</h3>
          <p>Licensed facility with background-checked staff, secure entry, and live parent updates.</p>
        </div>
        <div class="feature-card">
          <div class="feature-icon">🌱</div>
          <h3>Growth Focused</h3>
          <p>Age-appropriate programs designed by early childhood experts to develop social, motor, and cognitive skills.</p>
        </div>
      </div>
    </div>
  </section>

  <section class="section cta-section">
    <div class="container" style="text-align:center;">
      <h2>Ready to Give Your Child the <span>Best Start</span>?</h2>
      <p style="margin: 1rem 0 2rem; font-size: 1.1rem; opacity: 0.8;">Schedule a tour or start the enrollment process today.</p>
      <a href="contact.html" class="btn btn-secondary">Get in Touch</a>
    </div>
  </section>

  <!-- Footer injected by nav.js -->
  <script src="js/nav.js"></script>
  <script src="js/main.js"></script>
</body>
</html>
```

**Step 2: Add hero and features CSS to `css/styles.css`**

```css
/* ── Hero ── */
.hero {
  background: linear-gradient(135deg, #FFF3D4 0%, #D4F0E8 50%, #D4E8F7 100%);
  padding: 8rem 0 0; position: relative; text-align: center;
  min-height: 70vh; display: flex; flex-direction: column; justify-content: center;
}
.hero-content { position: relative; z-index: 1; }
.hero h1 span { color: var(--color-primary); }
.hero-subtitle {
  font-size: clamp(1rem, 2.5vw, 1.3rem);
  max-width: 600px; margin: 1.5rem auto 2.5rem; opacity: 0.8;
}
.hero-wave { position: relative; margin-top: auto; line-height: 0; }
.hero-wave svg { width: 100%; height: 80px; }

/* ── Features ── */
.features-grid {
  display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 2rem;
}
.feature-card {
  background: var(--color-white); border-radius: var(--radius);
  padding: 2.5rem 2rem; text-align: center; box-shadow: var(--shadow);
  transition: transform 0.2s;
}
.feature-card:hover { transform: translateY(-4px); }
.feature-icon { font-size: 2.5rem; margin-bottom: 1rem; }
.feature-card h3 { margin-bottom: 0.75rem; }
.feature-card p { opacity: 0.75; font-size: 0.95rem; }

/* ── CTA Section ── */
.cta-section { background: var(--color-light-gray); }
```

**Step 3: Verify** — Open `index.html` in browser. Confirm hero gradient, wave SVG, 3 feature cards, CTA section, navbar, footer all render.

**Step 4: Commit**
```bash
git add index.html css/styles.css
git commit -m "feat: add home page with hero, feature cards, and CTA section"
```

---

## Task 4: Main JS & Scroll-to-Top (`js/main.js`)

**Files:**
- Create: `js/main.js`

**Step 1: Create main.js with scroll-to-top and page-specific interaction stubs**

```js
// js/main.js
(function () {
  // ── Scroll-to-Top Button ──
  const scrollBtn = document.createElement('button');
  scrollBtn.className = 'scroll-top-btn';
  scrollBtn.innerHTML = '↑';
  scrollBtn.setAttribute('aria-label', 'Scroll to top');
  document.body.appendChild(scrollBtn);

  window.addEventListener('scroll', () => {
    scrollBtn.classList.toggle('visible', window.scrollY > 400);
  });
  scrollBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  // ── Gallery Lightbox ──
  const galleryItems = document.querySelectorAll('.gallery-item');
  if (galleryItems.length) {
    const overlay = document.createElement('div');
    overlay.className = 'lightbox-overlay';
    overlay.innerHTML = '<button class="lightbox-close" aria-label="Close">&times;</button><div class="lightbox-content"></div>';
    document.body.appendChild(overlay);

    const content = overlay.querySelector('.lightbox-content');
    const closeBtn = overlay.querySelector('.lightbox-close');

    galleryItems.forEach(item => {
      item.addEventListener('click', () => {
        content.innerHTML = item.innerHTML;
        overlay.classList.add('active');
      });
    });
    closeBtn.addEventListener('click', () => overlay.classList.remove('active'));
    overlay.addEventListener('click', e => {
      if (e.target === overlay) overlay.classList.remove('active');
    });
  }

  // ── Programs Tabs ──
  const tabBtns = document.querySelectorAll('.tab-btn');
  const tabPanels = document.querySelectorAll('.tab-panel');
  if (tabBtns.length) {
    tabBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        tabBtns.forEach(b => b.classList.remove('active'));
        tabPanels.forEach(p => p.classList.remove('active'));
        btn.classList.add('active');
        document.getElementById(btn.dataset.tab).classList.add('active');
      });
    });
  }

  // ── FAQ Accordion ──
  const faqItems = document.querySelectorAll('.faq-item');
  faqItems.forEach(item => {
    const question = item.querySelector('.faq-question');
    question.addEventListener('click', () => {
      const isOpen = item.classList.contains('open');
      faqItems.forEach(i => i.classList.remove('open'));
      if (!isOpen) item.classList.add('open');
    });
  });

  // ── Contact Form Validation ──
  const contactForm = document.getElementById('contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', e => {
      e.preventDefault();
      let valid = true;
      contactForm.querySelectorAll('[required]').forEach(field => {
        const err = field.parentElement.querySelector('.field-error');
        if (!field.value.trim()) {
          valid = false;
          field.classList.add('invalid');
          if (err) err.textContent = 'This field is required';
        } else if (field.type === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(field.value)) {
          valid = false;
          field.classList.add('invalid');
          if (err) err.textContent = 'Please enter a valid email';
        } else {
          field.classList.remove('invalid');
          if (err) err.textContent = '';
        }
      });
      if (valid) {
        contactForm.innerHTML = '<div class="form-success"><h3>Thank You!</h3><p>We\'ll be in touch within 24 hours.</p></div>';
      }
    });
  }
})();
```

**Step 2: Add CSS for scroll-to-top, lightbox, tabs, accordion, form to `css/styles.css`**

```css
/* ── Scroll-to-Top ── */
.scroll-top-btn {
  position: fixed; bottom: 2rem; right: 2rem; z-index: 999;
  width: 48px; height: 48px; border-radius: 50%;
  background: var(--color-primary); color: var(--color-white);
  border: none; font-size: 1.3rem; cursor: pointer;
  opacity: 0; transform: translateY(20px);
  transition: opacity 0.3s, transform 0.3s;
  box-shadow: var(--shadow);
}
.scroll-top-btn.visible { opacity: 1; transform: translateY(0); }

/* ── Lightbox ── */
.lightbox-overlay {
  position: fixed; inset: 0; z-index: 2000;
  background: rgba(0,0,0,0.85); display: flex;
  align-items: center; justify-content: center;
  opacity: 0; pointer-events: none; transition: opacity 0.3s;
}
.lightbox-overlay.active { opacity: 1; pointer-events: auto; }
.lightbox-content {
  max-width: 90vw; max-height: 85vh;
  background: var(--color-white); border-radius: var(--radius);
  padding: 1.5rem; overflow: auto;
}
.lightbox-close {
  position: absolute; top: 1.5rem; right: 1.5rem;
  background: none; border: none; color: var(--color-white);
  font-size: 2.5rem; cursor: pointer;
}

/* ── Tabs ── */
.tabs { display: flex; gap: 0.5rem; justify-content: center; margin-bottom: 2rem; flex-wrap: wrap; }
.tab-btn {
  padding: 0.7rem 1.5rem; border-radius: 50px; border: 2px solid var(--color-primary);
  background: transparent; font-family: var(--font-heading); font-weight: 700;
  cursor: pointer; transition: background 0.2s, color 0.2s; font-size: 0.95rem;
  color: var(--color-text);
}
.tab-btn.active, .tab-btn:hover { background: var(--color-primary); color: var(--color-white); }
.tab-panel { display: none; }
.tab-panel.active { display: block; }

/* ── FAQ Accordion ── */
.faq-item {
  background: var(--color-white); border-radius: var(--radius);
  margin-bottom: 1rem; box-shadow: var(--shadow); overflow: hidden;
}
.faq-question {
  padding: 1.25rem 1.5rem; cursor: pointer;
  font-family: var(--font-heading); font-weight: 700; font-size: 1.05rem;
  display: flex; justify-content: space-between; align-items: center;
  transition: background 0.2s;
}
.faq-question::after { content: '+'; font-size: 1.4rem; transition: transform 0.3s; }
.faq-item.open .faq-question::after { transform: rotate(45deg); }
.faq-question:hover { background: var(--color-light-gray); }
.faq-answer {
  max-height: 0; overflow: hidden; transition: max-height 0.35s ease, padding 0.35s;
  padding: 0 1.5rem; font-size: 0.95rem; line-height: 1.7;
}
.faq-item.open .faq-answer { max-height: 300px; padding: 0 1.5rem 1.25rem; }

/* ── Contact Form ── */
.form-group { margin-bottom: 1.25rem; }
.form-group label {
  display: block; font-family: var(--font-heading); font-weight: 600;
  margin-bottom: 0.4rem; font-size: 0.95rem;
}
.form-group input, .form-group textarea, .form-group select {
  width: 100%; padding: 0.75rem 1rem; border: 2px solid var(--color-light-gray);
  border-radius: 10px; font-family: var(--font-body); font-size: 1rem;
  transition: border-color 0.2s; background: var(--color-white);
}
.form-group input:focus, .form-group textarea:focus, .form-group select:focus {
  outline: none; border-color: var(--color-accent);
}
.form-group input.invalid, .form-group textarea.invalid { border-color: #E74C3C; }
.field-error { color: #E74C3C; font-size: 0.8rem; margin-top: 0.25rem; }
.form-success { text-align: center; padding: 3rem; }
.form-success h3 { color: var(--color-secondary); margin-bottom: 0.5rem; }
```

**Step 3: Verify** — Open `index.html`, scroll down, confirm scroll-to-top button appears after 400px scroll.

**Step 4: Commit**
```bash
git add js/main.js css/styles.css
git commit -m "feat: add main.js with scroll-to-top, lightbox, tabs, accordion, form validation"
```

---

## Task 5: Gallery Page (`gallery.html`)

**Files:**
- Create: `gallery.html`

**Step 1: Build gallery page with masonry grid and placeholder images**

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Gallery — Sunshine Daycare</title>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link href="https://fonts.googleapis.com/css2?family=Nunito:wght@600;700;800&family=Open+Sans:wght@400;600&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="css/styles.css">
</head>
<body>
  <section class="section">
    <div class="container">
      <h2 class="section-title">Our <span>Gallery</span></h2>
      <div class="gallery-grid">
        <div class="gallery-item" style="background:#FFD4A8;">
          <div class="gallery-placeholder">Art Time</div>
        </div>
        <div class="gallery-item gallery-tall" style="background:#A8D8EA;">
          <div class="gallery-placeholder">Outdoor Play</div>
        </div>
        <div class="gallery-item" style="background:#C5E8B7;">
          <div class="gallery-placeholder">Story Circle</div>
        </div>
        <div class="gallery-item gallery-wide" style="background:#F7C8D8;">
          <div class="gallery-placeholder">Music Class</div>
        </div>
        <div class="gallery-item" style="background:#D4BAFF;">
          <div class="gallery-placeholder">Snack Time</div>
        </div>
        <div class="gallery-item gallery-tall" style="background:#FFE5A8;">
          <div class="gallery-placeholder">Building Blocks</div>
        </div>
        <div class="gallery-item" style="background:#B8E6D8;">
          <div class="gallery-placeholder">Science Fun</div>
        </div>
        <div class="gallery-item" style="background:#FFB8C6;">
          <div class="gallery-placeholder">Naptime</div>
        </div>
        <div class="gallery-item gallery-wide" style="background:#B8D4FF;">
          <div class="gallery-placeholder">Graduation Day</div>
        </div>
      </div>
    </div>
  </section>

  <script src="js/nav.js"></script>
  <script src="js/main.js"></script>
</body>
</html>
```

**Step 2: Add gallery CSS to `css/styles.css`**

```css
/* ── Gallery ── */
.gallery-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
  grid-auto-rows: 200px;
  gap: 1rem;
  grid-auto-flow: dense;
}
.gallery-item {
  border-radius: var(--radius); overflow: hidden; cursor: pointer;
  display: flex; align-items: center; justify-content: center;
  transition: transform 0.2s, box-shadow 0.2s;
}
.gallery-item:hover { transform: scale(1.03); box-shadow: var(--shadow-lg); }
.gallery-tall { grid-row: span 2; }
.gallery-wide { grid-column: span 2; }
.gallery-placeholder {
  font-family: var(--font-heading); font-weight: 700; font-size: 1.2rem;
  color: rgba(0,0,0,0.4); text-align: center; padding: 1rem;
}
@media (max-width: 600px) {
  .gallery-wide { grid-column: span 1; }
}
```

**Step 3: Verify** — Open `gallery.html`. Confirm grid layout with varying sizes, click an item to test lightbox.

**Step 4: Commit**
```bash
git add gallery.html css/styles.css
git commit -m "feat: add gallery page with masonry grid and lightbox"
```

---

## Task 6: Teachers Page (`teachers.html`)

**Files:**
- Create: `teachers.html`

**Step 1: Build teachers page with profile cards**

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Our Teachers — Sunshine Daycare</title>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link href="https://fonts.googleapis.com/css2?family=Nunito:wght@600;700;800&family=Open+Sans:wght@400;600&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="css/styles.css">
</head>
<body>
  <section class="section">
    <div class="container">
      <h2 class="section-title">Meet Our <span>Teachers</span></h2>
      <div class="teachers-grid">

        <div class="teacher-card">
          <div class="teacher-photo" style="background: #FFD4A8;">MS</div>
          <h3>Maria Santos</h3>
          <p class="teacher-role">Lead Teacher — Pre-K</p>
          <p class="teacher-bio">10 years of early childhood education experience. M.Ed. in Child Development from State University.</p>
          <p class="teacher-fun">Fun fact: Can name every dinosaur species from memory!</p>
        </div>

        <div class="teacher-card">
          <div class="teacher-photo" style="background: #A8D8EA;">JW</div>
          <h3>James Wilson</h3>
          <p class="teacher-role">Teacher — Toddlers</p>
          <p class="teacher-bio">Specializes in play-based learning and social-emotional development. Certified in infant/toddler CPR.</p>
          <p class="teacher-fun">Fun fact: Plays ukulele for the kids every Friday!</p>
        </div>

        <div class="teacher-card">
          <div class="teacher-photo" style="background: #C5E8B7;">AN</div>
          <h3>Aisha Nguyen</h3>
          <p class="teacher-role">Teacher — Infants</p>
          <p class="teacher-bio">Passionate about creating nurturing environments for the youngest learners. 7 years experience.</p>
          <p class="teacher-fun">Fun fact: Speaks three languages and teaches baby sign language!</p>
        </div>

        <div class="teacher-card">
          <div class="teacher-photo" style="background: #D4BAFF;">RP</div>
          <h3>Rachel Patel</h3>
          <p class="teacher-role">Art & Music Specialist</p>
          <p class="teacher-bio">Fine arts degree with a passion for inspiring creativity in young minds through art and music.</p>
          <p class="teacher-fun">Fun fact: Once painted a mural with 30 toddlers — and it turned out amazing!</p>
        </div>

        <div class="teacher-card">
          <div class="teacher-photo" style="background: #F7C8D8;">TO</div>
          <h3>Tom O'Brien</h3>
          <p class="teacher-role">Director</p>
          <p class="teacher-bio">20 years in childcare administration. Dedicated to maintaining the highest standards of care and education.</p>
          <p class="teacher-fun">Fun fact: Coaches the community little league team on weekends!</p>
        </div>

        <div class="teacher-card">
          <div class="teacher-photo" style="background: #B8E6D8;">LK</div>
          <h3>Lisa Kim</h3>
          <p class="teacher-role">Assistant Teacher — Pre-K</p>
          <p class="teacher-bio">Currently completing her master's in Early Childhood Education. Loves outdoor learning activities.</p>
          <p class="teacher-fun">Fun fact: Has a pet tortoise named Sheldon who visits the class!</p>
        </div>

      </div>
    </div>
  </section>

  <script src="js/nav.js"></script>
  <script src="js/main.js"></script>
</body>
</html>
```

**Step 2: Add teacher card CSS to `css/styles.css`**

```css
/* ── Teachers ── */
.teachers-grid {
  display: grid; grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 2rem;
}
.teacher-card {
  background: var(--color-white); border-radius: var(--radius);
  padding: 2rem; text-align: center; box-shadow: var(--shadow);
  transition: transform 0.2s;
}
.teacher-card:hover { transform: translateY(-4px); }
.teacher-photo {
  width: 100px; height: 100px; border-radius: 50%; margin: 0 auto 1.25rem;
  display: flex; align-items: center; justify-content: center;
  font-family: var(--font-heading); font-weight: 800; font-size: 1.5rem;
  color: rgba(0,0,0,0.3);
}
.teacher-role {
  color: var(--color-secondary); font-weight: 600;
  font-size: 0.9rem; margin-bottom: 0.75rem;
}
.teacher-bio { font-size: 0.92rem; opacity: 0.8; margin-bottom: 0.75rem; }
.teacher-fun {
  font-size: 0.85rem; font-style: italic; color: var(--color-accent);
  padding-top: 0.75rem; border-top: 1px solid var(--color-light-gray);
}
```

**Step 3: Verify** — Open `teachers.html`. Confirm 6 teacher cards render with initials, role, bio, fun fact.

**Step 4: Commit**
```bash
git add teachers.html css/styles.css
git commit -m "feat: add teachers page with profile cards"
```

---

## Task 7: Programs Page (`programs.html`)

**Files:**
- Create: `programs.html`

**Step 1: Build programs page with age-group tabs**

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Programs — Sunshine Daycare</title>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link href="https://fonts.googleapis.com/css2?family=Nunito:wght@600;700;800&family=Open+Sans:wght@400;600&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="css/styles.css">
</head>
<body>
  <section class="section">
    <div class="container">
      <h2 class="section-title">Our <span>Programs</span></h2>

      <div class="tabs">
        <button class="tab-btn active" data-tab="infants">Infants (6wk–12mo)</button>
        <button class="tab-btn" data-tab="toddlers">Toddlers (1–3yr)</button>
        <button class="tab-btn" data-tab="prek">Pre-K (3–5yr)</button>
      </div>

      <div class="tab-panel active" id="infants">
        <div class="program-content">
          <div class="program-image" style="background: #FFE5A8;">
            <div class="gallery-placeholder">Infant Room</div>
          </div>
          <div class="program-details">
            <h3>Infant Program</h3>
            <p>Our infant program provides a warm, nurturing environment for babies aged 6 weeks to 12 months. Each infant receives individualized care with a low caregiver-to-child ratio of 1:3.</p>
            <ul class="program-list">
              <li>Tummy time and sensory exploration</li>
              <li>Gentle music and movement activities</li>
              <li>Language development through reading and singing</li>
              <li>Flexible nap schedules to match your baby's routine</li>
              <li>Daily reports on feeding, sleeping, and milestones</li>
            </ul>
          </div>
        </div>
      </div>

      <div class="tab-panel" id="toddlers">
        <div class="program-content">
          <div class="program-image" style="background: #B8E6D8;">
            <div class="gallery-placeholder">Toddler Room</div>
          </div>
          <div class="program-details">
            <h3>Toddler Program</h3>
            <p>Our toddler program (ages 1–3) focuses on exploration and independence. With a 1:4 caregiver ratio, we support your child's growing curiosity through guided play and structured activities.</p>
            <ul class="program-list">
              <li>Fine and gross motor skill development</li>
              <li>Introduction to colors, shapes, and numbers</li>
              <li>Outdoor play and nature exploration</li>
              <li>Social skills through group activities</li>
              <li>Potty training support in partnership with parents</li>
            </ul>
          </div>
        </div>
      </div>

      <div class="tab-panel" id="prek">
        <div class="program-content">
          <div class="program-image" style="background: #D4BAFF;">
            <div class="gallery-placeholder">Pre-K Room</div>
          </div>
          <div class="program-details">
            <h3>Pre-K Program</h3>
            <p>Our Pre-K program (ages 3–5) prepares children for kindergarten with a structured curriculum. We focus on school readiness while keeping learning fun and engaging.</p>
            <ul class="program-list">
              <li>Letter recognition, phonics, and early reading</li>
              <li>Number concepts and basic math</li>
              <li>Science experiments and critical thinking</li>
              <li>Art, music, and creative expression</li>
              <li>Social-emotional skills and conflict resolution</li>
            </ul>
          </div>
        </div>
      </div>

    </div>
  </section>

  <script src="js/nav.js"></script>
  <script src="js/main.js"></script>
</body>
</html>
```

**Step 2: Add programs CSS to `css/styles.css`**

```css
/* ── Programs ── */
.program-content {
  display: grid; grid-template-columns: 1fr 1.5fr; gap: 2.5rem;
  align-items: start;
}
.program-image {
  border-radius: var(--radius); height: 280px;
  display: flex; align-items: center; justify-content: center;
}
.program-details h3 { margin-bottom: 1rem; color: var(--color-secondary); }
.program-details p { margin-bottom: 1.25rem; line-height: 1.7; }
.program-list { list-style: none; padding: 0; }
.program-list li {
  padding: 0.5rem 0 0.5rem 1.75rem; position: relative;
  font-size: 0.95rem;
}
.program-list li::before {
  content: '✓'; position: absolute; left: 0;
  color: var(--color-secondary); font-weight: 700;
}
@media (max-width: 768px) {
  .program-content { grid-template-columns: 1fr; }
  .program-image { height: 200px; }
}
```

**Step 3: Verify** — Open `programs.html`. Click tabs, confirm content switches between Infants/Toddlers/Pre-K.

**Step 4: Commit**
```bash
git add programs.html css/styles.css
git commit -m "feat: add programs page with tabbed age-group content"
```

---

## Task 8: Schedule Page (`schedule.html`)

**Files:**
- Create: `schedule.html`

**Step 1: Build schedule page with color-coded timeline**

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Daily Schedule — Sunshine Daycare</title>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link href="https://fonts.googleapis.com/css2?family=Nunito:wght@600;700;800&family=Open+Sans:wght@400;600&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="css/styles.css">
</head>
<body>
  <section class="section">
    <div class="container">
      <h2 class="section-title">Daily <span>Schedule</span></h2>
      <p style="text-align:center; margin-bottom:3rem; opacity:0.7;">A typical day at Sunshine Daycare (Mon–Fri)</p>
      <div class="timeline">
        <div class="timeline-item" style="--accent: #F4A825;">
          <div class="timeline-time">7:00 – 8:30 AM</div>
          <div class="timeline-card">
            <h3>Arrival & Free Play</h3>
            <p>Warm welcome, sign-in, and free-choice play activities as children arrive.</p>
          </div>
        </div>
        <div class="timeline-item" style="--accent: #4CAF7D;">
          <div class="timeline-time">8:30 – 9:00 AM</div>
          <div class="timeline-card">
            <h3>Breakfast</h3>
            <p>Nutritious breakfast served family-style. Allergy-friendly options available.</p>
          </div>
        </div>
        <div class="timeline-item" style="--accent: #5BABF0;">
          <div class="timeline-time">9:00 – 10:30 AM</div>
          <div class="timeline-card">
            <h3>Morning Circle & Learning</h3>
            <p>Calendar, weather, songs, and age-appropriate curriculum activities.</p>
          </div>
        </div>
        <div class="timeline-item" style="--accent: #E8A0BF;">
          <div class="timeline-time">10:30 – 11:30 AM</div>
          <div class="timeline-card">
            <h3>Outdoor Play</h3>
            <p>Playground time, nature walks, and gross motor activities (weather permitting).</p>
          </div>
        </div>
        <div class="timeline-item" style="--accent: #4CAF7D;">
          <div class="timeline-time">11:30 AM – 12:00 PM</div>
          <div class="timeline-card">
            <h3>Lunch</h3>
            <p>Balanced, kid-friendly lunch. We accommodate dietary needs and allergies.</p>
          </div>
        </div>
        <div class="timeline-item" style="--accent: #B8A0E8;">
          <div class="timeline-time">12:00 – 2:00 PM</div>
          <div class="timeline-card">
            <h3>Rest / Quiet Time</h3>
            <p>Nap time for younger children; quiet reading and puzzles for older kids.</p>
          </div>
        </div>
        <div class="timeline-item" style="--accent: #F4A825;">
          <div class="timeline-time">2:00 – 3:00 PM</div>
          <div class="timeline-card">
            <h3>Afternoon Snack & Story Time</h3>
            <p>Healthy snack followed by group story time and discussion.</p>
          </div>
        </div>
        <div class="timeline-item" style="--accent: #5BABF0;">
          <div class="timeline-time">3:00 – 4:30 PM</div>
          <div class="timeline-card">
            <h3>Enrichment Activities</h3>
            <p>Art, music, science experiments, or special themed projects.</p>
          </div>
        </div>
        <div class="timeline-item" style="--accent: #E8A0BF;">
          <div class="timeline-time">4:30 – 5:30 PM</div>
          <div class="timeline-card">
            <h3>Free Play & Outdoor Time</h3>
            <p>Child-directed play, outdoor activities, and social time.</p>
          </div>
        </div>
        <div class="timeline-item" style="--accent: #F4A825;">
          <div class="timeline-time">5:30 – 6:00 PM</div>
          <div class="timeline-card">
            <h3>Pickup & Goodbye</h3>
            <p>Parents receive daily summary. Clean-up and quiet activities until pickup.</p>
          </div>
        </div>
      </div>
    </div>
  </section>

  <script src="js/nav.js"></script>
  <script src="js/main.js"></script>
</body>
</html>
```

**Step 2: Add timeline CSS to `css/styles.css`**

```css
/* ── Timeline ── */
.timeline { position: relative; max-width: 700px; margin: 0 auto; }
.timeline::before {
  content: ''; position: absolute; left: 110px; top: 0; bottom: 0;
  width: 3px; background: var(--color-light-gray);
}
.timeline-item {
  display: flex; gap: 1.5rem; margin-bottom: 1.5rem; position: relative;
}
.timeline-time {
  flex: 0 0 100px; text-align: right; padding-top: 1rem;
  font-family: var(--font-heading); font-weight: 700; font-size: 0.85rem;
  color: var(--accent, var(--color-primary));
}
.timeline-card {
  flex: 1; background: var(--color-white); border-radius: var(--radius);
  padding: 1.25rem 1.5rem; box-shadow: var(--shadow);
  border-left: 4px solid var(--accent, var(--color-primary));
  position: relative;
}
.timeline-card::before {
  content: ''; position: absolute; left: -1.75rem; top: 1.15rem;
  width: 12px; height: 12px; border-radius: 50%;
  background: var(--accent, var(--color-primary)); border: 3px solid var(--color-bg);
}
.timeline-card h3 { font-size: 1.05rem; margin-bottom: 0.35rem; }
.timeline-card p { font-size: 0.9rem; opacity: 0.75; }
@media (max-width: 600px) {
  .timeline::before { left: 16px; }
  .timeline-item { flex-direction: column; gap: 0; padding-left: 2.5rem; }
  .timeline-time { text-align: left; padding-top: 0; margin-bottom: 0.25rem; flex: none; }
  .timeline-card::before { left: -2.2rem; }
}
```

**Step 3: Verify** — Open `schedule.html`. Confirm color-coded timeline renders with all 10 time slots.

**Step 4: Commit**
```bash
git add schedule.html css/styles.css
git commit -m "feat: add schedule page with color-coded timeline"
```

---

## Task 9: Testimonials Page (`testimonials.html`)

**Files:**
- Create: `testimonials.html`

**Step 1: Build testimonials page with star-rated quote cards**

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Parent Reviews — Sunshine Daycare</title>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link href="https://fonts.googleapis.com/css2?family=Nunito:wght@600;700;800&family=Open+Sans:wght@400;600&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="css/styles.css">
</head>
<body>
  <section class="section">
    <div class="container">
      <h2 class="section-title">What Parents <span>Say</span></h2>
      <div class="testimonials-grid">

        <div class="testimonial-card">
          <div class="testimonial-stars">★★★★★</div>
          <p class="testimonial-quote">"Sunshine Daycare has been an absolute blessing for our family. My daughter has flourished here — she's more confident, creative, and loves going to 'school' every morning!"</p>
          <div class="testimonial-author">
            <div class="testimonial-avatar" style="background: #FFD4A8;">SJ</div>
            <div>
              <strong>Sarah Johnson</strong>
              <p>Parent of Emma, age 4</p>
            </div>
          </div>
        </div>

        <div class="testimonial-card">
          <div class="testimonial-stars">★★★★★</div>
          <p class="testimonial-quote">"The teachers here genuinely care about every child. We get daily updates, photos, and the communication is outstanding. I never worry when my son is at Sunshine."</p>
          <div class="testimonial-author">
            <div class="testimonial-avatar" style="background: #A8D8EA;">MC</div>
            <div>
              <strong>Marcus Chen</strong>
              <p>Parent of Ethan, age 2</p>
            </div>
          </div>
        </div>

        <div class="testimonial-card">
          <div class="testimonial-stars">★★★★★</div>
          <p class="testimonial-quote">"We toured five daycares before choosing Sunshine. The facility is immaculate, the staff is warm, and the curriculum is impressive. Worth every penny."</p>
          <div class="testimonial-author">
            <div class="testimonial-avatar" style="background: #C5E8B7;">AD</div>
            <div>
              <strong>Amara Davis</strong>
              <p>Parent of twins Liam & Zoe, age 3</p>
            </div>
          </div>
        </div>

      </div>
    </div>
  </section>

  <script src="js/nav.js"></script>
  <script src="js/main.js"></script>
</body>
</html>
```

**Step 2: Add testimonials CSS to `css/styles.css`**

```css
/* ── Testimonials ── */
.testimonials-grid {
  display: grid; grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
  gap: 2rem;
}
.testimonial-card {
  background: var(--color-white); border-radius: var(--radius);
  padding: 2rem; box-shadow: var(--shadow);
}
.testimonial-stars { color: var(--color-primary); font-size: 1.3rem; margin-bottom: 1rem; letter-spacing: 2px; }
.testimonial-quote {
  font-size: 1rem; line-height: 1.7; margin-bottom: 1.5rem;
  font-style: italic; opacity: 0.85;
}
.testimonial-author { display: flex; align-items: center; gap: 1rem; }
.testimonial-avatar {
  width: 50px; height: 50px; border-radius: 50%; flex-shrink: 0;
  display: flex; align-items: center; justify-content: center;
  font-family: var(--font-heading); font-weight: 800; font-size: 0.9rem;
  color: rgba(0,0,0,0.3);
}
.testimonial-author strong { font-family: var(--font-heading); }
.testimonial-author p { font-size: 0.8rem; opacity: 0.6; margin-top: 0.15rem; }
```

**Step 3: Verify** — Open `testimonials.html`. Confirm 3 review cards with stars, quotes, and author info.

**Step 4: Commit**
```bash
git add testimonials.html css/styles.css
git commit -m "feat: add testimonials page with star-rated parent reviews"
```

---

## Task 10: Contact Page (`contact.html`)

**Files:**
- Create: `contact.html`

**Step 1: Build contact page with split layout — info left, form right**

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Contact Us — Sunshine Daycare</title>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link href="https://fonts.googleapis.com/css2?family=Nunito:wght@600;700;800&family=Open+Sans:wght@400;600&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="css/styles.css">
</head>
<body>
  <section class="section">
    <div class="container">
      <h2 class="section-title">Get in <span>Touch</span></h2>
      <div class="contact-layout">

        <div class="contact-info">
          <div class="contact-info-item">
            <h3>Visit Us</h3>
            <p>123 Maple Street<br>Springfield, IL 62704</p>
          </div>
          <div class="contact-info-item">
            <h3>Call Us</h3>
            <p>(555) 123-4567</p>
          </div>
          <div class="contact-info-item">
            <h3>Email Us</h3>
            <p>hello@sunshinedaycare.com</p>
          </div>
          <div class="contact-info-item">
            <h3>Hours</h3>
            <p>Monday – Friday<br>7:00 AM – 6:00 PM</p>
          </div>
          <div class="contact-map" style="background: #D4E8F7;">
            <div class="gallery-placeholder">Map Placeholder</div>
          </div>
        </div>

        <div class="contact-form-wrapper">
          <h3>Enrollment Inquiry</h3>
          <form id="contact-form">
            <div class="form-group">
              <label for="parent-name">Parent/Guardian Name</label>
              <input type="text" id="parent-name" name="parent-name" required>
              <span class="field-error"></span>
            </div>
            <div class="form-group">
              <label for="email">Email Address</label>
              <input type="email" id="email" name="email" required>
              <span class="field-error"></span>
            </div>
            <div class="form-group">
              <label for="phone">Phone Number</label>
              <input type="tel" id="phone" name="phone" required>
              <span class="field-error"></span>
            </div>
            <div class="form-group">
              <label for="child-age">Child's Age</label>
              <select id="child-age" name="child-age" required>
                <option value="">Select age group</option>
                <option value="infant">Infant (6wk – 12mo)</option>
                <option value="toddler">Toddler (1 – 3yr)</option>
                <option value="prek">Pre-K (3 – 5yr)</option>
              </select>
              <span class="field-error"></span>
            </div>
            <div class="form-group">
              <label for="message">Message (optional)</label>
              <textarea id="message" name="message" rows="4"></textarea>
            </div>
            <button type="submit" class="btn btn-primary" style="width:100%;">Send Inquiry</button>
          </form>
        </div>

      </div>
    </div>
  </section>

  <script src="js/nav.js"></script>
  <script src="js/main.js"></script>
</body>
</html>
```

**Step 2: Add contact page CSS to `css/styles.css`**

```css
/* ── Contact ── */
.contact-layout {
  display: grid; grid-template-columns: 1fr 1.2fr; gap: 3rem;
  align-items: start;
}
.contact-info-item { margin-bottom: 1.5rem; }
.contact-info-item h3 { font-size: 1rem; color: var(--color-secondary); margin-bottom: 0.3rem; }
.contact-info-item p { opacity: 0.8; }
.contact-map {
  border-radius: var(--radius); height: 200px;
  display: flex; align-items: center; justify-content: center;
  margin-top: 1rem;
}
.contact-form-wrapper {
  background: var(--color-white); border-radius: var(--radius);
  padding: 2.5rem; box-shadow: var(--shadow);
}
.contact-form-wrapper h3 { margin-bottom: 1.5rem; }
@media (max-width: 768px) {
  .contact-layout { grid-template-columns: 1fr; }
}
```

**Step 3: Verify** — Open `contact.html`. Confirm split layout, fill form with invalid data and submit to test validation.

**Step 4: Commit**
```bash
git add contact.html css/styles.css
git commit -m "feat: add contact page with enrollment form and validation"
```

---

## Task 11: FAQ Page (`faq.html`)

**Files:**
- Create: `faq.html`

**Step 1: Build FAQ page with accordion Q&A**

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>FAQ — Sunshine Daycare</title>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link href="https://fonts.googleapis.com/css2?family=Nunito:wght@600;700;800&family=Open+Sans:wght@400;600&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="css/styles.css">
</head>
<body>
  <section class="section">
    <div class="container">
      <h2 class="section-title">Frequently Asked <span>Questions</span></h2>
      <div class="faq-list">

        <div class="faq-item">
          <div class="faq-question">What are your hours of operation?</div>
          <div class="faq-answer">We are open Monday through Friday from 7:00 AM to 6:00 PM. We are closed on major holidays — a full holiday calendar is provided at enrollment.</div>
        </div>

        <div class="faq-item">
          <div class="faq-question">What ages do you accept?</div>
          <div class="faq-answer">We accept children from 6 weeks to 5 years of age. We have three programs: Infants (6wk–12mo), Toddlers (1–3yr), and Pre-K (3–5yr).</div>
        </div>

        <div class="faq-item">
          <div class="faq-question">What is your teacher-to-child ratio?</div>
          <div class="faq-answer">Our ratios exceed state requirements: 1:3 for infants, 1:4 for toddlers, and 1:8 for Pre-K. This ensures every child receives individual attention.</div>
        </div>

        <div class="faq-item">
          <div class="faq-question">Do you provide meals and snacks?</div>
          <div class="faq-answer">Yes! We provide a nutritious breakfast, lunch, and two snacks daily. All meals are prepared on-site. We accommodate allergies and dietary restrictions — just let us know at enrollment.</div>
        </div>

        <div class="faq-item">
          <div class="faq-question">How do I enroll my child?</div>
          <div class="faq-answer">Start by filling out the inquiry form on our Contact page or call us at (555) 123-4567. We'll schedule a tour, and if it's a good fit, we'll guide you through the enrollment paperwork.</div>
        </div>

        <div class="faq-item">
          <div class="faq-question">What is your sick child policy?</div>
          <div class="faq-answer">Children with a fever (100.4°F+), vomiting, or contagious illness must stay home until symptom-free for 24 hours without medication. This protects all children and staff.</div>
        </div>

        <div class="faq-item">
          <div class="faq-question">Do you offer part-time enrollment?</div>
          <div class="faq-answer">Yes, we offer full-time (5 days) and part-time (2 or 3 days) schedules. Part-time spots are limited, so we recommend inquiring early.</div>
        </div>

        <div class="faq-item">
          <div class="faq-question">How do you handle discipline?</div>
          <div class="faq-answer">We use positive guidance and redirection techniques. We never use physical punishment or shaming. Our teachers help children learn to express emotions, solve problems, and resolve conflicts respectfully.</div>
        </div>

      </div>
    </div>
  </section>

  <script src="js/nav.js"></script>
  <script src="js/main.js"></script>
</body>
</html>
```

**Step 2: Add FAQ list container CSS to `css/styles.css`**

```css
/* ── FAQ List ── */
.faq-list { max-width: 750px; margin: 0 auto; }
```

**Step 3: Verify** — Open `faq.html`. Click questions to expand/collapse answers. Confirm only one opens at a time.

**Step 4: Commit**
```bash
git add faq.html css/styles.css
git commit -m "feat: add FAQ page with accordion Q&A"
```

---

## Task 12: Final Polish & Cross-Page Verification

**Step 1: Verify all 8 pages**

Open each page in browser and confirm:
- Navbar renders on all pages with correct active link highlighted
- Footer renders on all pages
- Mobile hamburger menu works (resize to <768px)
- Scroll-to-top button works on long pages
- All interactive elements function (lightbox, tabs, accordion, form)
- Colors, fonts, and spacing are consistent

**Step 2: Check responsive behavior**

Test at these breakpoints:
- Desktop (1200px+): Full layout
- Tablet (768px): Stacked layouts, hamburger menu
- Mobile (375px): Single column, touch-friendly targets

**Step 3: Final commit**
```bash
git add -A
git commit -m "feat: complete daycare website — 8 pages with responsive design"
```

---

Plan complete and saved to `docs/plans/2026-03-03-daycare-implementation.md`. Two execution options:

**1. Subagent-Driven (this session)** — I dispatch fresh subagent per task, review between tasks, fast iteration

**2. Parallel Session (separate)** — Open new session with executing-plans, batch execution with checkpoints

Which approach?
