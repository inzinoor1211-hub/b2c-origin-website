'use strict';

// ===== NAV SCROLL =====
const nav = document.getElementById('nav');
window.addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', window.scrollY > 50);
}, { passive: true });

// ===== BURGER MENU =====
const burger = document.getElementById('burger');
const mobileMenu = document.getElementById('mobileMenu');
const mobileClose = document.getElementById('mobileClose');

function openMenu() {
  burger.classList.add('open');
  mobileMenu.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeMenu() {
  burger.classList.remove('open');
  mobileMenu.classList.remove('open');
  document.body.style.overflow = '';
}

if (burger) burger.addEventListener('click', () => {
  mobileMenu.classList.contains('open') ? closeMenu() : openMenu();
});
if (mobileClose) mobileClose.addEventListener('click', closeMenu);
document.querySelectorAll('.mm-link').forEach(link => {
  link.addEventListener('click', closeMenu);
});

// ===== SCROLL REVEAL =====
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.08, rootMargin: '0px 0px -30px 0px' });

document.querySelectorAll('[data-reveal]').forEach((el, i) => {
  el.style.transitionDelay = `${(i % 4) * 0.07}s`;
  revealObserver.observe(el);
});

// ===== CONTACT FORM — Web3Forms =====
const form = document.getElementById('contactForm');
const toast = document.getElementById('toast');

if (form) {
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const btn = document.getElementById('formBtn');
    const resultBox = document.getElementById('form-result');
    const originalText = btn.textContent;

    btn.textContent = 'Sending…';
    btn.disabled = true;

    try {
      const data = new FormData(form);
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        body: data
      });
      const json = await res.json();

      if (json.success) {
        form.reset();
        resultBox.style.display = 'block';
        resultBox.style.background = '#d1fae5';
        resultBox.style.color = '#065f46';
        resultBox.textContent = '✅ Message sent! We\'ll get back to you within 24 hours.';
        if (toast) {
          toast.classList.add('show');
          setTimeout(() => toast.classList.remove('show'), 4000);
        }
      } else {
        resultBox.style.display = 'block';
        resultBox.style.background = '#fee2e2';
        resultBox.style.color = '#991b1b';
        resultBox.textContent = '❌ Something went wrong. Please try again or email us directly.';
      }
    } catch (err) {
      resultBox.style.display = 'block';
      resultBox.style.background = '#fee2e2';
      resultBox.style.color = '#991b1b';
      resultBox.textContent = '❌ Network error. Please check your connection and try again.';
    }

    btn.textContent = originalText;
    btn.disabled = false;
  });
}

// ===== FAQ ACCORDION =====
document.querySelectorAll('.faq-q').forEach(btn => {
  btn.addEventListener('click', () => {
    const item = btn.closest('.faq-item');
    const answer = item.querySelector('.faq-a');
    const isOpen = btn.getAttribute('aria-expanded') === 'true';

    // Close all others
    document.querySelectorAll('.faq-item').forEach(other => {
      other.querySelector('.faq-q').setAttribute('aria-expanded', 'false');
      other.querySelector('.faq-a').classList.remove('open');
    });

    if (!isOpen) {
      btn.setAttribute('aria-expanded', 'true');
      answer.classList.add('open');
    }
  });
});

// ===== ACTIVE NAV =====
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-links li a:not(.nav-btn)');

const activeObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navLinks.forEach(l => l.style.color = '');
      const t = document.querySelector(`.nav-links li a[href="#${entry.target.id}"]`);
      if (t) t.style.color = '#0a0a0a';
    }
  });
}, { threshold: 0.35 });

sections.forEach(s => activeObserver.observe(s));


// ===== COUNTER ANIMATION =====
function animateCounter(el, target, suffix) {
  const duration = 1800;
  const step = 16;
  const total = Math.ceil(duration / step);
  let count = 0;
  const increment = target / total;
  const timer = setInterval(() => {
    count += increment;
    if (count >= target) {
      count = target;
      clearInterval(timer);
    }
    el.textContent = (Number.isInteger(target) ? Math.floor(count) : count.toFixed(0)) + suffix;
  }, step);
}

const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const numEl = entry.target.querySelector('.stat-num');
      const text = numEl.textContent.trim();
      const match = text.match(/^([₹]?)(\d+)(.*)$/);
      if (match) {
        const prefix = match[1];
        const num = parseFloat(match[2]);
        const suffix = match[3];
        numEl.innerHTML = prefix + '0<span>' + suffix + '</span>';
        const span = numEl.querySelector('span');
        const mainNum = numEl.childNodes[0];

        let c = 0;
        const dur = 1600;
        const steps = 60;
        const inc = num / steps;
        const timer = setInterval(() => {
          c += inc;
          if (c >= num) { c = num; clearInterval(timer); }
          mainNum.textContent = prefix + Math.floor(c);
        }, dur / steps);
      }
      counterObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.5 });

document.querySelectorAll('.stat-item').forEach(el => counterObserver.observe(el));
