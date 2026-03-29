/* ==========================================
   CAFE VILLE VILLA — SCROLL ANIMATIONS
   Intersection Observer based AOS system
   ========================================== */

(function () {
  // ========================
  // AOS - Animate on Scroll
  // ========================
  function initAOS() {
    const elements = document.querySelectorAll('[data-aos]');
    if (!elements.length) return;

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('aos-animate');
          observer.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.12,
      rootMargin: '0px 0px -60px 0px'
    });

    elements.forEach(el => observer.observe(el));
  }

  // ========================
  // PARALLAX EFFECT
  // ========================
  function initParallax() {
    const heroImg = document.getElementById('hero-food-img');
    if (!heroImg) return;

    window.addEventListener('scroll', () => {
      const scrollY = window.scrollY;
      const maxScroll = window.innerHeight;
      if (scrollY < maxScroll) {
        heroImg.style.transform = `translateY(${scrollY * 0.08}px)`;
      }
    }, { passive: true });
  }

  // ========================
  // MAGNETIC BUTTON EFFECT
  // ========================
  function initMagneticButtons() {
    if (window.innerWidth < 768) return; // disable on mobile

    document.querySelectorAll('.btn-primary, .btn-outline, .nav-cta').forEach(btn => {
      btn.addEventListener('mousemove', (e) => {
        const rect = btn.getBoundingClientRect();
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;
        btn.style.transform = `translate(${x * 0.15}px, ${y * 0.15}px) translateY(-3px)`;
      });

      btn.addEventListener('mouseleave', () => {
        btn.style.transform = '';
      });
    });
  }

  // ========================
  // CURSOR GLOW (desktop only)
  // ========================
  function initCursorGlow() {
    if (window.matchMedia('(pointer: coarse)').matches) return; // skip on touch devices

    const glow = document.createElement('div');
    glow.style.cssText = `
      position: fixed;
      width: 300px;
      height: 300px;
      border-radius: 50%;
      background: radial-gradient(circle, rgba(245,158,11,0.06) 0%, transparent 70%);
      pointer-events: none;
      z-index: 9998;
      transform: translate(-50%, -50%);
      transition: opacity 0.3s ease;
      mix-blend-mode: screen;
    `;
    document.body.appendChild(glow);

    document.addEventListener('mousemove', (e) => {
      glow.style.left = e.clientX + 'px';
      glow.style.top  = e.clientY + 'px';
      glow.style.opacity = '1';
    });

    document.addEventListener('mouseleave', () => {
      glow.style.opacity = '0';
    });
  }

  // ========================
  // NAVBAR HIGHLIGHT ON SCROLL
  // ========================
  function initScrollSpy() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');
    if (!sections.length || !navLinks.length) return;

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const id = entry.target.id;
          navLinks.forEach(link => {
            link.classList.toggle('active', link.getAttribute('href').includes(id));
          });
        }
      });
    }, { threshold: 0.4 });

    sections.forEach(s => observer.observe(s));
  }

  // ========================
  // CARD TILT EFFECT
  // ========================
  function initCardTilt() {
    if (window.innerWidth < 768) return;

    document.querySelectorAll('.dish-card, .testi-card, .menu-item-card').forEach(card => {
      card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width - 0.5;
        const y = (e.clientY - rect.top) / rect.height - 0.5;
        card.style.transform = `perspective(600px) rotateY(${x * 6}deg) rotateX(${-y * 6}deg) translateY(-6px)`;
      });

      card.addEventListener('mouseleave', () => {
        card.style.transform = '';
      });
    });
  }

  // ========================
  // STAGGER CHILDREN
  // ========================
  function initStagger() {
    document.querySelectorAll('.menu-grid, .testi-grid, .featured-grid').forEach(grid => {
      const children = grid.querySelectorAll('[data-aos]');
      children.forEach((child, i) => {
        if (!child.hasAttribute('data-aos-delay')) {
          child.setAttribute('data-aos-delay', String(i * 80));
          child.style.transitionDelay = (i * 0.08) + 's';
        }
      });
    });
  }

  // ========================
  // SMOOTH REVEAL on scroll
  // ========================
  function initSmoothReveals() {
    const style = document.createElement('style');
    style.textContent = `
      .reveal-up {
        opacity: 0;
        transform: translateY(25px);
        transition: opacity 0.7s ease, transform 0.7s ease;
      }
      .reveal-up.visible {
        opacity: 1;
        transform: translateY(0);
      }
    `;
    document.head.appendChild(style);

    const revealEls = document.querySelectorAll('.section-tag, .section-title, .section-desc');
    revealEls.forEach(el => el.classList.add('reveal-up'));

    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.2 });

    revealEls.forEach(el => revealObserver.observe(el));
  }

  // ========================
  // HERO TYPEWRITER EFFECT
  // ========================
  function initTypewriter() {
    const subtitleEl = document.querySelector('.hero-subtitle');
    if (!subtitleEl) return;

    const fullText = subtitleEl.textContent.trim();
    subtitleEl.textContent = '';

    let i = 0;
    const type = () => {
      if (i < fullText.length) {
        subtitleEl.textContent += fullText[i++];
        setTimeout(type, 22);
      }
    };

    // Start after preloader
    setTimeout(type, 2600);
  }

  // ========================
  // INIT ALL
  // ========================
  document.addEventListener('DOMContentLoaded', () => {
    setTimeout(initAOS, 100);
    initParallax();
    initCursorGlow();
    initCardTilt();
    initStagger();
    initSmoothReveals();

    // Only magnetic on desktop
    if (window.innerWidth > 768) {
      initMagneticButtons();
      initScrollSpy();
    }

    // Typewriter on home page only
    if (document.getElementById('hero')) {
      initTypewriter();
    }
  });

})();
