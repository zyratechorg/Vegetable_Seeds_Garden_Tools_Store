/* ==========================================================================
   VERDANT & FORGE — Main Application JavaScript (ES6+)
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  /* ------------------------------------------------------------------------
     1. LIGHT / DARK THEME TOGGLE
     ------------------------------------------------------------------------ */
  const themeButtons = document.querySelectorAll('.theme-toggle-btn');
  const savedTheme = localStorage.getItem('vf-theme');
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;

  const applyTheme = (theme) => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('vf-theme', theme);
    themeButtons.forEach((btn) => {
      btn.innerHTML = theme === 'dark'
        ? '<i class="bi bi-sun-fill" aria-hidden="true"></i>'
        : '<i class="bi bi-moon-stars-fill" aria-hidden="true"></i>';
      btn.setAttribute('aria-label', theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode');
    });
  };

  applyTheme(savedTheme || (prefersDark ? 'dark' : 'light'));

  themeButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const current = document.documentElement.getAttribute('data-theme');
      applyTheme(current === 'dark' ? 'light' : 'dark');
    });
  });

  /* ------------------------------------------------------------------------
     1B. RTL / LTR DIRECTION TOGGLE
     ------------------------------------------------------------------------ */
  const rtlButtons = document.querySelectorAll('.rtl-toggle-btn');
  const savedDir = localStorage.getItem('vf-dir') || 'ltr';

  const applyDirection = (dir) => {
    document.documentElement.setAttribute('dir', dir);
    localStorage.setItem('vf-dir', dir);
    rtlButtons.forEach((btn) => {
      const isRtl = dir === 'rtl';
      btn.innerHTML = `<i class="bi bi-arrow-left-right" aria-hidden="true"></i> <span>${isRtl ? 'LTR' : 'RTL'}</span>`;
      btn.setAttribute('aria-label', isRtl ? 'Switch to Left-to-Right (LTR)' : 'Switch to Right-to-Left (RTL)');
      btn.setAttribute('aria-pressed', String(isRtl));
    });
  };

  applyDirection(savedDir);

  rtlButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const currentDir = document.documentElement.getAttribute('dir') === 'rtl' ? 'rtl' : 'ltr';
      applyDirection(currentDir === 'rtl' ? 'ltr' : 'rtl');
    });
  });

  /* ------------------------------------------------------------------------
     2. STICKY HEADER SCROLL EFFECT
     ------------------------------------------------------------------------ */
  const siteHeader = document.querySelector('.site-header');
  if (siteHeader) {
    const onScroll = () => {
      siteHeader.classList.toggle('scrolled', window.scrollY > 24);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  /* ------------------------------------------------------------------------
     3. MOBILE HAMBURGER MENU
     ------------------------------------------------------------------------ */
  const menuOpenBtn = document.getElementById('mobileMenuOpen');
  const menuCloseBtn = document.getElementById('mobileMenuClose');
  const mobilePanel = document.getElementById('mobileNavPanel');
  const mobileOverlay = document.getElementById('mobileNavOverlay');

  const toggleMobileMenu = (isOpen) => {
    if (!mobilePanel || !mobileOverlay) return;
    mobilePanel.classList.toggle('active', isOpen);
    mobileOverlay.classList.toggle('active', isOpen);
    document.body.style.overflow = isOpen ? 'hidden' : '';
    if (menuOpenBtn) {
      menuOpenBtn.setAttribute('aria-expanded', String(isOpen));
    }
  };

  if (menuOpenBtn) menuOpenBtn.addEventListener('click', () => toggleMobileMenu(true));
  if (menuCloseBtn) menuCloseBtn.addEventListener('click', () => toggleMobileMenu(false));
  if (mobileOverlay) mobileOverlay.addEventListener('click', () => toggleMobileMenu(false));

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && mobilePanel && mobilePanel.classList.contains('active')) {
      toggleMobileMenu(false);
    }
  });

  /* ------------------------------------------------------------------------
     4. SCROLL REVEAL ANIMATION
     ------------------------------------------------------------------------ */
  const revealElements = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && revealElements.length > 0) {
    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });

    revealElements.forEach((el) => observer.observe(el));
  } else {
    revealElements.forEach((el) => el.classList.add('revealed'));
  }

  /* ------------------------------------------------------------------------
     5. PRODUCT & RESOURCE CATEGORY FILTERING
     ------------------------------------------------------------------------ */
  const filterButtons = document.querySelectorAll('[data-filter-btn]');
  const filterItems = document.querySelectorAll('[data-category]');

  if (filterButtons.length > 0 && filterItems.length > 0) {
    filterButtons.forEach((button) => {
      button.addEventListener('click', () => {
        const targetCategory = button.getAttribute('data-filter-btn');

        filterButtons.forEach((btn) => btn.classList.remove('active'));
        button.classList.add('active');

        filterItems.forEach((item) => {
          const categories = item.getAttribute('data-category').split(' ');
          if (targetCategory === 'all' || categories.includes(targetCategory)) {
            item.style.display = '';
          } else {
            item.style.display = 'none';
          }
        });
      });
    });
  }

  /* ------------------------------------------------------------------------
     6. INTERACTIVE FAQ ACCORDION
     ------------------------------------------------------------------------ */
  const accordionItems = document.querySelectorAll('.vf-accordion-item');
  accordionItems.forEach((item) => {
    const trigger = item.querySelector('.vf-accordion-trigger');
    const body = item.querySelector('.vf-accordion-body');

    if (item.classList.contains('active') && body) {
      body.style.maxHeight = body.scrollHeight + 'px';
    }

    if (trigger && body) {
      trigger.addEventListener('click', () => {
        const isOpen = item.classList.contains('active');

        accordionItems.forEach((other) => {
          other.classList.remove('active');
          const otherBody = other.querySelector('.vf-accordion-body');
          const otherBtn = other.querySelector('.vf-accordion-trigger');
          if (otherBody) otherBody.style.maxHeight = null;
          if (otherBtn) otherBtn.setAttribute('aria-expanded', 'false');
        });

        if (!isOpen) {
          item.classList.add('active');
          body.style.maxHeight = body.scrollHeight + 'px';
          trigger.setAttribute('aria-expanded', 'true');
        }
      });
    }
  });

  /* ------------------------------------------------------------------------
     7. FORM VALIDATION (CONTACT & NEWSLETTER)
     ------------------------------------------------------------------------ */
  const contactForm = document.getElementById('vfContactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      let isValid = true;

      const fields = [
        { id: 'contactName', test: (v) => v.trim().length >= 2 },
        { id: 'contactEmail', test: (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()) },
        { id: 'contactPhone', test: (v) => /^[0-9+\-\s()]{7,20}$/.test(v.trim()) },
        { id: 'contactSubject', test: (v) => v.trim().length >= 3 },
        { id: 'contactMessage', test: (v) => v.trim().length >= 10 }
      ];

      fields.forEach(({ id, test }) => {
        const input = document.getElementById(id);
        const errorEl = document.getElementById(id + 'Error');
        if (!input) return;

        if (!test(input.value)) {
          isValid = false;
          input.classList.add('is-invalid');
          if (errorEl) errorEl.classList.add('visible');
        } else {
          input.classList.remove('is-invalid');
          if (errorEl) errorEl.classList.remove('visible');
        }
      });

      const statusAlert = document.getElementById('contactFormStatus');
      if (statusAlert) {
        if (isValid) {
          statusAlert.className = 'form-status-alert success';
          statusAlert.innerHTML = '<i class="bi bi-check-circle-fill"></i> Thank you! Your horticultural enquiry has been received. Our seed & tool specialists will respond within 1 business day.';
          contactForm.reset();
        } else {
          statusAlert.className = 'form-status-alert error';
          statusAlert.innerHTML = '<i class="bi bi-exclamation-triangle-fill"></i> Please review the highlighted fields and enter valid contact details.';
        }
      }
    });
  }

  // Newsletter forms across pages
  const newsletterForms = document.querySelectorAll('.vf-newsletter-form');
  newsletterForms.forEach((form) => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const emailInput = form.querySelector('input[type="email"]');
      const feedback = form.querySelector('.newsletter-feedback');
      const isValidEmail = emailInput && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailInput.value.trim());

      if (feedback) {
        if (isValidEmail) {
          feedback.style.display = 'block';
          feedback.style.color = '#52B788';
          feedback.textContent = 'Welcome to the Seasonal Sowing Almanac! Check your inbox for your planting chart.';
          form.reset();
        } else {
          feedback.style.display = 'block';
          feedback.style.color = '#F87171';
          feedback.textContent = 'Please enter a valid email address to subscribe.';
        }
      }
    });
  });

  /* ------------------------------------------------------------------------
     8. FLOATING TOP / BOTTOM SCROLL BUTTON (VISIBLE IN ALL SECTIONS)
     ------------------------------------------------------------------------ */
  let scrollBtn = document.getElementById('vfScrollTopBtn');
  if (!scrollBtn) {
    scrollBtn = document.createElement('button');
    scrollBtn.type = 'button';
    scrollBtn.id = 'vfScrollTopBtn';
    scrollBtn.className = 'scroll-top-btn';
    scrollBtn.setAttribute('aria-label', 'Scroll to Top or Bottom');
    scrollBtn.innerHTML = '<i class="bi bi-arrow-down" aria-hidden="true"></i>';
    document.body.appendChild(scrollBtn);
  }

  const updateScrollBtnIcon = () => {
    const isPastTop = window.scrollY > 220;
    scrollBtn.innerHTML = isPastTop
      ? '<i class="bi bi-arrow-up" aria-hidden="true"></i>'
      : '<i class="bi bi-arrow-down" aria-hidden="true"></i>';
    scrollBtn.setAttribute('aria-label', isPastTop ? 'Back to Top' : 'Scroll to Bottom');
    scrollBtn.setAttribute('title', isPastTop ? 'Back to Top' : 'Scroll to Bottom');
  };

  window.addEventListener('scroll', updateScrollBtnIcon, { passive: true });
  updateScrollBtnIcon();

  scrollBtn.addEventListener('click', () => {
    if (window.scrollY > 220) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      window.scrollTo({ top: document.documentElement.scrollHeight, behavior: 'smooth' });
    }
  });
});
