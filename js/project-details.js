/**
 * ============================================================================
 * ZIN OO PORTFOLIO - PROJECT DETAILS & CASE STUDY LOGIC
 * Handles dynamic project rendering, tab switching, URL routing, and theme sync
 * ============================================================================
 */

document.addEventListener('DOMContentLoaded', () => {
  // 1. Check if PROJECTS_DATA exists
  if (typeof PROJECTS_DATA === 'undefined') {
    console.error('PROJECTS_DATA not found. Please ensure js/projects-data.js is loaded.');
    return;
  }

  const allProjectIds = Object.keys(PROJECTS_DATA);
  const hasProject = (id) => typeof id === 'string' && Object.prototype.hasOwnProperty.call(PROJECTS_DATA, id);
  const escapeHtml = (value) => String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');

  let currentProjectId = getProjectIdFromUrl() || 'veriknow';

  if (!hasProject(currentProjectId)) {
    currentProjectId = 'veriknow';
  }

  // 2. Initialize Page Components
  initThemeSync();
  populateProjectDropdown();
  renderProjectDetails(currentProjectId, { historyMode: 'replace', scrollToTop: false });
  setupTabNavigation();
  setupProjectSwitcher();
  setupKeyboardShortcuts();
  setupShareButton();

  /* --------------------------------------------------------------------------
     1. URL ROUTING HELPERS
     -------------------------------------------------------------------------- */
  function getProjectIdFromUrl() {
    const params = new URLSearchParams(window.location.search);
    return params.get('id') || params.get('project');
  }

  function setProjectIdInUrl(id, historyMode = 'push') {
    if (historyMode === 'none') return;
    const url = new URL(window.location.href);
    url.searchParams.set('id', id);
    if (historyMode === 'replace') {
      window.history.replaceState({ projectId: id }, '', url.toString());
    } else {
      window.history.pushState({ projectId: id }, '', url.toString());
    }
  }

  window.addEventListener('popstate', () => {
    const id = getProjectIdFromUrl() || 'veriknow';
    if (hasProject(id)) {
      currentProjectId = id;
      renderProjectDetails(currentProjectId, { historyMode: 'none', scrollToTop: true });
    }
  });

  /* --------------------------------------------------------------------------
     2. POPULATE DROPDOWN
     -------------------------------------------------------------------------- */
  function populateProjectDropdown() {
    const dropdown = document.getElementById('project-select-dropdown');
    if (!dropdown) return;

    dropdown.innerHTML = '';
    allProjectIds.forEach((id) => {
      const proj = PROJECTS_DATA[id];
      const opt = document.createElement('option');
      opt.value = id;
      opt.textContent = `${proj.badge}: ${proj.title}`;
      if (id === currentProjectId) opt.selected = true;
      dropdown.appendChild(opt);
    });

    dropdown.addEventListener('change', (e) => {
      switchProject(e.target.value);
    });
  }

  /* --------------------------------------------------------------------------
     3. RENDER PROJECT DETAILS
     -------------------------------------------------------------------------- */
  function renderProjectDetails(id, options = {}) {
    if (!hasProject(id)) return;
    const { historyMode = 'push', scrollToTop = true } = options;
    const project = PROJECTS_DATA[id];

    currentProjectId = id;
    setProjectIdInUrl(id, historyMode);

    // Update Dropdown Selection
    const dropdown = document.getElementById('project-select-dropdown');
    if (dropdown) dropdown.value = id;

    // Page Title
    document.getElementById('page-title').textContent = `${project.title} - Technical Case Study | Zin Oo`;

    // Hero Meta
    document.getElementById('detail-category-badge').innerHTML = `<i class="las la-tag"></i> ${escapeHtml(project.categoryLabel)}`;
    document.getElementById('detail-role-badge').innerHTML = `<i class="las la-user-tie"></i> ${escapeHtml(project.role)}`;
    document.getElementById('detail-year-badge').innerHTML = `<i class="las la-calendar"></i> ${escapeHtml(project.year)}`;

    // Title & Subtitle
    document.getElementById('detail-title').textContent = project.title;
    document.getElementById('detail-subtitle').textContent = project.subtitle;

    // Live Links
    const demoBtn = document.getElementById('detail-demo-btn');
    if (project.demoUrl && project.demoUrl !== '#') {
      demoBtn.href = project.demoUrl;
      demoBtn.style.display = 'inline-flex';
      demoBtn.removeAttribute('title');
    } else {
      demoBtn.style.display = 'none';
    }

    const repoBtn = document.getElementById('detail-repo-btn');
    if (project.repoUrl) {
      repoBtn.href = project.repoUrl;
      repoBtn.style.display = 'inline-flex';
    } else {
      repoBtn.style.display = 'none';
    }

    // Demo Access / Walkthrough Guidance Banner
    const demoBanner = document.getElementById('detail-demo-access-banner');
    if (demoBanner) {
      if (project.demoAccess) {
        demoBanner.innerHTML = `<span><i class="las la-play-circle"></i> <strong>Demo &amp; Access:</strong> ${escapeHtml(project.demoAccess)}</span>`;
        demoBanner.hidden = false;
      } else {
        demoBanner.hidden = true;
        demoBanner.textContent = '';
      }
    }

    // Media & Window Bar
    const displayUrl = (project.demoUrl && project.demoUrl.startsWith('http'))
      ? project.demoUrl
      : `https://zinoo.pro/project-details.html?id=${project.id}`;
    document.getElementById('detail-window-url').textContent = displayUrl;
    const heroImg = document.getElementById('detail-hero-image');
    heroImg.src = project.image;
    heroImg.alt = project.title;

    const imgLink = document.getElementById('detail-image-link');
    if (imgLink) imgLink.href = project.image;

    // Render Metrics Grid
    const metricsGrid = document.getElementById('detail-metrics-grid');
    if (metricsGrid && project.metrics) {
      metricsGrid.innerHTML = project.metrics.map(m => `
        <div class="metric-card">
          <div class="metric-value">${escapeHtml(m.value)}</div>
          <div class="metric-label">${escapeHtml(m.label)}</div>
          <div class="metric-desc">${escapeHtml(m.desc)}</div>
        </div>
      `).join('');
    }

    // Render Problem & Outcome Brief
    const briefGrid = document.getElementById('case-brief-grid');
    if (briefGrid) {
      if (project.problem && project.outcome) {
        briefGrid.innerHTML = `
          <div class="case-brief-card">
            <div class="case-brief-label"><i class="las la-exclamation-circle"></i> Problem Statement</div>
            <p class="case-brief-text">${escapeHtml(project.problem)}</p>
          </div>
          <div class="case-brief-card">
            <div class="case-brief-label"><i class="las la-check-circle"></i> Production Outcome</div>
            <p class="case-brief-text">${escapeHtml(project.outcome)}</p>
          </div>
        `;
        briefGrid.hidden = false;
      } else {
        briefGrid.hidden = true;
        briefGrid.textContent = '';
      }
    }

    // Render Visual System Architecture Flow
    const archFlowContainer = document.getElementById('arch-flow-container');
    if (archFlowContainer) {
      if (Array.isArray(project.architectureFlow) && project.architectureFlow.length > 0) {
        const flowNodes = project.architectureFlow.map((node, idx) => `
          <div class="arch-flow-node">
            <div class="arch-flow-step">${escapeHtml(node.step)}</div>
            <div class="arch-flow-name">${escapeHtml(node.name)}</div>
            <div class="arch-flow-detail">${escapeHtml(node.detail)}</div>
          </div>
          ${idx < project.architectureFlow.length - 1 ? '<div class="arch-flow-arrow" aria-hidden="true"><i class="las la-arrow-right"></i></div>' : ''}
        `).join('');
        archFlowContainer.innerHTML = `
          <div class="arch-flow-title"><i class="las la-project-diagram"></i> System Architecture Flow</div>
          <div class="arch-flow-track">${flowNodes}</div>
        `;
        archFlowContainer.hidden = false;
      } else {
        archFlowContainer.hidden = true;
        archFlowContainer.textContent = '';
      }
    }

    // Render Key Technical Decisions ("Why X over Y")
    const decisionsSection = document.getElementById('decisions-section');
    const decisionsContainer = document.getElementById('decisions-container');
    if (decisionsSection && decisionsContainer) {
      if (Array.isArray(project.keyDecisions) && project.keyDecisions.length > 0) {
        decisionsContainer.innerHTML = project.keyDecisions.map(d => `
          <div class="decision-card">
            <div class="decision-choice">${escapeHtml(d.choice)}</div>
            <p class="decision-rationale">${escapeHtml(d.rationale)}</p>
          </div>
        `).join('');
        decisionsSection.hidden = false;
      } else {
        decisionsSection.hidden = true;
        decisionsContainer.textContent = '';
      }
    }

    // Render Technical Advantages
    const techAdvContainer = document.getElementById('tech-advantages-container');
    if (techAdvContainer && project.technicalAdvantages) {
      techAdvContainer.innerHTML = project.technicalAdvantages.map(adv => `
        <div class="advantage-card">
          <div class="card-header-row">
            <div class="card-icon-box">
              <i class="${escapeHtml(adv.icon || 'las la-microchip')}"></i>
            </div>
            <div class="card-titles">
              <h3 class="card-title-en">${escapeHtml(adv.title)}</h3>
            </div>
          </div>
          <div class="card-desc-box">
            <p class="card-desc-en">${escapeHtml(adv.desc)}</p>
          </div>
        </div>
      `).join('');
    }

    // Render Tech Architecture Callout
    const techArchCallout = document.getElementById('tech-architecture-callout');
    if (techArchCallout && project.techStack) {
      const archItems = project.techStack.architecture || [];
      techArchCallout.innerHTML = `
        <div class="stack-pills-wrap">
          ${archItems.map(item => `<span class="stack-pill-item"><i class="las la-check"></i> ${escapeHtml(item)}</span>`).join('')}
        </div>
      `;
    }

    // Render UI/UX Advantages
    const uiuxAdvContainer = document.getElementById('uiux-advantages-container');
    if (uiuxAdvContainer && project.uiUxAdvantages) {
      uiuxAdvContainer.innerHTML = project.uiUxAdvantages.map(adv => `
        <div class="advantage-card">
          <div class="card-header-row">
            <div class="card-icon-box">
              <i class="${escapeHtml(adv.icon || 'las la-palette')}"></i>
            </div>
            <div class="card-titles">
              <h3 class="card-title-en">${escapeHtml(adv.title)}</h3>
            </div>
          </div>
          <div class="card-desc-box">
            <p class="card-desc-en">${escapeHtml(adv.desc)}</p>
          </div>
        </div>
      `).join('');
    }

    // Render Overview & Key Modules
    const overviewDesc = document.getElementById('overview-long-desc');
    if (overviewDesc) overviewDesc.textContent = project.overview;

    const keyModulesContainer = document.getElementById('key-modules-container');
    if (keyModulesContainer && project.keyModules) {
      keyModulesContainer.innerHTML = project.keyModules.map(mod => `
        <div class="module-card">
          <div class="module-name">${escapeHtml(mod.name)}</div>
          <div class="module-desc">${escapeHtml(mod.desc)}</div>
        </div>
      `).join('');
    }

    // Render Tech Stack Categories
    const stackCategoriesContainer = document.getElementById('stack-categories-container');
    if (stackCategoriesContainer && project.techStack) {
      const categories = [
        { key: 'ai', title: 'AI, LLMs & Retrieval Pipelines', icon: 'las la-brain' },
        { key: 'frontend', title: 'Frontend Architecture & UI', icon: 'las la-laptop-code' },
        { key: 'backend', title: 'Backend APIs & Core Logic', icon: 'las la-server' },
        { key: 'coreEngine', title: 'Core Engine & Parsers', icon: 'las la-cogs' },
        { key: 'database', title: 'Database, Vector & Caching Layer', icon: 'las la-database' },
        { key: 'devops', title: 'DevOps, Observability & Cloud', icon: 'las la-cloud-upload-alt' },
        { key: 'deployment', title: 'Edge & Cloud Deployment', icon: 'las la-rocket' },
        { key: 'architecture', title: 'System Patterns & Protocols', icon: 'las la-sitemap' }
      ];

      stackCategoriesContainer.innerHTML = categories
        .filter(cat => project.techStack[cat.key] && project.techStack[cat.key].length > 0)
        .map(cat => `
          <div class="stack-category-card">
            <div class="stack-category-title">
              <i class="${escapeHtml(cat.icon)}"></i> ${escapeHtml(cat.title)}
            </div>
            <div class="stack-pills-wrap">
              ${project.techStack[cat.key].map(item => `
                <span class="stack-pill-item">${escapeHtml(item)}</span>
              `).join('')}
            </div>
          </div>
        `).join('');
    }

    // Update Bottom Navigation Links
    updateBottomNav();

    // Scroll smoothly to top on project change
    if (scrollToTop) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }

  /* --------------------------------------------------------------------------
     4. PREV / NEXT NAVIGATION
     -------------------------------------------------------------------------- */
  function getPrevAndNextProjectIds() {
    const currentIndex = allProjectIds.indexOf(currentProjectId);
    const prevIndex = (currentIndex - 1 + allProjectIds.length) % allProjectIds.length;
    const nextIndex = (currentIndex + 1) % allProjectIds.length;
    return {
      prevId: allProjectIds[prevIndex],
      nextId: allProjectIds[nextIndex]
    };
  }

  function updateBottomNav() {
    const { prevId, nextId } = getPrevAndNextProjectIds();
    const prevProject = PROJECTS_DATA[prevId];
    const nextProject = PROJECTS_DATA[nextId];

    const prevTitle = document.getElementById('bottom-prev-title');
    const nextTitle = document.getElementById('bottom-next-title');

    if (prevTitle && prevProject) prevTitle.textContent = prevProject.title;
    if (nextTitle && nextProject) nextTitle.textContent = nextProject.title;
  }

  function switchProject(newId) {
    if (hasProject(newId)) {
      renderProjectDetails(newId);
    }
  }

  function setupProjectSwitcher() {
    const btnTopPrev = document.getElementById('btn-prev-project');
    const btnTopNext = document.getElementById('btn-next-project');
    const btnBottomPrev = document.getElementById('btn-bottom-prev');
    const btnBottomNext = document.getElementById('btn-bottom-next');

    const handlePrev = () => {
      const { prevId } = getPrevAndNextProjectIds();
      switchProject(prevId);
    };

    const handleNext = () => {
      const { nextId } = getPrevAndNextProjectIds();
      switchProject(nextId);
    };

    if (btnTopPrev) btnTopPrev.addEventListener('click', handlePrev);
    if (btnTopNext) btnTopNext.addEventListener('click', handleNext);
    if (btnBottomPrev) btnBottomPrev.addEventListener('click', handlePrev);
    if (btnBottomNext) btnBottomNext.addEventListener('click', handleNext);
  }

  /* --------------------------------------------------------------------------
     5. KEYBOARD SHORTCUTS
     -------------------------------------------------------------------------- */
  function setupKeyboardShortcuts() {
    document.addEventListener('keydown', (e) => {
      // Don't trigger if typing in an input or select
      if (['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement.tagName)) return;

      if (e.key === 'ArrowLeft') {
        const { prevId } = getPrevAndNextProjectIds();
        switchProject(prevId);
      } else if (e.key === 'ArrowRight') {
        const { nextId } = getPrevAndNextProjectIds();
        switchProject(nextId);
      } else if (e.key === 'Escape') {
        window.location.href = 'index.html#portfolio';
      }
    });
  }

  /* --------------------------------------------------------------------------
     6. TAB NAVIGATION
     -------------------------------------------------------------------------- */
  function setupTabNavigation() {
    const tabButtons = document.querySelectorAll('.tab-nav-btn');
    const tabPanes = document.querySelectorAll('.tab-pane');

    tabButtons.forEach(btn => {
      btn.addEventListener('click', () => {
        const targetTabId = btn.getAttribute('data-tab');

        tabButtons.forEach(b => {
          b.classList.remove('active');
          b.setAttribute('aria-selected', 'false');
        });
        tabPanes.forEach(p => p.classList.remove('active'));

        btn.classList.add('active');
        btn.setAttribute('aria-selected', 'true');
        const targetPane = document.getElementById(targetTabId);
        if (targetPane) {
          targetPane.classList.add('active');
        }
      });
    });
  }

  /* --------------------------------------------------------------------------
     7. SHARE BUTTON & TOAST
     -------------------------------------------------------------------------- */
  function setupShareButton() {
    const shareBtn = document.getElementById('btn-share-project');
    const toast = document.getElementById('toast-notify');
    const toastMsg = document.getElementById('toast-message');

    if (!shareBtn) return;

    shareBtn.addEventListener('click', async () => {
      const shareUrl = window.location.href;
      try {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          await navigator.clipboard.writeText(shareUrl);
        } else {
          // Fallback
          const tempInput = document.createElement('input');
          tempInput.value = shareUrl;
          document.body.appendChild(tempInput);
          tempInput.select();
          document.execCommand('copy');
          document.body.removeChild(tempInput);
        }

        if (toast && toastMsg) {
          toastMsg.textContent = 'Case study link copied to clipboard!';
          toast.classList.add('show');
          setTimeout(() => {
            toast.classList.remove('show');
          }, 3000);
        }
      } catch (err) {
        console.error('Failed to copy link', err);
      }
    });
  }

  /* --------------------------------------------------------------------------
     8. THEME SYNC & COLOR PALETTE
     -------------------------------------------------------------------------- */
  function initThemeSync() {
    const switcherToggle = document.getElementById('switcher-toggle');
    const switcherPanel = document.getElementById('switcher-panel');
    const colorDots = document.querySelectorAll('.color-dot');
    const modeDarkBtn = document.getElementById('mode-dark');
    const modeLightBtn = document.getElementById('mode-light');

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

      localStorage.setItem('zinoo_portfolio_theme', colorKey);

      colorDots.forEach(dot => {
        if (dot.getAttribute('data-color') === colorKey) {
          dot.classList.add('active');
        } else {
          dot.classList.remove('active');
        }
      });
    }

    // Load saved color
    const savedTheme = localStorage.getItem('zinoo_portfolio_theme') || 'green';
    setThemeColor(savedTheme);

    colorDots.forEach(dot => {
      dot.addEventListener('click', () => {
        const colorKey = dot.getAttribute('data-color');
        setThemeColor(colorKey);
      });
    });

    // Dark / Light Mode Sync
    function setMode(mode) {
      if (mode === 'light') {
        document.documentElement.setAttribute('data-theme', 'light');
        if (modeLightBtn) modeLightBtn.classList.add('active');
        if (modeDarkBtn) modeDarkBtn.classList.remove('active');
      } else {
        document.documentElement.removeAttribute('data-theme');
        if (modeDarkBtn) modeDarkBtn.classList.add('active');
        if (modeLightBtn) modeLightBtn.classList.remove('active');
      }
      localStorage.setItem('zinoo_portfolio_mode', mode);
    }

    const savedMode = localStorage.getItem('zinoo_portfolio_mode') || 'dark';
    setMode(savedMode);

    if (modeDarkBtn) modeDarkBtn.addEventListener('click', () => setMode('dark'));
    if (modeLightBtn) modeLightBtn.addEventListener('click', () => setMode('light'));
  }
});
