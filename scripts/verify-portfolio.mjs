#!/usr/bin/env node
/**
 * Automated Portfolio & ATS CV Verification Suite
 * Validates JS syntax, project ID parity, local assets, security guards,
 * accessibility attributes, and multi-format CV integrity.
 */
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { execFileSync } from 'node:child_process';

const root = process.cwd();
const errors = [];

const read = (rel) => fs.readFileSync(path.join(root, rel), 'utf8');
const assert = (cond, msg) => {
  if (!cond) errors.push(msg);
};

// 1. JS syntax validation via `node --check`
for (const file of ['js/projects-data.js', 'js/app.js', 'js/project-details.js']) {
  try {
    execFileSync(process.execPath, ['--check', path.join(root, file)], { stdio: 'pipe' });
  } catch (err) {
    errors.push(`JS syntax error in ${file}: ${err.stderr?.toString() || err.message}`);
  }
}

// 2. Load PROJECTS_DATA in isolated VM sandbox
const projectsSrc = read('js/projects-data.js');
const sandbox = {};
vm.runInNewContext(`${projectsSrc}\nthis.__DATA = PROJECTS_DATA;`, sandbox);
const projects = sandbox.__DATA;
assert(projects && typeof projects === 'object', 'PROJECTS_DATA failed to load');
const projectIds = Object.keys(projects);
assert(projectIds.length >= 12, `Expected >=12 projects, found ${projectIds.length}`);

// 3. Index HTML <-> PROJECTS_DATA parity & asset checks
const indexHtml = read('index.html');
const detailsHtml = read('project-details.html');
const cvHtml = read('cv.html');
const cvMd = read('Zin_Oo_Senior_FullStack_Engineer_CV.md');
const appJs = read('js/app.js');
const detailsJs = read('js/project-details.js');

const htmlProjectIds = [...indexHtml.matchAll(/data-project-id="([^"]+)"/g)].map((m) => m[1]);
for (const id of htmlProjectIds) {
  assert(Object.prototype.hasOwnProperty.call(projects, id), `index.html references missing project id: ${id}`);
}
for (const id of projectIds) {
  assert(htmlProjectIds.includes(id), `PROJECTS_DATA entry "${id}" missing from index.html`);
}

// Verify all local image assets exist
const imgPaths = new Set([
  ...[...indexHtml.matchAll(/src="(images\/[^"?]+)/g)].map((m) => m[1]),
  ...[...detailsHtml.matchAll(/src="(images\/[^"?]+)/g)].map((m) => m[1]),
  ...projectIds.map((id) => projects[id].image)
]);
for (const relImg of imgPaths) {
  assert(fs.existsSync(path.join(root, relImg)), `Missing image asset: ${relImg}`);
}

// 4. Flagship AI case-study completeness (Problem -> Architecture -> Decisions -> Live URL)
for (const id of ['veriknow', 'exam-mm', 'ai-writer-studio']) {
  const p = projects[id];
  assert(p && p.demoUrl.startsWith('https://'), `Flagship "${id}" missing https demoUrl`);
  assert(p.problem && p.outcome, `Flagship "${id}" missing problem/outcome`);
  assert(Array.isArray(p.architectureFlow) && p.architectureFlow.length >= 4, `Flagship "${id}" missing architectureFlow`);
  assert(Array.isArray(p.keyDecisions) && p.keyDecisions.length >= 2, `Flagship "${id}" missing keyDecisions`);
  assert(p.demoAccess, `Flagship "${id}" missing demoAccess guidance`);
}

// 5. Security, Hygiene & Regression Checks
assert(!indexHtml.includes('localhost:3000') && !projectsSrc.includes('localhost:3000'), 'Found localhost:3000 URL');
assert(!indexHtml.includes('skill-percent'), 'Found deprecated arbitrary skill-percent rating in index.html');
assert(!indexHtml.includes('Marcus Vance') && !indexHtml.includes('Synthetix AI'), 'Found commented dummy template code in index.html');
assert(!indexHtml.includes('gsap.min.js'), 'Found unused GSAP CDN script in index.html');
assert(!detailsHtml.includes('zinoo.dev') && !detailsJs.includes('zinoo.dev'), 'Found broken zinoo.dev domain reference');

// target="_blank" must include rel="noopener"
for (const [name, content] of [['index.html', indexHtml], ['project-details.html', detailsHtml], ['cv.html', cvHtml]]) {
  const anchors = content.match(/<a\b[^>]*target="_blank"[^>]*>/g) || [];
  for (const tag of anchors) {
    assert(/rel="[^"]*noopener/.test(tag), `${name} has target="_blank" without rel="noopener": ${tag}`);
  }
}

// Exactly 1 <h1> per page
assert((indexHtml.match(/<h1\b/g) || []).length === 1, 'index.html must contain exactly one <h1>');
assert((detailsHtml.match(/<h1\b/g) || []).length === 1, 'project-details.html must contain exactly one <h1>');
assert((cvHtml.match(/<h1\b/g) || []).length === 1, 'cv.html must contain exactly one <h1>');

// JS runtime & XSS guards
assert(detailsJs.includes('escapeHtml('), 'Missing escapeHtml XSS guard in js/project-details.js');
assert(detailsJs.includes("historyMode === 'none'"), 'Missing popstate history-loop fix in js/project-details.js');
assert(detailsJs.includes('Object.prototype.hasOwnProperty.call'), 'Missing hasOwnProperty guard in js/project-details.js');
assert(!appJs.includes('innerHTML'), 'js/app.js must not use innerHTML (XSS guard)');
assert(appJs.includes('createTextNode'), 'Contact form alert must use createTextNode (XSS guard)');

// Swiss Print Editorial hygiene checks
assert(!indexHtml.includes('particles.js') && !detailsHtml.includes('particles.js'), 'Found deprecated particles.js reference');
assert(!indexHtml.includes('line-awesome') && !detailsHtml.includes('line-awesome'), 'Found deprecated line-awesome CDN');
assert(!indexHtml.includes('<select') && !detailsHtml.includes('<select'), 'Found deprecated native <select> element');
assert(!indexHtml.includes('color-switcher') && !detailsHtml.includes('color-switcher'), 'Found deprecated color-switcher widget');

// Accessibility checks
assert(detailsHtml.includes('role="tablist"') && detailsHtml.includes('role="tabpanel"'), 'Missing ARIA tab roles in project-details.html');
assert(indexHtml.includes('aria-pressed="true"'), 'Missing aria-pressed on portfolio filters');

// 6. CV Integrity & Sync Checks (HTML + Markdown + PDF + DOCX)
for (const [name, content] of [['cv.html', cvHtml], ['CV.md', cvMd]]) {
  assert(!content.includes('[Your'), `${name} still contains unfilled [Your ...] placeholder`);
  assert(!content.includes('zinoo-dez.github.io'), `${name} still links to 404 zinoo-dez.github.io`);
  assert(!/B\.Sc\s*Computer Science/i.test(content), `${name} still contains removed Education section`);
  assert(!/Phone:/i.test(content), `${name} still contains Phone label`);
  assert(content.includes('zinoo.pro'), `${name} missing live portfolio URL zinoo.pro`);
  assert(content.includes('zinoo-dev'), `${name} missing clean LinkedIn URL zinoo-dev`);
  assert(content.includes('VeriKnow') && content.includes('AI Examiner') && content.includes('AI Writer Studio'), `${name} missing flagship AI projects`);
  assert(content.includes('EMEA') && content.includes('US-East'), `${name} missing remote timezone overlap`);
}

// Verify PDF exists and is strictly <= 2 pages
const pdfPath = path.join(root, 'Zin_Oo_Senior_FullStack_Engineer_CV.pdf');
assert(fs.existsSync(pdfPath), 'Missing Zin_Oo_Senior_FullStack_Engineer_CV.pdf');
if (fs.existsSync(pdfPath)) {
  const pdfBuf = fs.readFileSync(pdfPath);
  const pageCount = (pdfBuf.toString('latin1').match(/\/Type\s*\/Page\b/g) || []).length;
  assert(pageCount >= 1 && pageCount <= 2, `CV PDF must be 1-2 pages, got ${pageCount} pages`);
}

// Verify DOCX exists
assert(fs.existsSync(path.join(root, 'Zin_Oo_Senior_FullStack_Engineer_CV.docx')), 'Missing Zin_Oo_Senior_FullStack_Engineer_CV.docx');

if (errors.length > 0) {
  console.error('VERIFICATION FAILED:\n' + errors.map((e) => `  - ${e}`).join('\n'));
  process.exit(1);
}

console.log(`ALL CHECKS PASSED (${projectIds.length} projects, ${imgPaths.size} images, CV HTML/MD/PDF/DOCX verified).`);
