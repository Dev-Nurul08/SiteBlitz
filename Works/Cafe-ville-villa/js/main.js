/* ==========================================
   CAFE VILLE VILLA — MAIN JS
   Navigation, Preloader, Interactions
   ========================================== */

document.addEventListener('DOMContentLoaded', function () {

  // ========================
  // PRELOADER
  // ========================
  const preloader = document.getElementById('preloader');
  if (preloader) {
    const dismissPreloader = () => {
      preloader.classList.add('hidden');
      sessionStorage.setItem('cvv_preloader_shown', '1');
      // Only restore scroll if the mobile menu is NOT open
      if (!document.body.classList.contains('menu-open')) {
        document.body.style.overflow = '';
      }
    };

    // Skip preloader on return visits within the same session
    if (sessionStorage.getItem('cvv_preloader_shown')) {
      preloader.classList.add('hidden');
      document.body.style.overflow = '';
    } else {
      window.addEventListener('load', () => setTimeout(dismissPreloader, 800));
      // Hard fallback — always free scroll after 1.8s
      setTimeout(dismissPreloader, 1800);
      document.body.style.overflow = 'hidden'; // locked only during preload
    }
  } else {
    document.body.style.overflow = '';
  }

  // ========================
  // NAVBAR SCROLL BEHAVIOR
  // ========================
  const navbar = document.getElementById('navbar');
  if (navbar) {
    const handleNavScroll = () => {
      if (window.scrollY > 60) {
        navbar.classList.add('scrolled');
      } else {
        navbar.classList.remove('scrolled');
      }
    };
    window.addEventListener('scroll', handleNavScroll, { passive: true });
    handleNavScroll();
  }

  // ========================
  // ACTIVE NAV LINK
  // ========================
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-link').forEach(link => {
    const href = link.getAttribute('href');
    if (href === currentPage || (currentPage === '' && href === 'index.html')) {
      link.classList.add('active');
    } else {
      link.classList.remove('active');
    }
  });

  // ========================
  // HAMBURGER MENU
  // ========================
  const hamburger = document.getElementById('hamburger');
  const navLinks  = document.getElementById('nav-links');
  let overlay = document.querySelector('.nav-overlay');

  // Move nav-links to <body> so it is independent of navbar's stacking context.
  // This prevents position:fixed from being clipped/contained by the navbar.
  if (navLinks && window.innerWidth <= 768) {
    document.body.appendChild(navLinks);

    // Inject close (×) button inside the panel
    const closeBtn = document.createElement('button');
    closeBtn.setAttribute('aria-label', 'Close menu');
    closeBtn.id = 'nav-close-btn';
    closeBtn.innerHTML = '&times;';
    navLinks.insertBefore(closeBtn, navLinks.firstChild);
  }

  if (!overlay) {
    overlay = document.createElement('div');
    overlay.classList.add('nav-overlay');
    document.body.appendChild(overlay);
  }

  function openMenu() {
    hamburger.classList.add('open');
    navLinks.classList.add('open');
    overlay.classList.add('show');
    document.body.classList.add('menu-open');
    document.body.style.overflow = 'hidden';
  }

  function closeMenu() {
    hamburger.classList.remove('open');
    navLinks.classList.remove('open');
    overlay.classList.remove('show');
    document.body.classList.remove('menu-open');
    document.body.style.overflow = '';
  }

  if (hamburger) {
    const toggleMenu = (e) => {
      e.stopPropagation();
      if (hamburger.classList.contains('open')) closeMenu();
      else openMenu();
    };
    hamburger.addEventListener('click', toggleMenu);
    hamburger.addEventListener('touchend', (e) => { e.preventDefault(); toggleMenu(e); }, { passive: false });
  }

  // Wire the injected close button
  const navCloseBtn = document.getElementById('nav-close-btn');
  if (navCloseBtn) {
    navCloseBtn.addEventListener('click', closeMenu);
    navCloseBtn.addEventListener('touchend', (e) => { e.preventDefault(); closeMenu(); }, { passive: false });
  }

  overlay.addEventListener('click', closeMenu);
  overlay.addEventListener('touchend', closeMenu);

  // Close menu on Escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && hamburger && hamburger.classList.contains('open')) closeMenu();
  });

  // Close menu on nav link click (mobile)
  document.querySelectorAll('.nav-link, .nav-cta').forEach(link => {
    link.addEventListener('click', closeMenu);
  });

  // ========================
  // ADD VEG INDICATOR
  // ========================
  const vegIndicator = document.createElement('div');
  vegIndicator.className = 'veg-indicator';
  vegIndicator.textContent = '🌿';
  vegIndicator.setAttribute('title', '100% Pure Vegetarian');
  document.body.appendChild(vegIndicator);

  // ========================
  // CONTACT FORM HANDLER
  // ========================
  const contactForm = document.getElementById('contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', function (e) {
      e.preventDefault();
      const btn = contactForm.querySelector('.btn-primary');
      const formSuccess = document.getElementById('form-success');

      btn.textContent = 'Sending…';
      btn.style.opacity = '0.7';

      setTimeout(() => {
        contactForm.style.display = 'none';
        if (formSuccess) {
          formSuccess.classList.add('show');
        }
      }, 1500);
    });
  }

  // ========================
  // LIGHTBOX (Gallery)
  // ========================
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightbox-img');

  if (lightbox && lightboxImg) {
    document.querySelectorAll('.gallery-item').forEach(item => {
      item.addEventListener('click', () => {
        const img = item.querySelector('img');
        if (img) {
          lightboxImg.src = img.src;
          lightboxImg.alt = img.alt;
          lightbox.classList.add('open');
          document.body.style.overflow = 'hidden';
        }
      });
    });

    const closeLightbox = () => {
      lightbox.classList.remove('open');
      document.body.style.overflow = '';
    };

    document.getElementById('lightbox-close')?.addEventListener('click', closeLightbox);
    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) closeLightbox();
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeLightbox();
    });
  }

  // ========================
  // MENU FILTER (Menu Page)
  // ========================
  const filterBtns = document.querySelectorAll('.filter-btn');
  const menuCards = document.querySelectorAll('.menu-item-card');

  if (filterBtns.length && menuCards.length) {
    filterBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        const filter = btn.getAttribute('data-filter');
        menuCards.forEach(card => {
          const cat = card.getAttribute('data-category');
          if (filter === 'all' || cat === filter) {
            card.style.display = '';
            card.style.animation = 'fadeUp 0.4s ease forwards';
          } else {
            card.style.display = 'none';
          }
        });
      });
    });
  }

  // ========================
  // NUMBER COUNTER ANIMATION
  // ========================
  function animateCounter(el, target, suffix = '') {
    let current = 0;
    const step = target / 60;
    const timer = setInterval(() => {
      current += step;
      if (current >= target) {
        current = target;
        clearInterval(timer);
      }
      el.textContent = Math.floor(current) + suffix;
    }, 20);
  }

  const statNums = document.querySelectorAll('.stat-num, .milestone-number');
  if (statNums.length) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const el = entry.target;
          const text = el.textContent;
          const num = parseInt(text.replace(/\D/g, ''));
          const suffix = text.replace(/[\d]/g, '');
          if (!isNaN(num)) animateCounter(el, num, suffix);
          observer.unobserve(el);
        }
      });
    }, { threshold: 0.5 });

    statNums.forEach(el => observer.observe(el));
  }

  // ========================
  // TESTIMONIAL AUTO-SCROLL
  // ========================
  const testiCards = document.querySelectorAll('.testi-card');
  let current = 0;

  if (window.innerWidth < 768 && testiCards.length > 1) {
    setInterval(() => {
      testiCards[current].style.opacity = '0.5';
      testiCards[current].style.transform = 'scale(0.97)';
      current = (current + 1) % testiCards.length;
      testiCards[current].style.opacity = '1';
      testiCards[current].style.transform = 'scale(1)';
    }, 3500);
  }

});
