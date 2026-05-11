/* ===== TechHub Main JavaScript ===== */

document.addEventListener('DOMContentLoaded', () => {
  // --- Mobile Nav Toggle ---
  const navToggle = document.querySelector('.nav-toggle');
  const navMenu = document.querySelector('.nav-menu');
  if (navToggle && navMenu) {
    navToggle.addEventListener('click', () => {
      navMenu.classList.toggle('open');
      navToggle.setAttribute('aria-expanded', navMenu.classList.contains('open'));
    });
    document.addEventListener('click', (e) => {
      if (!navToggle.contains(e.target) && !navMenu.contains(e.target)) {
        navMenu.classList.remove('open');
        navToggle.setAttribute('aria-expanded', 'false');
      }
    });
  }

  // --- Header Scroll Effect ---
  const header = document.querySelector('.site-header');
  if (header) {
    window.addEventListener('scroll', () => {
      header.classList.toggle('scrolled', window.scrollY > 50);
    });
  }

  // --- Hero Slider ---
  const slides = document.querySelectorAll('.hero-slide');
  const dots = document.querySelectorAll('.hero-dot');
  const prevBtn = document.querySelector('.hero-prev');
  const nextBtn = document.querySelector('.hero-next');
  let current = 0;
  let slideInterval;

  function goToSlide(n) {
    slides.forEach(s => s.classList.remove('active'));
    dots.forEach(d => d.classList.remove('active'));
    current = (n + slides.length) % slides.length;
    slides[current].classList.add('active');
    if (dots[current]) dots[current].classList.add('active');
  }

  if (slides.length > 0) {
    goToSlide(0);
    if (prevBtn) prevBtn.addEventListener('click', () => { goToSlide(current - 1); resetAutoSlide(); });
    if (nextBtn) nextBtn.addEventListener('click', () => { goToSlide(current + 1); resetAutoSlide(); });
    dots.forEach((dot, i) => dot.addEventListener('click', () => { goToSlide(i); resetAutoSlide(); }));

    function startAutoSlide() { slideInterval = setInterval(() => goToSlide(current + 1), 5000); }
    function resetAutoSlide() { clearInterval(slideInterval); startAutoSlide(); }
    startAutoSlide();
  }

  // --- FAQ Accordion ---
  document.querySelectorAll('.faq-question').forEach(btn => {
    btn.addEventListener('click', () => {
      const item = btn.parentElement;
      const wasOpen = item.classList.contains('open');
      // Close all in same group
      item.closest('.faq-list')?.querySelectorAll('.faq-item').forEach(i => i.classList.remove('open'));
      if (!wasOpen) item.classList.add('open');
      btn.setAttribute('aria-expanded', !wasOpen);
    });
  });

  // --- Contact Form Validation ---
  const form = document.getElementById('contact-form');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      let valid = true;

      // Reset
      form.querySelectorAll('.form-group').forEach(g => g.classList.remove('invalid'));

      // Name
      const name = form.querySelector('#name');
      if (name && name.value.trim().length < 2) {
        name.closest('.form-group').classList.add('invalid');
        valid = false;
      }

      // Email
      const email = form.querySelector('#email');
      const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (email && !emailRe.test(email.value.trim())) {
        email.closest('.form-group').classList.add('invalid');
        valid = false;
      }

      // Subject
      const subject = form.querySelector('#subject');
      if (subject && subject.value.trim().length < 2) {
        subject.closest('.form-group').classList.add('invalid');
        valid = false;
      }

      // Message
      const message = form.querySelector('#message');
      if (message && message.value.trim().length < 10) {
        message.closest('.form-group').classList.add('invalid');
        valid = false;
      }

      // Consent
      const consent = form.querySelector('#consent');
      if (consent && !consent.checked) {
        consent.closest('.form-check')?.classList.add('invalid');
        valid = false;
      }

      if (valid) {
        form.style.display = 'none';
        const success = document.querySelector('.form-success');
        if (success) success.classList.add('show');
      }
    });
  }

  // --- Back to Top ---
  const btt = document.querySelector('.back-to-top');
  if (btt) {
    window.addEventListener('scroll', () => {
      btt.classList.toggle('visible', window.scrollY > 400);
    });
    btt.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // --- Scroll Animations ---
  const fadeEls = document.querySelectorAll('.fade-up');
  if (fadeEls.length > 0) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        }
      });
    }, { threshold: 0.1 });
    fadeEls.forEach(el => observer.observe(el));
  }

  // --- Active Nav Link ---
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-menu a').forEach(link => {
    const href = link.getAttribute('href');
    if (href === currentPage || (currentPage === '' && href === 'index.html')) {
      link.classList.add('active');
      link.setAttribute('aria-current', 'page');
    }
  });
});
