// Build step: puts the shared stadium crowd (crowd-kit.js, served from Ballpark Duel) into the game page.
// The site's files are copied into public/ unchanged; only the page gets one extra <script> line.
// usage: node inject.js <sport> <page.html> [more pages...]
const fs = require('fs'), path = require('path');
const [sport, ...pages] = process.argv.slice(2);
const SKIP = new Set(['public', 'api', 'node_modules', 'package.json', 'package-lock.json', 'inject.js', 'vercel.json', '.vercel', '.git']);
const OUT = 'public';
const alreadyPublic = fs.existsSync(OUT) && pages.every(p => p.startsWith(OUT + '/'));
if (!alreadyPublic) {
  fs.mkdirSync(OUT, { recursive: true });
  (function copy(dir, to) {
    for (const f of fs.readdirSync(dir)) {
      if (dir === '.' && SKIP.has(f)) continue;
      const s = path.join(dir, f), d = path.join(to, f);
      if (fs.statSync(s).isDirectory()) { fs.mkdirSync(d, { recursive: true }); copy(s, d); } else fs.copyFileSync(s, d);
    }
  })('.', OUT);
}
for (const page of pages) {
  const p = page.startsWith(OUT + '/') ? page : path.join(OUT, page);
  if (!fs.existsSync(p)) { console.log('skip (missing)', p); continue; }
  let h = fs.readFileSync(p, 'utf8');
  if (h.includes('crowd-kit.js')) { console.log('already has crowd', p); continue; }
  const tag = '<script src="https://ballpark-duel.vercel.app/crowd-kit.js" data-sport="' + sport + '"></script>';
  const i = h.toLowerCase().lastIndexOf('</body>');
  h = i >= 0 ? h.slice(0, i) + tag + '\n' + h.slice(i) : h + tag;
  fs.writeFileSync(p, h);
  console.log('crowd added', p);
}
