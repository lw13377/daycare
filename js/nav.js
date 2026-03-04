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
