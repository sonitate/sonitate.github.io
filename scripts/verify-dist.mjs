// Post-build checks: every page has a title, one <h1>, and no broken internal links.
import { readdirSync, readFileSync, existsSync, statSync } from 'node:fs';
import { join, extname } from 'node:path';

const dist = new URL('../dist', import.meta.url).pathname;
const skipPrefixes = ['admin/', 'posters/', 'research_page', 'research.html', 'lak26_poster'];
const errors = [];

function walk(dir) {
  return readdirSync(dir).flatMap((f) => {
    const p = join(dir, f);
    return statSync(p).isDirectory() ? walk(p) : [p];
  });
}

const files = walk(dist);
const pages = files.filter((f) => extname(f) === '.html');

function exists(urlPath) {
  const clean = decodeURIComponent(urlPath.split('#')[0].split('?')[0]).replace(/^\//, '');
  const candidates = [clean, join(clean, 'index.html'), `${clean}.html`];
  return candidates.some((c) => existsSync(join(dist, c)) && (c !== '' || true));
}

for (const page of pages) {
  const rel = page.slice(dist.length + 1);
  if (skipPrefixes.some((p) => rel.startsWith(p))) continue;
  const html = readFileSync(page, 'utf8');
  if (!/<title>[^<]+<\/title>/.test(html)) errors.push(`${rel}: missing <title>`);
  if (rel !== '404.html') {
    const h1s = (html.match(/<h1[\s>]/g) ?? []).length;
    if (h1s !== 1) errors.push(`${rel}: expected exactly one <h1>, found ${h1s}`);
  }
  for (const [, href] of html.matchAll(/href="(\/[^"]*)"/g)) {
    if (!exists(href)) errors.push(`${rel}: broken internal link ${href}`);
  }
}

// Every stylesheet must define the design tokens (a broken :root block leaves the page unstyled)
for (const css of files.filter((f) => f.endsWith('.css') && f.includes('_astro'))) {
  const text = readFileSync(css, 'utf8');
  if (text.includes('--paper') && !/:root\{[^}]*--paper:/.test(text)) {
    errors.push(`${css.slice(dist.length + 1)}: :root design tokens missing or malformed`);
  }
}

// Legacy URLs must keep working
for (const legacy of ['research_page.html', 'lak26_poster.html', 'lak26_poster_v2.html']) {
  if (!existsSync(join(dist, legacy))) errors.push(`missing legacy redirect ${legacy}`);
}

if (errors.length) {
  console.error(errors.join('\n'));
  process.exit(1);
}
console.log(`verify-dist: ${pages.length} pages OK`);
