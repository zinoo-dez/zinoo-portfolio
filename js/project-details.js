/**
 * Zin Oo Portfolio — Case Study Page Controller
 * Dynamic project rendering, URL routing, ARIA tabs, keyboard navigation, and link sharing.
 */

document.addEventListener('DOMContentLoaded', () => {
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

  let resetTabToFirst = () => {};

  renderProjectDetails(currentProjectId, { historyMode: 'replace', scrollToTop: false });
  setupTabNavigation();
  setupProjectSwitcher();
  setupKeyboardShortcuts();
  setupShareButton();

  /* --------------------------------------------------------------------------
     1. URL ROUTING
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
     2. RENDER PROJECT DETAILS
     -------------------------------------------------------------------------- */
  function renderProjectDetails(id, options = {}) {
    if (!hasProject(id)) return;
    const { historyMode = 'push', scrollToTop = true } = options;
    const project = PROJECTS_DATA[id];

    currentProjectId = id;
    setProjectIdInUrl(id, historyMode);

    document.getElementById('page-title').textContent = `${project.title} — Case Study | Zin Oo`;
    document.getElementById('detail-category-badge').textContent = project.categoryLabel;
    document.getElementById('detail-role-badge').textContent = project.role;
    document.getElementById('detail-year-badge').textContent = project.year;
    document.getElementById('detail-title').textContent = project.title;
    document.getElementById('detail-subtitle').textContent = project.subtitle;

    const demoBtn = document.getElementById('detail-demo-btn');
    if (demoBtn) {
      if (project.demoUrl && project.demoUrl !== '#') {
        demoBtn.href = project.demoUrl;
        demoBtn.hidden = false;
      } else {
        demoBtn.hidden = true;
      }
    }

    const repoBtn = document.getElementById('detail-repo-btn');
    if (repoBtn) {
      if (project.repoUrl) {
        repoBtn.href = project.repoUrl;
        repoBtn.hidden = false;
      } else {
        repoBtn.hidden = true;
      }
    }

    const demoBanner = document.getElementById('detail-demo-access-banner');
    if (demoBanner) {
      if (project.demoAccess) {
        demoBanner.innerHTML = `<strong>Demo &amp; Access:</strong> ${escapeHtml(project.demoAccess)}`;
        demoBanner.hidden = false;
      } else {
        demoBanner.hidden = true;
        demoBanner.textContent = '';
      }
    }

    const displayUrl = (project.demoUrl && project.demoUrl.startsWith('http'))
      ? project.demoUrl
      : `https://zinoo.pro/project-details.html?id=${project.id}`;
    document.getElementById('detail-window-url').textContent = displayUrl;

    const heroImg = document.getElementById('detail-hero-image');
    heroImg.src = project.image;
    heroImg.alt = project.title;

    const imgLink = document.getElementById('detail-image-link');
    if (imgLink) imgLink.href = project.image;

    const metricsGrid = document.getElementById('detail-metrics-grid');
    if (metricsGrid && project.metrics) {
      metricsGrid.innerHTML = project.metrics.map((m) => `
        <div class="metric-card">
          <div class="metric-value">${escapeHtml(m.value)}</div>
          <div class="metric-label">${escapeHtml(m.label)}</div>
          <div class="metric-desc">${escapeHtml(m.desc)}</div>
        </div>
      `).join('');
    }

    const briefGrid = document.getElementById('case-brief-grid');
    if (briefGrid) {
      if (project.problem && project.outcome) {
        briefGrid.innerHTML = `
          <div>
            <h2 class="case-brief-label">Problem Statement</h2>
            <p class="case-brief-text">${escapeHtml(project.problem)}</p>
          </div>
          <div>
            <h2 class="case-brief-label">Production Outcome</h2>
            <p class="case-brief-text">${escapeHtml(project.outcome)}</p>
          </div>
        `;
        briefGrid.hidden = false;
      } else {
        briefGrid.hidden = true;
        briefGrid.textContent = '';
      }
    }

    const archFlowContainer = document.getElementById('arch-flow-container');
    if (archFlowContainer) {
      if (Array.isArray(project.architectureFlow) && project.architectureFlow.length > 0) {
        const flowNodes = project.architectureFlow.map((node, idx) => `
          <div class="arch-flow-node">
            <div class="arch-flow-step">${escapeHtml(node.step)}</div>
            <div class="arch-flow-name">${escapeHtml(node.name)}</div>
            <div class="arch-flow-detail">${escapeHtml(node.detail)}</div>
          </div>
          ${idx < project.architectureFlow.length - 1 ? '<div class="arch-flow-arrow" aria-hidden="true">→</div>' : ''}
        `).join('');
        archFlowContainer.innerHTML = `
          <h2 class="section-label detail-block-label">System Architecture Flow</h2>
          <div class="arch-flow-track">${flowNodes}</div>
        `;
        archFlowContainer.hidden = false;
      } else {
        archFlowContainer.hidden = true;
        archFlowContainer.textContent = '';
      }
    }

    const decisionsSection = document.getElementById('decisions-section');
    const decisionsContainer = document.getElementById('decisions-container');
    if (decisionsSection && decisionsContainer) {
      if (Array.isArray(project.keyDecisions) && project.keyDecisions.length > 0) {
        decisionsContainer.innerHTML = project.keyDecisions.map((d) => `
          <div class="decision-card">
            <h3 class="decision-choice">${escapeHtml(d.choice)}</h3>
            <p class="decision-rationale">${escapeHtml(d.rationale)}</p>
          </div>
        `).join('');
        decisionsSection.hidden = false;
      } else {
        decisionsSection.hidden = true;
        decisionsContainer.textContent = '';
      }
    }

    const techAdvContainer = document.getElementById('tech-advantages-container');
    if (techAdvContainer && project.technicalAdvantages) {
      techAdvContainer.innerHTML = project.technicalAdvantages.map((adv, idx) => `
        <div class="advantage-card">
          <h3 class="advantage-title"><span class="advantage-index" aria-hidden="true">${String(idx + 1).padStart(2, '0')}</span> ${escapeHtml(adv.title)}</h3>
          <p class="advantage-desc">${escapeHtml(adv.desc)}</p>
        </div>
      `).join('');
    }

    const techArchCallout = document.getElementById('tech-architecture-callout');
    if (techArchCallout && project.techStack) {
      const archItems = project.techStack.architecture || [];
      techArchCallout.textContent = archItems.join(' · ');
    }

    const uiuxAdvContainer = document.getElementById('uiux-advantages-container');
    if (uiuxAdvContainer && project.uiUxAdvantages) {
      uiuxAdvContainer.innerHTML = project.uiUxAdvantages.map((adv, idx) => `
        <div class="advantage-card">
          <h3 class="advantage-title"><span class="advantage-index" aria-hidden="true">${String(idx + 1).padStart(2, '0')}</span> ${escapeHtml(adv.title)}</h3>
          <p class="advantage-desc">${escapeHtml(adv.desc)}</p>
        </div>
      `).join('');
    }

    const overviewDesc = document.getElementById('overview-long-desc');
    if (overviewDesc) overviewDesc.textContent = project.overview;

    const keyModulesContainer = document.getElementById('key-modules-container');
    if (keyModulesContainer && project.keyModules) {
      keyModulesContainer.innerHTML = project.keyModules.map((mod) => `
        <div class="module-card">
          <h3 class="module-name">${escapeHtml(mod.name)}</h3>
          <p class="module-desc">${escapeHtml(mod.desc)}</p>
        </div>
      `).join('');
    }

    const stackCategoriesContainer = document.getElementById('stack-categories-container');
    if (stackCategoriesContainer && project.techStack) {
      const categories = [
        { key: 'ai', title: 'AI & Retrieval' },
        { key: 'frontend', title: 'Frontend' },
        { key: 'backend', title: 'Backend' },
        { key: 'coreEngine', title: 'Core Engine' },
        { key: 'database', title: 'Data & Cache' },
        { key: 'devops', title: 'DevOps & Cloud' },
        { key: 'deployment', title: 'Deployment' },
        { key: 'architecture', title: 'Patterns' }
      ];

      stackCategoriesContainer.innerHTML = categories
        .filter((cat) => Array.isArray(project.techStack[cat.key]) && project.techStack[cat.key].length > 0)
        .map((cat) => `
          <div class="stack-row">
            <dt>${escapeHtml(cat.title)}</dt>
            <dd>${escapeHtml(project.techStack[cat.key].join(' · '))}</dd>
          </div>
        `).join('');
    }

    updateBottomNav();

    if (scrollToTop) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }

  /* --------------------------------------------------------------------------
     3. PREV / NEXT NAVIGATION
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
      resetTabToFirst();
      renderProjectDetails(newId);
    }
  }

  function setupProjectSwitcher() {
    const btnTopPrev = document.getElementById('btn-prev-project');
    const btnTopNext = document.getElementById('btn-next-project');
    const btnBottomPrev = document.getElementById('btn-bottom-prev');
    const btnBottomNext = document.getElementById('btn-bottom-next');

    const handlePrev = () => switchProject(getPrevAndNextProjectIds().prevId);
    const handleNext = () => switchProject(getPrevAndNextProjectIds().nextId);

    if (btnTopPrev) btnTopPrev.addEventListener('click', handlePrev);
    if (btnTopNext) btnTopNext.addEventListener('click', handleNext);
    if (btnBottomPrev) btnBottomPrev.addEventListener('click', handlePrev);
    if (btnBottomNext) btnBottomNext.addEventListener('click', handleNext);
  }

  /* --------------------------------------------------------------------------
     4. KEYBOARD SHORTCUTS
     -------------------------------------------------------------------------- */
  function setupKeyboardShortcuts() {
    document.addEventListener('keydown', (e) => {
      if (e.altKey || e.metaKey || e.ctrlKey || e.shiftKey) return;
      if (['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement.tagName)) return;
      if (e.target.closest && e.target.closest('[role="tablist"]')) return;

      if (e.key === 'ArrowLeft') {
        switchProject(getPrevAndNextProjectIds().prevId);
      } else if (e.key === 'ArrowRight') {
        switchProject(getPrevAndNextProjectIds().nextId);
      }
    });
  }

  /* --------------------------------------------------------------------------
     5. ARIA TAB NAVIGATION
     -------------------------------------------------------------------------- */
  function setupTabNavigation() {
    const tabButtons = Array.from(document.querySelectorAll('.tab-nav-btn'));
    const tabPanes = Array.from(document.querySelectorAll('.tab-pane'));

    function activateTab(btn) {
      const targetTabId = btn.getAttribute('data-tab');

      tabButtons.forEach((b) => {
        const isCurrent = b === btn;
        b.classList.toggle('active', isCurrent);
        b.setAttribute('aria-selected', String(isCurrent));
        b.tabIndex = isCurrent ? 0 : -1;
      });

      tabPanes.forEach((pane) => {
        const isTarget = pane.id === targetTabId;
        pane.classList.toggle('active', isTarget);
        pane.hidden = !isTarget;
      });
    }

    resetTabToFirst = () => {
      if (tabButtons[0]) activateTab(tabButtons[0]);
    };

    tabButtons.forEach((btn, idx) => {
      btn.addEventListener('click', () => activateTab(btn));

      btn.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowRight') {
          e.preventDefault();
          const next = tabButtons[(idx + 1) % tabButtons.length];
          activateTab(next);
          next.focus();
        } else if (e.key === 'ArrowLeft') {
          e.preventDefault();
          const prev = tabButtons[(idx - 1 + tabButtons.length) % tabButtons.length];
          activateTab(prev);
          prev.focus();
        }
      });
    });
  }

  /* --------------------------------------------------------------------------
     6. SHARE LINK
     -------------------------------------------------------------------------- */
  function setupShareButton() {
    const shareBtn = document.getElementById('btn-share-project');
    const shareText = document.getElementById('share-text');
    const toast = document.getElementById('toast-notify');
    const toastMsg = document.getElementById('toast-message');
    let toastTimer = null;

    if (!shareBtn) return;

    shareBtn.addEventListener('click', async () => {
      const shareUrl = window.location.href;
      try {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          await navigator.clipboard.writeText(shareUrl);
        } else {
          const tempInput = document.createElement('input');
          tempInput.value = shareUrl;
          document.body.appendChild(tempInput);
          tempInput.select();
          document.execCommand('copy');
          document.body.removeChild(tempInput);
        }

        if (shareText) shareText.textContent = 'Copied';
        if (toast && toastMsg) {
          toastMsg.textContent = 'Case study link copied.';
          toast.hidden = false;
        }
        if (toastTimer) clearTimeout(toastTimer);
        toastTimer = setTimeout(() => {
          if (shareText) shareText.textContent = 'Copy link';
          if (toast) toast.hidden = true;
        }, 2400);
      } catch (err) {
        console.error('Failed to copy link', err);
      }
    });
  }
});
