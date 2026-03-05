/* ═══════════════════════════════════════════════════════
   Anvita Kotwal — Portfolio Scripts
   ═══════════════════════════════════════════════════════ */

/* ── Nav: shadow on scroll ──────────────────────────── */
const nav = document.getElementById('nav');
window.addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', window.scrollY > 16);
}, { passive: true });

/* ── Mobile menu toggle ──────────────────────────────── */
const menuBtn    = document.getElementById('menuBtn');
const mobileMenu = document.getElementById('mobileMenu');
let menuOpen = false;

function setMenuOpen(open) {
  menuOpen = open;
  menuBtn.classList.toggle('open', open);
  mobileMenu.classList.toggle('open', open);
  document.body.style.overflow = open ? 'hidden' : '';
}

menuBtn.addEventListener('click', () => setMenuOpen(!menuOpen));

// Close when a link is tapped
mobileMenu.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => setMenuOpen(false));
});

// Close on outside click
document.addEventListener('click', e => {
  if (menuOpen && !mobileMenu.contains(e.target) && !menuBtn.contains(e.target)) {
    setMenuOpen(false);
  }
});

/* ── Smooth scroll for all anchor links ─────────────── */
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const href = a.getAttribute('href');
    const target = document.querySelector(href);
    if (target) {
      e.preventDefault();
      const offset = target.getBoundingClientRect().top + window.scrollY - 80;
      window.scrollTo({ top: offset, behavior: 'smooth' });
    }
  });
});

/* ── Scroll-reveal using IntersectionObserver ────────── */
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;

      // Stagger siblings within the same grid parent
      const parent   = entry.target.parentElement;
      const siblings = Array.from(parent.querySelectorAll('.reveal'));
      const index    = siblings.indexOf(entry.target);
      const delay    = Math.min(index * 90, 400); // cap stagger at 400ms

      setTimeout(() => {
        entry.target.classList.add('visible');
      }, delay);

      revealObserver.unobserve(entry.target);
    });
  },
  { threshold: 0.08 }
);

document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

/* ── Gallery filter ──────────────────────────────────── */
const filterBtns   = document.querySelectorAll('.filter-btn');
const galleryItems = document.querySelectorAll('.gallery-item');

filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    // Active state
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    const filter = btn.dataset.filter;

    galleryItems.forEach(item => {
      const match = filter === 'all' || item.dataset.cat === filter;

      if (match) {
        item.style.display = '';
        // Small delay so display:'' kicks in before opacity transition
        requestAnimationFrame(() => {
          item.style.opacity = '1';
          item.style.transform = 'scale(1)';
        });
      } else {
        item.style.opacity  = '0';
        item.style.transform = 'scale(0.97)';
        // Hide after fade
        setTimeout(() => {
          if (item.style.opacity === '0') item.style.display = 'none';
        }, 280);
      }
    });
  });
});

// Set initial transition on gallery items for filter animation
galleryItems.forEach(item => {
  item.style.transition = 'opacity 0.28s ease, transform 0.28s ease';
});

/* ── Active nav link highlight on scroll ─────────────── */
const sections  = document.querySelectorAll('section[id]');
const navLinks  = document.querySelectorAll('.nav-links a');

const sectionObserver = new IntersectionObserver(
  entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.id;
        navLinks.forEach(link => {
          const isActive = link.getAttribute('href') === `#${id}`;
          link.style.color = isActive ? 'var(--lav)' : '';
        });
      }
    });
  },
  { rootMargin: '-40% 0px -55% 0px' }
);

sections.forEach(s => sectionObserver.observe(s));

/* ── Hero name entrance animation ───────────────────── */
document.addEventListener('DOMContentLoaded', () => {
  const nameFirst = document.querySelector('.name-first');
  const nameLast  = document.querySelector('.name-last');
  const badge     = document.querySelector('.hero-badge');
  const tagline   = document.querySelector('.hero-tagline');
  const chips     = document.querySelector('.hero-chips');
  const scroll    = document.querySelector('.hero-scroll');

  const elements = [badge, nameFirst, nameLast, tagline, chips, scroll];
  elements.forEach((el, i) => {
    if (!el) return;
    el.style.opacity   = '0';
    el.style.transform = 'translateY(24px)';
    el.style.transition = `opacity 0.7s ease ${i * 0.12}s, transform 0.7s ease ${i * 0.12}s`;

    // Trigger
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        el.style.opacity   = '1';
        el.style.transform = 'translateY(0)';
      });
    });
  });
});
