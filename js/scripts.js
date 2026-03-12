/* ============================================================
   RAZA & ASSOCIATES — scripts.js
   Multi-page website JavaScript
============================================================ */

// ---- MOBILE MENU ----
function toggleMobile() {
  document.getElementById('mobileMenu').classList.toggle('open');
}

// ---- SCROLL: nav, progress, back-to-top, parallax ----
let ticking = false;
window.addEventListener('scroll', () => {
  if (!ticking) {
    requestAnimationFrame(() => {
      const scrollY = window.scrollY;
      const docH = document.documentElement.scrollHeight - window.innerHeight;

      // Nav scroll class
      const mainNav = document.getElementById('mainNav');
      if (mainNav) mainNav.classList.toggle('scrolled', scrollY > 40);

      // Scroll progress bar
      const prog = document.getElementById('scrollProgress');
      if (prog) prog.style.width = (docH > 0 ? (scrollY / docH) * 100 : 0) + '%';

      // Back to top
      const btt = document.getElementById('backToTop');
      if (btt) btt.classList.toggle('visible', scrollY > 400);

      // Parallax on hero (home page)
      const hero = document.querySelector('.hero');
      if (hero) {
        const pattern = hero.querySelector('.hero-pattern');
        if (pattern) pattern.style.transform = `translateY(${scrollY * 0.18}px) translateY(-50%)`;
        const floatIcon = hero.querySelector('.hero-floating-icon');
        if (floatIcon) floatIcon.style.transform = `translateY(${scrollY * 0.12}px)`;
      }

      ticking = false;
    });
    ticking = true;
  }
});

// ---- SCROLL REVEAL ----
function initReveal() {
  const elements = document.querySelectorAll('.reveal, .reveal-stagger');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  elements.forEach(el => observer.observe(el));
}

// ---- AUTO-ADD REVEAL CLASSES TO SECTIONS ----
function autoReveal() {
  document.querySelectorAll('.section-label').forEach((el) => {
    if (!el.closest('.reveal')) el.classList.add('reveal', 'reveal-left');
  });
  document.querySelectorAll('.section-title:not(.light)').forEach(el => {
    if (!el.classList.contains('reveal')) el.classList.add('reveal');
  });
  document.querySelectorAll('.practice-grid, .cases-grid, .team-grid, .testimonials-grid, .blog-grid, .mission-grid').forEach(el => {
    el.classList.add('reveal-stagger');
  });
  document.querySelectorAll('.case-full-card, .blog-post-card, .team-full-card').forEach((el, i) => {
    el.classList.add('reveal');
    el.style.transitionDelay = (i % 2 * 0.1) + 's';
  });
  document.querySelectorAll('.about-grid, .about-story').forEach(el => {
    const children = el.children;
    if (children[0]) { children[0].classList.add('reveal', 'reveal-left'); }
    if (children[1]) { children[1].classList.add('reveal', 'reveal-right'); }
  });
  document.querySelectorAll('.metric-item').forEach((el, i) => {
    el.classList.add('reveal');
    el.style.transitionDelay = (i * 0.12) + 's';
  });
  document.querySelectorAll('.contact-item, .value-item').forEach((el, i) => {
    el.classList.add('reveal');
    el.style.transitionDelay = (i * 0.08) + 's';
  });
  document.querySelectorAll('.cta-content').forEach(el => el.classList.add('reveal', 'reveal-scale'));
}

// ---- FAQ SMOOTH ACCORDION ----
function toggleFaq(el) {
  const answer = el.nextElementSibling;
  const isOpen = el.classList.contains('open');

  // Close all
  document.querySelectorAll('.faq-question').forEach(q => {
    q.classList.remove('open');
    q.nextElementSibling.classList.remove('open');
  });

  if (!isOpen) {
    el.classList.add('open');
    answer.classList.add('open');
  }
}

// ---- CASE FILTER with animation ----
function filterCases(cat, btn) {
  document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');

  const cards = document.querySelectorAll('.case-full-card');
  cards.forEach((card, i) => {
    const show = cat === 'all' || card.dataset.cat === cat;
    if (!show) {
      card.style.opacity = '0';
      card.style.transform = 'scale(0.95)';
      setTimeout(() => { card.style.display = 'none'; }, 250);
    } else {
      card.style.display = 'block';
      card.style.opacity = '0';
      card.style.transform = 'scale(0.95)';
      setTimeout(() => {
        card.style.transition = 'all 0.35s ease';
        card.style.opacity = '1';
        card.style.transform = 'scale(1)';
      }, 50 + i * 60);
    }
  });
}

// ---- CONTACT FORM ----
function submitForm() {
  const name = document.getElementById('cf-name').value.trim();
  const phone = document.getElementById('cf-phone').value.trim();
  const type = document.getElementById('cf-type').value;
  const msg = document.getElementById('cf-message').value.trim();
  if (!name || !phone || !type || !msg) {
    [['cf-name', name], ['cf-phone', phone], ['cf-type', type], ['cf-message', msg]].forEach(([id, val]) => {
      if (!val) {
        const el = document.getElementById(id);
        el.style.borderColor = '#e53e3e';
        el.style.animation = 'shake 0.4s ease';
        setTimeout(() => { el.style.animation = ''; }, 400);
      }
    });
    return;
  }
  const btn = event.currentTarget;
  btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
  btn.style.opacity = '0.8';
  setTimeout(() => {
    btn.innerHTML = '<i class="fas fa-paper-plane"></i> Submit Consultation Request';
    btn.style.opacity = '1';
    const success = document.getElementById('formSuccess');
    success.style.display = 'block';
    success.style.animation = 'fadeUp 0.5s ease';
    ['cf-name','cf-phone','cf-email','cf-type','cf-time','cf-message'].forEach(id => {
      const el = document.getElementById(id);
      if (!el) return;
      if (el.tagName === 'SELECT') el.selectedIndex = 0;
      else el.value = '';
      el.style.borderColor = '';
    });
  }, 1200);
}

// ---- COUNTER ANIMATION ----
function animateCounters() {
  document.querySelectorAll('.metric-num').forEach(el => {
    const text = el.textContent.trim();
    const num = parseInt(text.replace(/\D/g, ''));
    if (!num) return;
    const suffix = text.replace(/[0-9]/g, '');
    const duration = 1800;
    const startTime = performance.now();
    function update(currentTime) {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.round(eased * num);
      el.textContent = current + suffix;
      if (progress < 1) requestAnimationFrame(update);
    }
    requestAnimationFrame(update);
  });
}

const metricsObserver = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      animateCounters();
      metricsObserver.disconnect();
    }
  });
}, { threshold: 0.3 });

const metricsEl = document.querySelector('.metrics');
if (metricsEl) metricsObserver.observe(metricsEl);

// ---- RIPPLE EFFECT on buttons ----
document.addEventListener('click', (e) => {
  const btn = e.target.closest('.btn-primary, .btn-outline, .btn-outline-dark, .btn-whatsapp, .btn-consult');
  if (!btn) return;
  const ripple = document.createElement('span');
  ripple.className = 'btn-ripple';
  const rect = btn.getBoundingClientRect();
  const size = Math.max(rect.width, rect.height);
  ripple.style.width = ripple.style.height = size + 'px';
  ripple.style.left = (e.clientX - rect.left - size/2) + 'px';
  ripple.style.top = (e.clientY - rect.top - size/2) + 'px';
  btn.style.position = 'relative';
  btn.style.overflow = 'hidden';
  btn.appendChild(ripple);
  setTimeout(() => ripple.remove(), 600);
});

// ---- INIT ----
autoReveal();
initReveal();

// Close mobile menu when clicking outside
document.addEventListener('click', (e) => {
  const menu = document.getElementById('mobileMenu');
  const hamburger = document.querySelector('.hamburger');
  if (menu && menu.classList.contains('open') && !menu.contains(e.target) && hamburger && !hamburger.contains(e.target)) {
    menu.classList.remove('open');
  }
});
