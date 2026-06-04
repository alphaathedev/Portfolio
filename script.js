/**
 * PORTFOLIO — MAMADOU ALPHA DIALLO
 * script.js — Interactions, animations, effets
 */

/* ============================================================
   1. NAVIGATION — scroll + hamburger
   ============================================================ */
(function initNavbar() {
  const navbar     = document.getElementById('navbar');
  const hamburger  = document.getElementById('hamburger');
  const navLinks   = document.getElementById('navLinks');
  const links      = navLinks.querySelectorAll('.nav-link');

  /* Sticky background on scroll */
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 40);
  }, { passive: true });

  /* Hamburger toggle */
  hamburger.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('open');
    hamburger.classList.toggle('open', isOpen);
    hamburger.setAttribute('aria-expanded', isOpen);
    document.body.style.overflow = isOpen ? 'hidden' : '';
  });

  /* Close menu on link click */
  links.forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('open');
      hamburger.classList.remove('open');
      document.body.style.overflow = '';
    });
  });

  /* Close on outside click */
  document.addEventListener('click', (e) => {
    if (!navbar.contains(e.target)) {
      navLinks.classList.remove('open');
      hamburger.classList.remove('open');
      document.body.style.overflow = '';
    }
  });

  /* Active link on scroll (highlight current section) */
  const sections = document.querySelectorAll('section[id]');
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.id;
        links.forEach(l => l.classList.toggle('active', l.getAttribute('href') === `#${id}`));
      }
    });
  }, { rootMargin: '-40% 0px -55% 0px' });
  sections.forEach(s => observer.observe(s));
})();


/* ============================================================
   2. TYPING EFFECT — Hero section
   ============================================================ */
(function initTypingEffect() {
  const el = document.getElementById('typingText');
  if (!el) return;

  const phrases = [
    'Génie Logiciel'
  ];

  let phraseIdx = 0;
  let charIdx   = 0;
  let isDeleting = false;
  let isPaused   = false;

  function type() {
    const current = phrases[phraseIdx];

    if (isPaused) {
      isPaused = false;
      setTimeout(type, 1500);
      return;
    }

    if (isDeleting) {
      charIdx--;
      el.textContent = current.substring(0, charIdx);
      if (charIdx === 0) {
        isDeleting = false;
        phraseIdx  = (phraseIdx + 1) % phrases.length;
        setTimeout(type, 350);
        return;
      }
      setTimeout(type, 45);
    } else {
      charIdx++;
      el.textContent = current.substring(0, charIdx);
      if (charIdx === current.length) {
        isDeleting = true;
        isPaused   = true;
        setTimeout(type, 0);
        return;
      }
      setTimeout(type, 90);
    }
  }

  setTimeout(type, 800);
})();


/* ============================================================
   3. PARTICLES — Hero background
   ============================================================ */
(function initParticles() {
  const container = document.getElementById('particles');
  if (!container) return;

  const COUNT = 28;

  for (let i = 0; i < COUNT; i++) {
    const p = document.createElement('div');
    p.className = 'particle';

    /* Random position, size and animation duration */
    const x    = Math.random() * 100;
    const y    = 20 + Math.random() * 75;
    const size = 1.5 + Math.random() * 3;
    const dur  = 6 + Math.random() * 12;
    const del  = Math.random() * 8;

    p.style.cssText = `
      left: ${x}%;
      top: ${y}%;
      width: ${size}px;
      height: ${size}px;
      animation-duration: ${dur}s;
      animation-delay: ${del}s;
    `;
    container.appendChild(p);
  }
})();


/* ============================================================
   4. SCROLL REVEAL — Animate sections on scroll
   ============================================================ */
(function initReveal() {
  const elements = document.querySelectorAll('.reveal-up, .reveal-left, .reveal-right');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        observer.unobserve(entry.target); // Animate once
      }
    });
  }, { threshold: 0.12 });

  elements.forEach(el => observer.observe(el));
})();


/* ============================================================
   5. SKILL BARS — Animate on scroll into view
   ============================================================ */
(function initSkillBars() {
  /* Progress bars */
  const fills = document.querySelectorAll('.skill-fill');
  const umlBars = document.querySelectorAll('.uml-bar div');

  const fillObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const target = entry.target;
        const width  = target.dataset.width || '0';
        /* Small delay so the reveal animation finishes first */
        setTimeout(() => {
          target.style.width = width + '%';
        }, 200);
        fillObserver.unobserve(target);
      }
    });
  }, { threshold: 0.3 });

  fills.forEach(f => fillObserver.observe(f));

  /* UML bars */
  const umlObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        setTimeout(() => {
          /* Width is already set inline from HTML */
          entry.target.style.transition = 'width 1.2s cubic-bezier(0.4,0,0.2,1) 0.3s';
          entry.target.style.width = entry.target.style.width; // Re-trigger
        }, 250);
        umlObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.3 });

  /* Force UML bars to animate from 0 */
  umlBars.forEach(bar => {
    const targetWidth = bar.style.width;
    bar.style.width = '0';
    bar.dataset.target = targetWidth;
    umlObserver.observe(bar);
  });

  /* Update the UML observer callback to use data-target */
  umlBars.forEach(bar => {
    const uObs = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          setTimeout(() => {
            entry.target.style.width = entry.target.dataset.target || '80%';
          }, 300);
          uObs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.3 });
    uObs.observe(bar);
  });
})();


/* ============================================================
   6. CONTACT FORM — Validation & feedback
   ============================================================ */
(function initContactForm() {
  const form        = document.getElementById('contactForm');
  if (!form) return;

  const nameInput   = document.getElementById('name');
  const emailInput  = document.getElementById('email');
  const msgInput    = document.getElementById('message');
  const nameError   = document.getElementById('nameError');
  const emailError  = document.getElementById('emailError');
  const msgError    = document.getElementById('messageError');
  const successMsg  = document.getElementById('formSuccess');

  /* Helpers */
  function isValidEmail(val) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val.trim());
  }

  function setError(input, errEl, msg) {
    input.style.borderColor = msg ? '#ff6b6b' : '';
    errEl.textContent = msg;
    return !!msg;
  }

  function clearError(input, errEl) {
    setError(input, errEl, '');
  }

  /* Live validation */
  nameInput.addEventListener('input', () => {
    if (nameInput.value.trim().length > 0) clearError(nameInput, nameError);
  });
  emailInput.addEventListener('input', () => {
    if (isValidEmail(emailInput.value)) clearError(emailInput, emailError);
  });
  msgInput.addEventListener('input', () => {
    if (msgInput.value.trim().length >= 10) clearError(msgInput, msgError);
  });

  /* Submit */
  form.addEventListener('submit', (e) => {
    e.preventDefault();

    let hasError = false;

    /* Name */
    if (nameInput.value.trim().length < 2) {
      hasError = setError(nameInput, nameError, 'Veuillez entrer votre nom (min. 2 caractères).');
    } else {
      clearError(nameInput, nameError);
    }

    /* Email */
    if (!isValidEmail(emailInput.value)) {
      hasError = setError(emailInput, emailError, 'Veuillez entrer une adresse email valide.');
    } else {
      clearError(emailInput, emailError);
    }

    /* Message */
    if (msgInput.value.trim().length < 10) {
      hasError = setError(msgInput, msgError, 'Votre message doit contenir au moins 10 caractères.');
    } else {
      clearError(msgInput, msgError);
    }

    if (hasError) return;

    /* Simulate send */
    const btn = form.querySelector('button[type="submit"]');
    btn.disabled = true;
    btn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Envoi en cours…';

    setTimeout(() => {
      form.reset();
      btn.disabled = false;
      btn.innerHTML = '<i class="fa-solid fa-paper-plane"></i> Envoyer le message';
      successMsg.classList.add('show');

      /* Hide success after 5s */
      setTimeout(() => successMsg.classList.remove('show'), 5000);
    }, 1400);
  });
})();


/* ============================================================
   7. SMOOTH SCROLL — For anchor links
   ============================================================ */
(function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const href = this.getAttribute('href');
      if (href === '#') return;
      const target = document.querySelector(href);
      if (!target) return;
      e.preventDefault();

      const navH = document.getElementById('navbar').offsetHeight;
      const top  = target.getBoundingClientRect().top + window.scrollY - navH;
      window.scrollTo({ top, behavior: 'smooth' });
    });
  });
})();


/* ============================================================
   8. PROJECT CARDS — Tilt effect (subtle)
   ============================================================ */
(function initCardTilt() {
  const cards = document.querySelectorAll('.project-card');

  cards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const cx   = rect.left + rect.width  / 2;
      const cy   = rect.top  + rect.height / 2;
      const dx   = (e.clientX - cx) / (rect.width  / 2);
      const dy   = (e.clientY - cy) / (rect.height / 2);
      card.style.transform = `
        translateY(-6px)
        rotateX(${-dy * 4}deg)
        rotateY(${dx * 4}deg)
      `;
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  });
})();


/* ============================================================
   9. COUNTER ANIMATION — Hero stats
   ============================================================ */
(function initCounters() {
  const stats = document.querySelectorAll('.stat-num');
  let triggered = false;

  const observer = new IntersectionObserver(entries => {
    if (entries[0].isIntersecting && !triggered) {
      triggered = true;
      stats.forEach(el => {
        const raw   = el.textContent;
        const num   = parseFloat(raw);
        const suffix = raw.replace(/[0-9.]/g, '');
        if (isNaN(num)) return;

        let start = 0;
        const duration = 1200;
        const step = 16;
        const increment = num / (duration / step);

        const timer = setInterval(() => {
          start += increment;
          if (start >= num) {
            start = num;
            clearInterval(timer);
          }
          el.textContent = (Number.isInteger(num) ? Math.round(start) : start.toFixed(1)) + suffix;
        }, step);
      });
    }
  }, { threshold: 0.5 });

  const heroStats = document.querySelector('.hero-stats');
  if (heroStats) observer.observe(heroStats);
})();
