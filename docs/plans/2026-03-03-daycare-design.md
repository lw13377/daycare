# Daycare Website Template — Design Document
**Date:** 2026-03-03
**Stack:** Plain HTML / CSS / JS (no build tools)
**Architecture:** Multi-Page Site

---

## Overview

A polished, production-grade multi-page website template for a daycare business. Warm, friendly aesthetic aimed at parents. 8 separate HTML pages sharing a common nav, footer, stylesheet, and JS utilities.

---

## File Structure

```
daycare/
├── index.html
├── gallery.html
├── teachers.html
├── programs.html
├── schedule.html
├── testimonials.html
├── contact.html
├── faq.html
├── css/
│   └── styles.css
├── js/
│   ├── nav.js        ← injects shared nav & footer, highlights active link
│   └── main.js       ← page-specific interactions
└── images/
    └── placeholder/  ← labelled placeholder images
```

---

## Shared Components

### Navbar (`nav.js` injected)
- Sticky top bar
- Logo (left) + nav links (right): Home, Gallery, Teachers, Programs, Schedule, Reviews, Contact, FAQ
- Active page link highlighted
- Mobile hamburger menu

### Footer (`nav.js` injected)
- Daycare name, address, phone, hours
- Social icon links (Facebook, Instagram)
- Copyright line

---

## Pages

| Page | File | Key UI |
|---|---|---|
| Home | `index.html` | Full-height hero, gradient bg, tagline, "Enroll Now" CTA, 3 feature cards |
| Gallery | `gallery.html` | Masonry photo grid, lightbox modal on click |
| Teachers | `teachers.html` | Card grid — photo, name, role, bio, fun fact |
| Programs | `programs.html` | Age-group tabs (Infants / Toddlers / Pre-K) with descriptions |
| Schedule | `schedule.html` | Visual color-coded daily timeline |
| Testimonials | `testimonials.html` | Star-rated parent quote cards |
| Contact | `contact.html` | Split layout — info left, enrollment form right |
| FAQ | `faq.html` | Accordion-style Q&A |

---

## Visual Design

### Color Palette
| Role | Color | Hex |
|---|---|---|
| Primary | Sunflower Yellow | `#F4A825` |
| Secondary | Soft Green | `#4CAF7D` |
| Accent | Sky Blue | `#5BABF0` |
| Background | Warm White | `#FFFDF5` |
| Text | Dark Charcoal | `#2D2D2D` |

### Typography
- **Headlines:** Nunito (Google Fonts) — rounded, friendly
- **Body:** Open Sans (Google Fonts) — clean, readable

### General Style
- Rounded corners (border-radius: 12–16px on cards)
- Soft box shadows
- Playful section dividers (wave SVG or soft curves)
- Fully responsive (mobile-first)

---

## Interactions (`main.js`)

| Page | Interaction |
|---|---|
| Gallery | Click image → lightbox overlay with close button |
| Programs | Tab click → show/hide age group content |
| FAQ | Click question → expand/collapse answer (accordion) |
| Contact | Form validation on submit |
| All | Smooth scroll-to-top button |
| Nav | Hamburger toggle on mobile |

---

## Placeholder Content

All pages ship with realistic placeholder content:
- Teacher names, bios, fun facts
- Program descriptions for Infants (6wk–12mo), Toddlers (1–3yr), Pre-K (3–5yr)
- Sample daily schedule (7am–6pm)
- 3 sample parent testimonials
- 8 FAQ entries
- Placeholder images using colored divs with labels (no external image deps)
