// Compiles src/input.css with the Tailwind CLI and puts the result inside index.html.
import { execFileSync } from 'node:child_process';
import { mkdtempSync, readFileSync, writeFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url)), page = join(root, 'index.html'), src = f => join(root, 'src', f);
const slot = /(<style id="css">)[\s\S]*?(<\/style>)/, html = readFileSync(page, 'utf8');
if (!slot.test(html)) throw Error('index.html has no <style id="css">');
const tmp = mkdtempSync(join(tmpdir(), 'habit-'));
try {
  // Scan the page without its old CSS, so unused classes drop out.
  writeFileSync(join(tmp, 'page.html'), html.replace(slot, '$1$2'));
  execFileSync('npx', ['--yes', 'tailwindcss@3.4.17', '-c', src('tailwind.config.js'), '-i', src('input.css'), '--content', join(tmp, 'page.html'), '-o', join(tmp, 'out.css'), '--minify'], { stdio: 'inherit' });
  const css = readFileSync(join(tmp, 'out.css'), 'utf8').trim();
  writeFileSync(page, html.replace(slot, (_, a, b) => a + css + b));
  console.log(`index.html updated, ${(css.length / 1024).toFixed(1)} KB of CSS`);
} finally { rmSync(tmp, { recursive: true }); }
