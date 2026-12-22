// Build step: puts the shared Even-Groundz loading intro at the very top of the game page.
// usage: node addintro.js [--public] <page.html> [more pages...]
//   --public  first copies the site into public/ (for projects with no other build step)
const fs = require('fs'), path = require('path');
// perf.js = Android smooth mode; it has to load before anything else
const TAG = '<script src="https://strike-duel-alpha.vercel.app/perf.js"></script><script src="https://even-ground-wine.vercel.app/intro.js?v=2"></script>';
let pages = process.argv.slice(2);
if (pages[0] === '--public') {
  pages = pages.slice(1).map(p => path.join('public', p));
  const SKIP = new Set(['public', 'api', 'node_modules', 'package.json', 'package-lock.json', 'addintro.js', 'inject.js', 'vercel.json', '.vercel', '.git']);
  fs.mkdirSync('public', { recursive: true });
  (function copy(dir, to) {
    for (const f of fs.readdirSync(dir)) {
      if (dir === '.' && SKIP.has(f)) continue;
      const s = path.join(dir, f), d = path.join(to, f);
      if (fs.statSync(s).isDirectory()) { fs.mkdirSync(d, { recursive: true }); copy(s, d); } else fs.copyFileSync(s, d);
    }
  })('.', 'public');
}
for (const p of pages) {
  if (!fs.existsSync(p)) { console.log('skip (missing)', p); continue; }
  let h = fs.readFileSync(p, 'utf8');
  if (h.includes('/intro.js')) { console.log('already has intro', p); continue; }
  const m = h.match(/<body[^>]*>/i);
  if (!m) throw new Error('no <body> in ' + p);
  h = h.replace(m[0], m[0] + TAG);
  fs.writeFileSync(p, h);
  console.log('intro added', p);
}
