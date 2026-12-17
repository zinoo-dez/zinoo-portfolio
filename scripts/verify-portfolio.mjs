#!/usr/bin/env node
/**
 * Automated Astro Portfolio & ATS CV Verification Suite
 * Validates built Astro output (dist/), project ID parity, local assets,
 * strict 2-color CSS invariants, security guards, accessibility attributes,
 * and multi-format CV integrity.
 */
import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const errors = [];

const read = (rel) => fs.readFileSync(path.join(root, rel), 'utf8');
const exists = (rel) => fs.existsSync(path.join(root, rel));
const assert = (cond, msg) => {
  if (!cond) errors.push(msg);
};

// 1. Built Astro output checks
for (const builtFile of ['dist/index.html', 'dist/project-details.html', 'dist/cv.html']) {
  assert(exists(builtFile), `Missing Astro build output: ${builtFile} (run "npm run build" first)`);
}
if (errors.length > 0) {
  console.error('VERIFICATION FAILED:\n' + errors.map((e) => `  - ${e}`).join('\n'));
  process.exit(1);
}

// 2. Load projects JSON data
const projects = JSON.parse(read('src/data/projects.json'));
assert(projects && typeof projects === 'object', 'src/data/projects.json failed to parse');
const projectIds = Object.keys(projects);
assert(projectIds.length >= 12, `Expected >=12 projects, found ${projectIds.length}`);

// 3. Built HTML <-> PROJECTS_DATA parity & asset checks
const indexHtml = read('dist/index.html');
const detailsHtml = read('dist/project-details.html');
const cvHtml = read('dist/cv.html');
const cvMd = read('public/Zin_Oo_Senior_FullStack_Engineer_CV.md');
const indexSrc = read('src/pages/index.astro');
const detailsSrc = read('src/pages/project-details.astro');
const styleCss = read('src/styles/style.css');
const detailsCss = read('src/styles/project-details.css');

const htmlProjectIds = [...indexHtml.matchAll(/data-project-id="([^"]+)"/g)].map((m) => m[1]);
for (const id of htmlProjectIds) {
  assert(Object.prototype.hasOwnProperty.call(projects, id), `dist/index.html references missing project id: ${id}`);
}
for (const id of projectIds) {
  assert(htmlProjectIds.includes(id), `projects.json entry "${id}" missing from dist/index.html`);
}

// Verify all local image assets exist in dist/
const imgPaths = new Set([
  ...[...indexHtml.matchAll(/src="(images\/[^"?]+)/g)].map((m) => m[1]),
  ...[...detailsHtml.matchAll(/src="(images\/[^"?]+)/g)].map((m) => m[1]),
  ...projectIds.map((id) => projects[id].image)
]);
for (const relImg of imgPaths) {
  assert(exists(path.join('dist', relImg)), `Missing image asset in dist/: ${relImg}`);
}

// 4. Flagship AI case-study completeness
for (const id of ['veriknow', 'exam-mm', 'ai-writer-studio']) {
  const p = projects[id];
  assert(p && p.demoUrl.startsWith('https://'), `Flagship "${id}" missing https demoUrl`);
  assert(p.problem && p.outcome, `Flagship "${id}" missing problem/outcome`);
  assert(Array.isArray(p.architectureFlow) && p.architectureFlow.length >= 4, `Flagship "${id}" missing architectureFlow`);
  assert(Array.isArray(p.keyDecisions) && p.keyDecisions.length >= 2, `Flagship "${id}" missing keyDecisions`);
  assert(p.demoAccess, `Flagship "${id}" missing demoAccess guidance`);
}

// 5. Security, Hygiene & Swiss Print Invariants
assert(!indexHtml.includes('localhost:3000') && !JSON.stringify(projects).includes('localhost:3000'), 'Found localhost:3000 URL');
assert(!indexHtml.includes('skill-percent'), 'Found deprecated arbitrary skill-percent rating');
assert(!indexHtml.includes('Marcus Vance') && !indexHtml.includes('Synthetix AI'), 'Found commented dummy template code');
assert(!indexHtml.includes('gsap.min.js'), 'Found unused GSAP CDN script');
assert(!detailsHtml.includes('zinoo.dev') && !detailsSrc.includes('zinoo.dev'), 'Found broken zinoo.dev domain reference');
assert(!indexHtml.includes('particles.js') && !detailsHtml.includes('particles.js'), 'Found deprecated particles.js reference');
assert(!indexHtml.includes('line-awesome') && !detailsHtml.includes('line-awesome'), 'Found deprecated line-awesome CDN');
assert(!indexHtml.includes('<select') && !detailsHtml.includes('<select'), 'Found deprecated native <select> element');
assert(!indexHtml.includes('color-switcher') && !detailsHtml.includes('color-switcher'), 'Found deprecated color-switcher widget');

// Strict 2-color CSS invariant (#0B0B0C & #F4F2ED only) and zero AI effects
const cssCombined = `${styleCss}\n${detailsCss}`;
assert(
  !/(backdrop-filter|box-shadow|linear-gradient|radial-gradient|@keyframes|shadow-glow)/.test(cssCombined),
  'Found prohibited AI/template CSS effect in src/styles/'
);
const hexMatches = [...cssCombined.matchAll(/#[0-9a-fA-F]{3,8}\b/g)].map((m) => m[0].toUpperCase());
const allowedHex = new Set(['#0B0B0C', '#F4F2ED']);
for (const hex of hexMatches) {
  assert(allowedHex.has(hex), `Prohibited hex color ${hex} found in src/styles/ (only #0B0B0C & #F4F2ED allowed)`);
}

// target="_blank" must include rel="noopener"
for (const [name, content] of [['dist/index.html', indexHtml], ['dist/project-details.html', detailsHtml], ['dist/cv.html', cvHtml]]) {
  const anchors = content.match(/<a\b[^>]*target="_blank"[^>]*>/g) || [];
  for (const tag of anchors) {
    assert(/rel="[^"]*noopener/.test(tag), `${name} has target="_blank" without rel="noopener": ${tag}`);
  }
}

// Exactly 1 <h1> per built page
assert((indexHtml.match(/<h1\b/g) || []).length === 1, 'dist/index.html must contain exactly one <h1>');
assert((detailsHtml.match(/<h1\b/g) || []).length === 1, 'dist/project-details.html must contain exactly one <h1>');
assert((cvHtml.match(/<h1\b/g) || []).length === 1, 'dist/cv.html must contain exactly one <h1>');

// Source script runtime & XSS guards
assert(detailsSrc.includes('escapeHtml('), 'Missing escapeHtml XSS guard in src/pages/project-details.astro');
assert(detailsSrc.includes("historyMode === 'none'"), 'Missing popstate history-loop fix in src/pages/project-details.astro');
assert(detailsSrc.includes('Object.prototype.hasOwnProperty.call'), 'Missing hasOwnProperty guard in src/pages/project-details.astro');
const indexScript = indexSrc.slice(indexSrc.indexOf('<script>'));
assert(!indexScript.includes('innerHTML'), 'src/pages/index.astro script must not use innerHTML (XSS guard)');
assert(indexScript.includes('createTextNode'), 'Contact form alert must use createTextNode (XSS guard)');

// Accessibility checks
assert(detailsHtml.includes('role="tablist"') && detailsHtml.includes('role="tabpanel"'), 'Missing ARIA tab roles in dist/project-details.html');
assert(indexHtml.includes('aria-pressed="true"'), 'Missing aria-pressed on portfolio filters');

// 6. CV Integrity & Sync Checks (HTML + Markdown + PDF + DOCX)
for (const [name, content] of [['dist/cv.html', cvHtml], ['public/CV.md', cvMd]]) {
  assert(!content.includes('[Your'), `${name} still contains unfilled [Your ...] placeholder`);
  assert(!content.includes('zinoo-dez.github.io'), `${name} still links to 404 zinoo-dez.github.io`);
  assert(!/B\.Sc\s*Computer Science/i.test(content), `${name} still contains removed Education section`);
  assert(!/Phone:/i.test(content), `${name} still contains Phone label`);
  assert(content.includes('zinoo.pro'), `${name} missing live portfolio URL zinoo.pro`);
  assert(content.includes('zinoo-dev'), `${name} missing clean LinkedIn URL zinoo-dev`);
  assert(content.includes('VeriKnow') && content.includes('AI Examiner') && content.includes('AI Writer Studio'), `${name} missing flagship AI projects`);
  assert(content.includes('EMEA') && content.includes('US-East'), `${name} missing remote timezone overlap`);
}

// Verify PDF exists in dist/ and is strictly <= 2 pages
const pdfPath = path.join(root, 'dist/Zin_Oo_Senior_FullStack_Engineer_CV.pdf');
assert(exists('dist/Zin_Oo_Senior_FullStack_Engineer_CV.pdf'), 'Missing dist/Zin_Oo_Senior_FullStack_Engineer_CV.pdf');
if (fs.existsSync(pdfPath)) {
  const pdfBuf = fs.readFileSync(pdfPath);
  const pageCount = (pdfBuf.toString('latin1').match(/\/Type\s*\/Page\b/g) || []).length;
  assert(pageCount >= 1 && pageCount <= 2, `CV PDF must be 1-2 pages, got ${pageCount} pages`);
}

// Verify DOCX exists in dist/
assert(exists('dist/Zin_Oo_Senior_FullStack_Engineer_CV.docx'), 'Missing dist/Zin_Oo_Senior_FullStack_Engineer_CV.docx');

if (errors.length > 0) {
  console.error('VERIFICATION FAILED:\n' + errors.map((e) => `  - ${e}`).join('\n'));
  process.exit(1);
}

console.log(`ALL CHECKS PASSED (${projectIds.length} projects, ${imgPaths.size} images, Astro build + CV HTML/MD/PDF/DOCX verified).`);
