import { copyFileSync, existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const distFile = join(process.cwd(), 'dist', 'index.html');
const outputDir = join(process.cwd(), 'nk');
const outputFile = join(outputDir, 'nk.html');

if (!existsSync(distFile)) {
  console.error('Build output not found. Run vite build first.');
  process.exit(1);
}

mkdirSync(outputDir, { recursive: true });

let html = readFileSync(distFile, 'utf8');

// Allow opening directly in Chrome/Edge/Firefox via file:// (no ES module restrictions).
html = html
  .replace(/\s+crossorigin/g, '')
  .replace(/<script type="module"/g, '<script')
  .replace(/<link rel="icon"[^>]*>\s*/g, '');

writeFileSync(outputFile, html);
console.log(`Standalone website saved to: ${outputFile}`);
console.log('Open nk/nk.html directly in any browser (double-click).');
