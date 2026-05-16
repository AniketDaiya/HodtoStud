// ─── NAVBAR SCROLL EFFECT ────────────────────────────────
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  if (window.scrollY > 20) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
}, { passive: true });

// ─── HAMBURGER MENU ──────────────────────────────────────
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');

hamburger.addEventListener('click', () => {
  mobileMenu.classList.toggle('open');
});

// Close mobile menu on link click
document.querySelectorAll('.mobile-link').forEach(link => {
  link.addEventListener('click', () => {
    mobileMenu.classList.remove('open');
  });
});

// ─── COURSE CARD SCROLL ANIMATIONS ───────────────────────
const cards = document.querySelectorAll('.course-card');

const cardObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      // Stagger based on position in grid
      const delay = (Array.from(cards).indexOf(entry.target) % 3) * 80;
      setTimeout(() => {
        entry.target.classList.add('visible');
      }, delay);
      cardObserver.unobserve(entry.target);
    }
  });
}, {
  threshold: 0.1,
  rootMargin: '0px 0px -40px 0px'
});

cards.forEach(card => cardObserver.observe(card));

// ─── STEP CARD ANIMATIONS ────────────────────────────────
const stepCards = document.querySelectorAll('.step-card');

const stepObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const idx = Array.from(stepCards).indexOf(entry.target);
      setTimeout(() => {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
      }, idx * 80);
      stepObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });

stepCards.forEach(card => {
  card.style.opacity = '0';
  card.style.transform = 'translateY(18px)';
  card.style.transition = 'opacity 0.5s ease, transform 0.5s ease, background 0.25s, box-shadow 0.25s';
  stepObserver.observe(card);
});

// ─── OUTCOMES BOX ANIMATIONS ─────────────────────────────
const outcomeBoxes = document.querySelectorAll('.outcomes-box');

const outcomesObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
      outcomesObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });

outcomeBoxes.forEach(box => {
  box.style.opacity = '0';
  box.style.transform = 'translateY(16px)';
  box.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
  outcomesObserver.observe(box);
});

// ─── SMOOTH ACTIVE NAV LINK HIGHLIGHTING ─────────────────
const sections = document.querySelectorAll('section[id], header');
const navLinks = document.querySelectorAll('.nav-link');

const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const id = entry.target.getAttribute('id');
      navLinks.forEach(link => {
        link.style.color = '';
        link.style.background = '';
        if (link.getAttribute('href') === `#${id}`) {
          link.style.color = 'var(--text)';
          link.style.background = 'var(--border)';
        }
      });
    }
  });
}, {
  rootMargin: '-30% 0px -60% 0px'
});

document.querySelectorAll('section[id]').forEach(s => sectionObserver.observe(s));

// ─── COUNTER ANIMATION FOR HERO STATS ────────────────────
function animateCounter(el, target, suffix = '') {
  let start = 0;
  const duration = 1400;
  const startTime = performance.now();

  function update(now) {
    const elapsed = now - startTime;
    const progress = Math.min(elapsed / duration, 1);
    // Ease out cubic
    const eased = 1 - Math.pow(1 - progress, 3);
    const current = Math.floor(eased * target);
    el.textContent = current + suffix;
    if (progress < 1) requestAnimationFrame(update);
    else el.textContent = target + suffix;
  }
  requestAnimationFrame(update);
}

const statsEl = document.querySelector('.hero-stats');
let statsAnimated = false;

const statsObserver = new IntersectionObserver((entries) => {
  if (entries[0].isIntersecting && !statsAnimated) {
    statsAnimated = true;
    const nums = document.querySelectorAll('.stat-number');
    const values = [3, 16, 85];
    const suffixes = ['', '+', '+'];
    nums.forEach((el, i) => animateCounter(el, values[i], suffixes[i]));
    statsObserver.disconnect();
  }
}, { threshold: 0.5 });

if (statsEl) statsObserver.observe(statsEl);

// ─── PILL HOVER RIPPLE ───────────────────────────────────
document.querySelectorAll('.pill').forEach(pill => {
  pill.addEventListener('mouseenter', function () {
    this.style.transform = 'translateY(-3px) scale(1.03)';
  });
  pill.addEventListener('mouseleave', function () {
    this.style.transform = '';
  });
});
