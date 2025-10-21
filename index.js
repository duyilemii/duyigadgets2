
(function () {
const nav = document.getElementById('main-nav');
const hamburger = document.getElementById('hamburger');
const navList = document.getElementById('nav-list');
const subToggles = document.querySelectorAll('.sub-toggle');

// Toggle main menu on mobile
hamburger.addEventListener('click', function () {
    const opened = this.getAttribute('aria-expanded') === 'true';
    this.setAttribute('aria-expanded', String(!opened));
    navList.classList.toggle('nav-open');
    // animate hamburger -> close icon state
    nav.classList.toggle('nav-open');
});

// Submenu toggles for mobile (accordion inside mobile menu)
subToggles.forEach(btn => {
    btn.addEventListener('click', function (e) {
    e.stopPropagation();
    const li = this.closest('li');
    const submenu = li.querySelector('.submenu');
    const isOpen = this.getAttribute('aria-expanded') === 'true';
    this.setAttribute('aria-expanded', String(!isOpen));
    submenu.classList.toggle('submenu-open');
    });
});

// Close mobile menu when clicking outside (optional helpful behavior)
document.addEventListener('click', (e) => {
    if (!nav.contains(e.target)) {
    if (navList.classList.contains('nav-open')) {
        navList.classList.remove('nav-open');
        hamburger.setAttribute('aria-expanded', 'false');
        // close all mobile submenus
        document.querySelectorAll('.submenu.submenu-open').forEach(s => s.classList.remove('submenu-open'));
        document.querySelectorAll('.sub-toggle[aria-expanded="true"]').forEach(b => b.setAttribute('aria-expanded', 'false'));
    }
    }
});
})();






// Simple click handler — replace data-url values with real links
document.querySelectorAll('#about-us .card').forEach(card => {
  card.addEventListener('click', function (e) {
    // if it's an anchor default, let it be; otherwise you can navigate programmatically
    const url = this.dataset.url;
    if (url) {
      // Navigate to provided url — change behavior as needed
      window.location.href = url;
    }
  });

  // Optional: enable keyboard activation when focused and Enter/Space pressed
  card.addEventListener('keydown', function (e) {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      this.click();
    }
  });
});
