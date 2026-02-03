(function () {
  'use strict';

  // Hero slider - like bkphomes carousel
  var heroSlides = document.querySelectorAll('.hero-slide');
  var heroDots = document.querySelectorAll('.hero-dot');
  var currentSlide = 0;
  var slideInterval;

  function showSlide(index) {
    if (index >= heroSlides.length) currentSlide = 0;
    else if (index < 0) currentSlide = heroSlides.length - 1;
    else currentSlide = index;

    heroSlides.forEach(function (slide, i) {
      slide.classList.toggle('active', i === currentSlide);
    });
    heroDots.forEach(function (dot, i) {
      dot.classList.toggle('active', i === currentSlide);
    });
  }

  function nextSlide() {
    showSlide(currentSlide + 1);
  }

  function startSlider() {
    slideInterval = setInterval(nextSlide, 5000);
  }

  function stopSlider() {
    clearInterval(slideInterval);
  }

  if (heroSlides.length && heroDots.length) {
    startSlider();
    heroDots.forEach(function (dot, i) {
      dot.addEventListener('click', function () {
        stopSlider();
        showSlide(i);
        startSlider();
      });
    });
  }

  // Mobile menu toggle
  var menuBtn = document.querySelector('.mobile-menu-btn');
  var mainNav = document.querySelector('.main-nav');

  if (menuBtn && mainNav) {
    menuBtn.addEventListener('click', function () {
      mainNav.classList.toggle('open');
      menuBtn.setAttribute('aria-expanded', mainNav.classList.contains('open'));
    });

    // Close menu when clicking a link (for anchor links)
    mainNav.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        mainNav.classList.remove('open');
        menuBtn.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // Smooth scroll for anchor links (backup for older browsers)
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      var targetId = this.getAttribute('href');
      if (targetId === '#') return;
      var target = document.querySelector(targetId);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  // Contact form - submit to Formspree mailing service
  var contactForm = document.querySelector('.contact-form');
  if (contactForm) {
    var formId = contactForm.getAttribute('data-formspree-id');
    var messageEl = contactForm.querySelector('.form-message');
    var btn = contactForm.querySelector('button[type="submit"]');

    contactForm.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!formId || formId === 'your-form-id') {
        if (messageEl) messageEl.textContent = 'Please set your Formspree form ID in the form (data-formspree-id).';
        return;
      }

      var originalText = btn.textContent;
      btn.textContent = 'Sending...';
      btn.disabled = true;
      if (messageEl) messageEl.textContent = '';
      messageEl && messageEl.classList.remove('form-message--error', 'form-message--success');

      fetch('https://formspree.io/f/' + formId, {
        method: 'POST',
        body: new FormData(contactForm),
        headers: { Accept: 'application/json' }
      })
        .then(function (res) {
          if (res.ok) {
            contactForm.reset();
            if (messageEl) {
              messageEl.textContent = 'Thanks! Your message has been sent.';
              messageEl.classList.add('form-message--success');
            }
            btn.textContent = 'Message Sent!';
          } else {
            return res.json().then(function (data) {
              throw data;
            });
          }
        })
        .catch(function (err) {
          var msg = (err && err.error) ? err.error : 'Something went wrong. Please try again or email us directly.';
          if (messageEl) {
            messageEl.textContent = msg;
            messageEl.classList.add('form-message--error');
          }
          btn.textContent = originalText;
        })
        .finally(function () {
          btn.disabled = false;
          setTimeout(function () {
            btn.textContent = originalText;
            if (messageEl) messageEl.textContent = '';
            messageEl && messageEl.classList.remove('form-message--error', 'form-message--success');
          }, 4000);
        });
    });
  }

  // Header scroll - optional: add shadow on scroll
  var header = document.querySelector('.main-header');
  if (header) {
    window.addEventListener('scroll', function () {
      header.classList.toggle('scrolled', window.scrollY > 20);
    });
  }
})();
