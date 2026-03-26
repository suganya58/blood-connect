/**
 * Blood Connect System - Global JavaScript
 * Handles: navigation, hamburger menu, form utilities, alerts
 */

// ===== HAMBURGER MENU =====
document.addEventListener('DOMContentLoaded', function () {
  const hamburger = document.getElementById('hamburger');
  const mobileMenu = document.getElementById('mobileMenu');

  if (hamburger && mobileMenu) {
    hamburger.addEventListener('click', function () {
      mobileMenu.classList.toggle('open');
      const isOpen = mobileMenu.classList.contains('open');
      hamburger.setAttribute('aria-expanded', isOpen);

      // Animate hamburger lines
      const spans = hamburger.querySelectorAll('span');
      if (isOpen) {
        spans[0].style.transform = 'translateY(7px) rotate(45deg)';
        spans[1].style.opacity = '0';
        spans[2].style.transform = 'translateY(-7px) rotate(-45deg)';
      } else {
        spans[0].style.transform = '';
        spans[1].style.opacity = '';
        spans[2].style.transform = '';
      }
    });

    // Close mobile menu when clicking a link
    mobileMenu.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        mobileMenu.classList.remove('open');
        const spans = hamburger.querySelectorAll('span');
        spans[0].style.transform = '';
        spans[1].style.opacity = '';
        spans[2].style.transform = '';
      });
    });

    // Close menu when clicking outside
    document.addEventListener('click', function (e) {
      if (!hamburger.contains(e.target) && !mobileMenu.contains(e.target)) {
        mobileMenu.classList.remove('open');
        const spans = hamburger.querySelectorAll('span');
        spans[0].style.transform = '';
        spans[1].style.opacity = '';
        spans[2].style.transform = '';
      }
    });
  }

  // ===== ACTIVE NAV LINK HIGHLIGHTING =====
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a, .mobile-menu a').forEach(function (link) {
    const href = link.getAttribute('href');
    if (href && href === currentPage) {
      link.classList.add('active');
    }
  });

  // ===== SMOOTH SCROLL FOR ANCHOR LINKS =====
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  // ===== AUTO-DISMISS ALERTS =====
  document.querySelectorAll('.alert.show').forEach(function (alert) {
    setTimeout(function () {
      alert.classList.remove('show');
    }, 6000);
  });

  // ===== ANIMATE NUMBERS (hero stats) =====
  animateNumbers();

  // ===== SET MIN DATE FOR DATE INPUTS =====
  const today = new Date().toISOString().split('T')[0];
  document.querySelectorAll('input[type="date"][id="requestDate"]').forEach(function (input) {
    input.setAttribute('min', today);
  });
});

// ===== COUNTER ANIMATION =====
function animateNumbers() {
  const counters = document.querySelectorAll('[data-count]');
  counters.forEach(function (counter) {
    const target = parseInt(counter.getAttribute('data-count'), 10);
    const duration = 1500;
    const step = target / (duration / 16);
    let current = 0;

    const timer = setInterval(function () {
      current += step;
      if (current >= target) {
        current = target;
        clearInterval(timer);
      }
      counter.textContent = Math.floor(current).toLocaleString();
    }, 16);
  });
}

// ===== UTILITY: Show alert temporarily =====
function showAlert(id, duration) {
  const el = document.getElementById(id);
  if (!el) return;
  el.classList.add('show');
  if (duration) {
    setTimeout(function () {
      el.classList.remove('show');
    }, duration);
  }
}

// ===== UTILITY: Hide alert =====
function hideAlert(id) {
  const el = document.getElementById(id);
  if (el) el.classList.remove('show');
}

// ===== UTILITY: Validate email =====
function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

// ===== UTILITY: Validate phone =====
function isValidPhone(phone) {
  return /^\d{10}$/.test(phone.replace(/[\s\-\(\)]/g, ''));
}

// ===== STICKY NAV SHADOW =====
window.addEventListener('scroll', function () {
  const navbar = document.querySelector('.navbar');
  if (navbar) {
    if (window.scrollY > 10) {
      navbar.style.boxShadow = '0 2px 16px rgba(0,0,0,0.12)';
    } else {
      navbar.style.boxShadow = '0 1px 3px rgba(0,0,0,0.08)';
    }
  }
});

// ===== BACK TO TOP (optional) =====
document.addEventListener('DOMContentLoaded', function () {
  const btn = document.createElement('button');
  btn.innerHTML = 'â';
  btn.title = 'Back to top';
  btn.style.cssText = `
    position: fixed; bottom: 24px; right: 24px;
    width: 40px; height: 40px;
    background: var(--red); color: white;
    border: none; border-radius: 50%;
    font-size: 1.1rem; font-weight: 700;
    cursor: pointer; z-index: 999;
    display: none;
    align-items: center; justify-content: center;
    box-shadow: 0 4px 12px rgba(192,57,43,0.4);
    transition: all 0.22s ease;
  `;

  btn.addEventListener('click', function () {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  btn.addEventListener('mouseenter', function () {
    btn.style.transform = 'scale(1.1)';
  });
  btn.addEventListener('mouseleave', function () {
    btn.style.transform = '';
  });

  document.body.appendChild(btn);

  window.addEventListener('scroll', function () {
    btn.style.display = window.scrollY > 300 ? 'flex' : 'none';
  });
});
