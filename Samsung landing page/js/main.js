/* Samsung Galaxy S24 Ultra — Main JS */

// ── NAVBAR SCROLL ──
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 40);
});

// ── MOBILE MENU ──
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');
hamburger.addEventListener('click', () => {
  mobileMenu.classList.toggle('open');
});
mobileMenu.querySelectorAll('a').forEach(a => {
  a.addEventListener('click', () => mobileMenu.classList.remove('open'));
});

// ── SCROLL REVEAL ──
const revealEls = document.querySelectorAll(
  '.feature-card, .gallery-item, .price-card, .testi-card, .section-header'
);
revealEls.forEach(el => el.classList.add('reveal'));

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      setTimeout(() => entry.target.classList.add('visible'), i * 80);
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });

revealEls.forEach(el => observer.observe(el));

// ── TESTIMONIAL CAROUSEL ──
const track = document.getElementById('testiTrack');
const dots = document.querySelectorAll('.tdot');
let current = 0;
let autoplay;

function goTo(i) {
  current = i;
  const cardWidth = track.children[0].offsetWidth + 24;
  track.style.transform = `translateX(-${current * cardWidth}px)`;
  dots.forEach((d, idx) => d.classList.toggle('active', idx === current));
}

dots.forEach(dot => {
  dot.addEventListener('click', () => {
    clearInterval(autoplay);
    goTo(parseInt(dot.dataset.i));
    startAutoplay();
  });
});

function startAutoplay() {
  autoplay = setInterval(() => {
    const next = (current + 1) % dots.length;
    goTo(next);
  }, 4000);
}

startAutoplay();

// Touch swipe for carousel
let startX = 0;
track.addEventListener('touchstart', e => { startX = e.touches[0].clientX; }, { passive: true });
track.addEventListener('touchend', e => {
  const diff = startX - e.changedTouches[0].clientX;
  if (Math.abs(diff) > 50) {
    clearInterval(autoplay);
    goTo(diff > 0 ? Math.min(current + 1, dots.length - 1) : Math.max(current - 1, 0));
    startAutoplay();
  }
});

// ── COLOR PICKER ──
document.querySelectorAll('.color-picker').forEach(picker => {
  picker.querySelectorAll('.cp-dot').forEach(dot => {
    dot.addEventListener('click', () => {
      picker.querySelectorAll('.cp-dot').forEach(d => d.classList.remove('active'));
      dot.classList.add('active');
      const colorName = dot.dataset.color;
      // Update color label if desired
    });
  });
});

// ── SMOOTH ANCHOR OFFSET ──
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      const offset = 80;
      const top = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  });
});

// ── RESIZE: recalculate carousel ──
window.addEventListener('resize', () => goTo(current));