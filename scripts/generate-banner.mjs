#!/usr/bin/env node
import { execFileSync } from 'node:child_process';
import path from 'node:path';
import fs from 'node:fs';

const root = path.resolve(process.cwd(), 'public');
const chromePath = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';

if (!fs.existsSync(chromePath)) {
  console.error(`Chrome binary not found at ${chromePath}`);
  process.exit(1);
}

const htmlFile = path.resolve(root, 'banner-standalone.html');
const baseHtml = fs.readFileSync(htmlFile, 'utf8');

function capture(url, outPath, scale = 1) {
  execFileSync(chromePath, [
    '--headless=new',
    '--disable-gpu',
    '--hide-scrollbars',
    '--virtual-time-budget=2500',
    '--window-size=1584,396',
    `--force-device-scale-factor=${scale}`,
    `--screenshot=${outPath}`,
    url,
  ], { stdio: 'pipe' });
}

function renderVariant(className, baseFilename) {
  if (!className) {
    capture(`file://${htmlFile}`, path.resolve(root, `${baseFilename}.png`), 1);
    capture(`file://${htmlFile}`, path.resolve(root, `${baseFilename}-2x.png`), 2);
    return;
  }
  const variantHtml = baseHtml.replace('<body>', `<body class="${className}">`);
  const tmpFile = path.resolve(root, `.tmp-banner-${className}.html`);
  try {
    fs.writeFileSync(tmpFile, variantHtml, 'utf8');
    capture(`file://${tmpFile}`, path.resolve(root, `${baseFilename}.png`), 1);
    capture(`file://${tmpFile}`, path.resolve(root, `${baseFilename}-2x.png`), 2);
  } finally {
    if (fs.existsSync(tmpFile)) fs.unlinkSync(tmpFile);
  }
}

console.log('1. Rendering Obsidian Editorial (1x & 2x)...');
renderVariant('', 'linkedin-banner');

console.log('2. Rendering Porcelain Swiss Light (1x & 2x)...');
renderVariant('theme-light', 'linkedin-banner-light');

console.log('3. Rendering Midnight Cobalt (1x & 2x)...');
renderVariant('theme-cobalt', 'linkedin-banner-cobalt');

const outputs = [
  'linkedin-banner.png',
  'linkedin-banner-2x.png',
  'linkedin-banner-light.png',
  'linkedin-banner-light-2x.png',
  'linkedin-banner-cobalt.png',
  'linkedin-banner-cobalt-2x.png',
];

console.log('\nGenerated LinkedIn banner assets:');
for (const file of outputs) {
  const fullPath = path.resolve(root, file);
  if (!fs.existsSync(fullPath)) {
    console.error(`Missing expected output: ${file}`);
    process.exit(1);
  }
  const stat = fs.statSync(fullPath);
  console.log(`  OK  ${file} (${(stat.size / 1024).toFixed(1)} KB)`);
}
