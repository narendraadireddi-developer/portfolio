// ── SCROLL REVEAL ANIMATION ──
// Watches elements with class "reveal"
// Adds "visible" class when they enter the viewport

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, { threshold: 0.1 }); // triggers when 10% of element is visible

// attach observer to every element with class "reveal"
document.querySelectorAll('.reveal').forEach(el => observer.observe(el));


// ── ACTIVE NAV HIGHLIGHT ──
// Highlights the nav link of whichever section you're currently viewing

const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-links a');

window.addEventListener('scroll', () => {
  let current = '';

  sections.forEach(section => {
    if (window.scrollY >= section.offsetTop - 120) {
      current = section.id;
    }
  });

  navLinks.forEach(link => {
    if (link.getAttribute('href') === '#' + current) {
      link.style.color = 'var(--gold)';
    } else {
      link.style.color = '';
    }
  });
});