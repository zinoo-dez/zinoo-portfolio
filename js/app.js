/* ==========================================================================
   DRAKE-INSPIRED FULL-STACK DEVELOPER PORTFOLIO - MAIN INTERACTION LOGIC
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  /* --------------------------------------------------------------------------
     1. COLOR PALETTE SWITCHER LOGIC
     -------------------------------------------------------------------------- */
  const switcherToggle = document.getElementById('switcher-toggle');
  const switcherPanel = document.getElementById('switcher-panel');
  const colorDots = document.querySelectorAll('.color-dot');

  // Toggle Color Switcher Box
  if (switcherToggle && switcherPanel) {
    switcherToggle.addEventListener('click', (e) => {
      e.stopPropagation();
      switcherPanel.classList.toggle('open');
    });

    document.addEventListener('click', (e) => {
      if (!switcherPanel.contains(e.target) && e.target !== switcherToggle) {
        switcherPanel.classList.remove('open');
      }
    });
  }

  // Color Palette Definitions (Hex & RGB & Accessible Light Mode Text)
  const colors = {
    green:  { hex: '#28e98c', rgb: '40, 233, 140', hover: '#21ce7b', lightText: '#047857' },
    blue:   { hex: '#3b82f6', rgb: '59, 130, 246', hover: '#2563eb', lightText: '#1d4ed8' },
    violet: { hex: '#a855f7', rgb: '168, 85, 247', hover: '#9333ea', lightText: '#7e22ce' },
    gold:   { hex: '#eab308', rgb: '234, 179, 8', hover: '#ca8a04', lightText: '#b45309' },
    rose:   { hex: '#ff4757', rgb: '255, 71, 87', hover: '#ff3043', lightText: '#be123c' },
    cyan:   { hex: '#00f2fe', rgb: '0, 242, 254', hover: '#00c6ff', lightText: '#0369a1' }
  };

  function setThemeColor(colorKey) {
    const selected = colors[colorKey] || colors.green;
    document.documentElement.style.setProperty('--primary-color', selected.hex);
    document.documentElement.style.setProperty('--primary-rgb', selected.rgb);
    document.documentElement.style.setProperty('--primary-hover', selected.hover);
    document.documentElement.style.setProperty('--primary-text-dark', selected.hex);
    document.documentElement.style.setProperty('--primary-text-light', selected.lightText);

    // Save in localStorage
    localStorage.setItem('zinoo_portfolio_theme', colorKey);

    // Update active state on dots
    colorDots.forEach(dot => {
      if (dot.getAttribute('data-color') === colorKey) {
        dot.classList.add('active');
      } else {
        dot.classList.remove('active');
      }
    });
  }

  // Load Saved Theme
  const savedTheme = localStorage.getItem('zinoo_portfolio_theme') || 'green';
  setThemeColor(savedTheme);

  colorDots.forEach(dot => {
    dot.addEventListener('click', () => {
      const colorKey = dot.getAttribute('data-color');
      setThemeColor(colorKey);
    });
  });

  /* --------------------------------------------------------------------------
     2. SCROLLSPY & FLOATING NAVIGATION HIGHLIGHTING
     -------------------------------------------------------------------------- */
  const sections = document.querySelectorAll('.content-section');
  const navLinks = document.querySelectorAll('.nav-link');

  function updateActiveNav() {
    let currentSectionId = '';
    const scrollPos = window.scrollY + 200;

    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.offsetHeight;
      if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
        currentSectionId = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${currentSectionId}`) {
        link.classList.add('active');
      }
    });
  }

  window.addEventListener('scroll', updateActiveNav);
  updateActiveNav(); // Initial call

  // Scroll to Top on Sidebar Logo Click
  const sidebarLogo = document.querySelector('.sidebar-logo');
  if (sidebarLogo) {
    sidebarLogo.addEventListener('click', (e) => {
      e.preventDefault();
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
      if (history.pushState) {
        history.pushState(null, null, '#home');
      }
      updateActiveNav();
    });
  }

  /* --------------------------------------------------------------------------
     3. PORTFOLIO FILTER LOGIC
     -------------------------------------------------------------------------- */
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filterValue = btn.getAttribute('data-filter');

      projectCards.forEach(card => {
        const category = card.getAttribute('data-category');
        if (filterValue === 'all' || category.includes(filterValue)) {
          card.style.display = 'flex';
          card.style.animation = 'fadeInUp 0.5s ease forwards';
        } else {
          card.style.display = 'none';
        }
      });
    });
  });

  /* --------------------------------------------------------------------------
     4. ANIMATED COUNTER STATISTICS (Reliable rAF with duration cap & fallback)
     -------------------------------------------------------------------------- */
  const statNumbers = document.querySelectorAll('.stat-num');
  const statsSection = document.querySelector('.stats-grid');
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  function setFinalCounterValues() {
    statNumbers.forEach(stat => {
      const target = stat.getAttribute('data-count');
      if (target) {
        stat.textContent = target + '+';
      }
    });
  }

  function startCounterAnimation() {
    if (prefersReducedMotion && prefersReducedMotion.matches) {
      setFinalCounterValues();
      return;
    }

    statNumbers.forEach(stat => {
      const target = parseInt(stat.getAttribute('data-count'), 10);
      if (isNaN(target)) return;

      const duration = 750; // ms
      const startTime = performance.now();
      let frameId;

      function update(now) {
        const elapsed = now - startTime;
        const progress = Math.min(elapsed / duration, 1);
        // easeOutQuad curve for smooth finish
        const easeProgress = 1 - (1 - progress) * (1 - progress);
        const currentVal = Math.round(target * easeProgress);

        stat.textContent = currentVal + '+';

        if (progress < 1) {
          frameId = requestAnimationFrame(update);
        } else {
          stat.textContent = target + '+';
        }
      }

      frameId = requestAnimationFrame(update);

      // Fallback timeout guarantees target value is rendered even if browser throttles rAF
      setTimeout(() => {
        if (frameId) cancelAnimationFrame(frameId);
        stat.textContent = target + '+';
      }, duration + 100);
    });
  }

  if (statsSection && 'IntersectionObserver' in window) {
    let animated = false;
    const statsObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting && !animated) {
          animated = true;
          startCounterAnimation();
          statsObserver.disconnect();
        }
      });
    }, { threshold: 0.15 });

    statsObserver.observe(statsSection);

    // Guaranteed fallback: If observer hasn't fired in 1.2s (e.g. headless snapshot / crawler)
    setTimeout(() => {
      if (!animated) {
        animated = true;
        setFinalCounterValues();
      }
    }, 1200);
  } else {
    setFinalCounterValues();
  }

  /* --------------------------------------------------------------------------
     5. CONTACT FORM — Formspree Real Integration
     -------------------------------------------------------------------------- */
  const contactForm = document.getElementById('contact-form');
  const formAlert  = document.getElementById('form-alert');
  const FORMSPREE_URL = 'https://formspree.io/f/mkodlvog';

  if (contactForm) {
    contactForm.addEventListener('submit', async (e) => {
      e.preventDefault();

      // --- Client-side validation ---
      const name    = contactForm.querySelector('[name="name"]');
      const email   = contactForm.querySelector('[name="email"]');
      const message = contactForm.querySelector('[name="message"]');

      if (!name.value.trim() || !email.value.trim() || !message.value.trim()) {
        showAlert('error', '<i class="las la-exclamation-circle"></i> Please fill in all required fields.');
        return;
      }

      // --- Loading state ---
      const submitBtn = contactForm.querySelector('.submit-btn');
      const originalHTML = submitBtn.innerHTML;
      submitBtn.disabled = true;
      submitBtn.innerHTML = '<i class="las la-circle-notch la-spin"></i> Sending...';
      submitBtn.style.opacity = '0.75';

      try {
        const formData = new FormData(contactForm);

        const response = await fetch(FORMSPREE_URL, {
          method: 'POST',
          body: formData,
          headers: { 'Accept': 'application/json' }
        });

        if (response.ok) {
          // ✅ SUCCESS
          showAlert('success', '<i class="las la-check-circle"></i> Message sent! I\'ll get back to you shortly.');
          contactForm.reset();
        } else {
          // ❌ Server error from Formspree
          const data = await response.json().catch(() => ({}));
          const msg = data?.errors?.map(e => e.message).join(', ') || 'Something went wrong. Please try again.';
          showAlert('error', `<i class="las la-exclamation-triangle"></i> ${msg}`);
        }
      } catch (err) {
        // ❌ Network error
        showAlert('error', '<i class="las la-wifi"></i> Network error. Please check your connection and try again.');
      } finally {
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalHTML;
        submitBtn.style.opacity = '';
      }
    });
  }

  function showAlert(type, html) {
    if (!formAlert) return;
    formAlert.className = `form-alert ${type}`;
    formAlert.innerHTML = html;
    formAlert.style.display = 'block';

    // Auto-hide success after 7s
    if (type === 'success') {
      setTimeout(() => {
        formAlert.style.opacity = '0';
        formAlert.style.transition = 'opacity 0.5s ease';
        setTimeout(() => {
          formAlert.style.display = 'none';
          formAlert.style.opacity = '';
        }, 500);
      }, 7000);
    }
  }

  /* --------------------------------------------------------------------------
     6. SCROLL REVEAL — IntersectionObserver
     -------------------------------------------------------------------------- */
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  document.querySelectorAll('.scroll-anim').forEach((el, i) => {
    // Stagger delay for sibling elements in a grid
    el.style.transitionDelay = `${i * 60}ms`;
    revealObserver.observe(el);
  });

  // GSAP enhancement (if available)
  if (window.gsap && window.ScrollTrigger) {
    gsap.registerPlugin(ScrollTrigger);
  }

  /* --------------------------------------------------------------------------
     LIGHT/DARK MODE TOGGLE LOGIC
     -------------------------------------------------------------------------- */
  const btnDark = document.getElementById('mode-dark');
  const btnLight = document.getElementById('mode-light');

  function setAppearanceMode(mode) {
    if (mode === 'light') {
      document.documentElement.setAttribute('data-theme', 'light');
      if (btnLight) btnLight.classList.add('active');
      if (btnDark) btnDark.classList.remove('active');
    } else {
      document.documentElement.removeAttribute('data-theme');
      if (btnDark) btnDark.classList.add('active');
      if (btnLight) btnLight.classList.remove('active');
    }
    localStorage.setItem('zinoo_portfolio_mode', mode);
  }

  if (btnDark && btnLight) {
    btnDark.addEventListener('click', () => setAppearanceMode('dark'));
    btnLight.addEventListener('click', () => setAppearanceMode('light'));
  }

  // Load saved mode on load
  const savedMode = localStorage.getItem('zinoo_portfolio_mode') || 'dark';
  setAppearanceMode(savedMode);

  /* --------------------------------------------------------------------------
     7. PROJECT DETAILS QUICK-VIEW MODAL LOGIC
     -------------------------------------------------------------------------- */
  const projectModal = document.getElementById('project-modal');
  const modalCloseBtn = document.getElementById('modal-close-btn');

  function openProjectModal(projectId) {
    if (typeof PROJECTS_DATA === 'undefined' || !PROJECTS_DATA[projectId] || !projectModal) return;

    const project = PROJECTS_DATA[projectId];

    // Meta
    document.getElementById('modal-category-badge').innerHTML = `<i class="las la-tag"></i> ${project.categoryLabel}`;
    document.getElementById('modal-year-badge').innerHTML = `<i class="las la-calendar"></i> ${project.year}`;
    document.getElementById('modal-title').textContent = project.title;
    document.getElementById('modal-subtitle').textContent = project.subtitle;

    // Metrics
    const metricsGrid = document.getElementById('modal-metrics-grid');
    if (metricsGrid && project.metrics) {
      metricsGrid.innerHTML = project.metrics.map(m => `
        <div class="metric-card">
          <div class="metric-value">${m.value}</div>
          <div class="metric-label">${m.label}</div>
          <div class="metric-desc">${m.desc}</div>
        </div>
      `).join('');
    }

    // Technical Advantages (top 2 in modal)
    const modalTechAdv = document.getElementById('modal-tech-advantages');
    if (modalTechAdv && project.technicalAdvantages) {
      modalTechAdv.innerHTML = project.technicalAdvantages.slice(0, 2).map(adv => `
        <div class="advantage-card">
          <div class="card-header-row">
            <div class="card-icon-box"><i class="${adv.icon || 'las la-bolt'}"></i></div>
            <div class="card-titles">
              <h4 class="card-title-en" style="font-size: 0.95rem;">${adv.title}</h4>
            </div>
          </div>
          <p class="card-desc-en" style="font-size: 0.82rem; margin-top: 4px;">${adv.desc}</p>
        </div>
      `).join('');
    }

    // UI/UX Advantages (top 2 in modal)
    const modalUiuxAdv = document.getElementById('modal-uiux-advantages');
    if (modalUiuxAdv && project.uiUxAdvantages) {
      modalUiuxAdv.innerHTML = project.uiUxAdvantages.slice(0, 2).map(adv => `
        <div class="advantage-card">
          <div class="card-header-row">
            <div class="card-icon-box"><i class="${adv.icon || 'las la-palette'}"></i></div>
            <div class="card-titles">
              <h4 class="card-title-en" style="font-size: 0.95rem;">${adv.title}</h4>
            </div>
          </div>
          <p class="card-desc-en" style="font-size: 0.82rem; margin-top: 4px;">${adv.desc}</p>
        </div>
      `).join('');
    }

    // Footer Links
    const fullCaseBtn = document.getElementById('modal-full-case-btn');
    if (fullCaseBtn) fullCaseBtn.href = `project-details.html?id=${project.id}`;

    const demoBtn = document.getElementById('modal-demo-btn');
    if (demoBtn) {
      if (project.demoUrl && project.demoUrl !== '#') {
        demoBtn.href = project.demoUrl;
        demoBtn.style.display = 'inline-flex';
      } else {
        demoBtn.style.display = 'none';
      }
    }

    const repoBtn = document.getElementById('modal-repo-btn');
    if (repoBtn) {
      if (project.repoUrl) {
        repoBtn.href = project.repoUrl;
        repoBtn.style.display = 'inline-flex';
      } else {
        repoBtn.style.display = 'none';
      }
    }

    projectModal.classList.add('open');
    projectModal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeProjectModal() {
    if (!projectModal) return;
    projectModal.classList.remove('open');
    projectModal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  // Bind click on .project-detail-btn
  document.querySelectorAll('.project-detail-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      // If user holds Cmd/Ctrl, let default browser new-tab behavior happen
      if (e.metaKey || e.ctrlKey) return;
      e.preventDefault();
      const projectId = btn.getAttribute('data-project-id');
      if (projectId) {
        openProjectModal(projectId);
      }
    });
  });

  if (modalCloseBtn) {
    modalCloseBtn.addEventListener('click', closeProjectModal);
  }

  if (projectModal) {
    projectModal.addEventListener('click', (e) => {
      if (e.target === projectModal) {
        closeProjectModal();
      }
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && projectModal && projectModal.classList.contains('open')) {
      closeProjectModal();
    }
  });
});
