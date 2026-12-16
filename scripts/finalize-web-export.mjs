import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const dist = path.join(root, 'dist');
const indexFile = path.join(dist, 'index.html');

if (!fs.existsSync(indexFile)) {
  console.error('dist/index.html não encontrado. Rode "expo export --platform web" antes.');
  process.exit(1);
}

const required = [
  'index.html',
  'manifest.json',
  'sw.js',
  'favicon.ico',
  'icons/icon-192.png',
  'icons/icon-512.png',
  'icons/maskable-512.png',
  'icons/apple-touch-icon.png',
];

const missing = required.filter((file) => !fs.existsSync(path.join(dist, file)));
if (missing.length) {
  console.error(`Arquivos ausentes no export web: ${missing.join(', ')}`);
  process.exit(1);
}

const base = '/consagracao-sao-jose';
const toPosix = (value) => value.split(path.sep).join('/');

function walk(dir) {
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  return entries.flatMap((entry) => {
    const full = path.join(dir, entry.name);
    return entry.isDirectory() ? walk(full) : [full];
  });
}

// Todos os arquivos do app entram no pré-cache, exceto o próprio service worker e o 404.
const allFiles = walk(dist)
  .map((full) => toPosix(path.relative(dist, full)))
  .filter((rel) => rel !== 'sw.js' && rel !== '404.html' && rel !== '.nojekyll')
  .sort();

const precache = [
  './',
  ...allFiles.filter((rel) => rel !== 'index.html' && rel !== 'metadata.json'),
];

const hash = crypto.createHash('sha256');
for (const rel of allFiles) {
  hash.update(rel);
  hash.update(fs.readFileSync(path.join(dist, rel)));
}
const buildHash = hash.digest('hex').slice(0, 12);

const swFile = path.join(dist, 'sw.js');
let sw = fs.readFileSync(swFile, 'utf8');
sw = sw.replace('__BUILD_HASH__', buildHash);
sw = sw.replace(
  /const PRECACHE = \/\* __PRECACHE__ \*\/ \[[\s\S]*?\];/,
  `const PRECACHE = ${JSON.stringify(precache, null, 2)};`,
);
if (sw.includes('__BUILD_HASH__') || sw.includes('__PRECACHE__')) {
  console.error('Não foi possível injetar o pré-cache no service worker.');
  process.exit(1);
}
fs.writeFileSync(swFile, sw);

// GitHub Pages precisa do 404.html para servir o app em rotas diretas do SPA.
fs.copyFileSync(indexFile, path.join(dist, '404.html'));
// Evita o processamento Jekyll no GitHub Pages.
fs.writeFileSync(path.join(dist, '.nojekyll'), '');

const html = fs.readFileSync(indexFile, 'utf8');
for (const token of ['%LANG_ISO_CODE%', '%WEB_TITLE%']) {
  if (html.includes(token)) {
    console.error(`Placeholder não substituído no HTML: ${token}`);
    process.exit(1);
  }
}

for (const expected of [`${base}/manifest.json`, `${base}/icons/apple-touch-icon.png`, `${base}/sw.js`]) {
  if (!html.includes(expected)) {
    console.error(`Referência ausente no HTML: ${expected}`);
    process.exit(1);
  }
}

const manifest = JSON.parse(fs.readFileSync(path.join(dist, 'manifest.json'), 'utf8'));
if (manifest.start_url !== `${base}/` || manifest.scope !== `${base}/`) {
  console.error('start_url/scope do manifesto fora do subcaminho esperado.');
  process.exit(1);
}

const totalBytes = allFiles.reduce((sum, rel) => sum + fs.statSync(path.join(dist, rel)).size, 0);
console.log(
  `PWA finalizado: ${precache.length} arquivos no pré-cache, hash ${buildHash}, ${(totalBytes / 1024 / 1024).toFixed(2)} MB.`,
);
console.log('Criados dist/404.html e dist/.nojekyll.');
