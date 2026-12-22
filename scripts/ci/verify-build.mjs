// Checks the production build in client/dist before it is deployed.
// Usage: node scripts/ci/verify-build.mjs [distDir]
import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';

const dist = path.resolve(process.argv[2] || 'client/dist');
const SITE = (process.env.VITE_SITE_URL || 'https://shyam-wasankar.github.io').replace(/\/$/, '');
const BUDGET_KB = Number(process.env.JS_BUDGET_KB || 150); // largest JS file, gzipped

const failures = [];
const ok = (msg) => console.log(`  ✓ ${msg}`);
const fail = (msg) => { failures.push(msg); console.log(`  ✗ ${msg}`); };
const read = (f) => fs.readFileSync(path.join(dist, f), 'utf8');

console.log(`Verifying build in ${dist}\n`);

// 1. Required files
for (const f of ['index.html', '404.html', 'sitemap.xml', 'robots.txt', '.nojekyll', 'favicon.svg', 'og-image.png', 'Shyam_Wasankar_Resume.pdf', 'assets/portrait.jpg', 'assets/portrait.webp']) {
  fs.existsSync(path.join(dist, f)) ? ok(`${f} present`) : fail(`${f} is missing`);
}

if (fs.existsSync(path.join(dist, 'index.html'))) {
  const html = read('index.html');

  // 2. SEO essentials
  /<title>[^<]*Shyam Rajendra Wasankar[^<]*<\/title>/.test(html) ? ok('title contains full name') : fail('title does not contain "Shyam Rajendra Wasankar"');
  /<meta name="description" content="[^"]{50,}"/.test(html) ? ok('meta description present') : fail('meta description missing or too short');
  html.includes(`<link rel="canonical" href="${SITE}/"`) ? ok(`canonical points to ${SITE}/`) : fail(`canonical URL is not ${SITE}/`);
  /%VITE_[A-Z_]+%/.test(html) ? fail(`unreplaced placeholder: ${html.match(/%VITE_[A-Z_]+%/)[0]}`) : ok('no unreplaced %VITE_*% placeholders');

  // 3. Structured data must be valid JSON
  const ld = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)];
  if (!ld.length) fail('no JSON-LD block found');
  for (const [, json] of ld) {
    try { const data = JSON.parse(json); ok(`JSON-LD parses (${(data['@graph'] || [data]).map((n) => n['@type']).join(', ')})`); }
    catch (e) { fail(`JSON-LD is invalid: ${e.message}`); }
  }
  // Google rejects a bare date here: ProfilePage dateModified must be a full ISO 8601 date-time with timezone
  const modified = html.match(/"dateModified":\s*"([^"]*)"/)?.[1];
  /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}([+-]\d{2}:\d{2}|Z)$/.test(modified || '') ? ok(`dateModified is an ISO 8601 date-time (${modified})`) : fail(`dateModified must be a date-time with timezone, got "${modified}"`);

  // 4. Search-engine verification tags, only checked when a code is configured
  if (process.env.VITE_GOOGLE_SITE_VERIFICATION) {
    html.includes(process.env.VITE_GOOGLE_SITE_VERIFICATION) ? ok('Google verification tag present') : fail('Google verification tag missing');
  }
  if (process.env.VITE_BING_SITE_VERIFICATION) {
    html.includes(`<meta name="msvalidate.01" content="${process.env.VITE_BING_SITE_VERIFICATION}"`) ? ok('Bing verification tag present') : fail('Bing verification tag missing');
  }

  // 5. Pre-rendered content: crawlers must get the page without running JS
  const body = html.slice(html.indexOf('<div id="root">'));
  const h1s = body.match(/<h1[\s>][\s\S]*?<\/h1>/g) || [];
  h1s.length === 1 && h1s[0].includes('Shyam Rajendra Wasankar') ? ok('pre-rendered: exactly one <h1> with the full name') : fail(`expected one pre-rendered <h1> with the full name, found ${h1s.length}`);
  (body.match(/<h2[\s>]/g) || []).length >= 6 ? ok('pre-rendered: section headings present') : fail('pre-rendered section <h2> headings missing');
  /<img(?![^>]*\balt="[^"]+")[^>]*>/.test(body) ? fail('an <img> has no descriptive alt text') : ok('every <img> has alt text');
  /(Years Experience|Incidents Resolved)/.test(body) && !/>0(\.0)?<span[^>]*>\+/.test(body) ? ok('pre-rendered stats show real figures') : fail('pre-rendered stats show 0');
}

// 6. 404 page must not be indexed
if (fs.existsSync(path.join(dist, '404.html'))) {
  read('404.html').includes('<meta name="robots" content="noindex"') ? ok('404.html is noindex') : fail('404.html is indexable');
}

// 7. Sitemap and robots point at the real site
if (fs.existsSync(path.join(dist, 'sitemap.xml'))) read('sitemap.xml').includes(`<loc>${SITE}/</loc>`) ? ok('sitemap lists the home page') : fail('sitemap does not list the site URL');
if (fs.existsSync(path.join(dist, 'robots.txt'))) read('robots.txt').includes(`Sitemap: ${SITE}/sitemap.xml`) ? ok('robots.txt references the sitemap') : fail('robots.txt has no sitemap line');

// 8. Performance budget
const assets = path.join(dist, 'assets');
if (fs.existsSync(assets)) {
  const js = fs.readdirSync(assets).filter((f) => f.endsWith('.js')).map((f) => ({ f, kb: zlib.gzipSync(fs.readFileSync(path.join(assets, f))).length / 1024 })).sort((a, b) => b.kb - a.kb);
  const total = js.reduce((s, x) => s + x.kb, 0);
  console.log(`  · ${js.length} JS files, ${total.toFixed(1)} KB gzipped in total; largest ${js[0].f} ${js[0].kb.toFixed(1)} KB`);
  js[0].kb <= BUDGET_KB ? ok(`largest JS file within ${BUDGET_KB} KB budget`) : fail(`${js[0].f} is ${js[0].kb.toFixed(1)} KB gzipped (budget ${BUDGET_KB} KB)`);
}

// 9. No secrets in the public build
const SECRET_PATTERNS = [/SMTP_PASS/, /-----BEGIN [A-Z ]*PRIVATE KEY-----/, /\bgh[pousr]_[A-Za-z0-9]{30,}\b/, /\bAKIA[0-9A-Z]{16}\b/, /\bxox[baprs]-[A-Za-z0-9-]{10,}/];
const walk = (d) => fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(path.join(d, e.name)) : [path.join(d, e.name)]));
let leaks = 0;
for (const f of walk(dist).filter((f) => /\.(html|js|css|json|txt|xml|webmanifest)$/.test(f))) {
  const text = fs.readFileSync(f, 'utf8');
  for (const re of SECRET_PATTERNS) if (re.test(text)) { leaks++; fail(`possible secret (${re}) in ${path.relative(dist, f)}`); }
}
if (!leaks) ok('no secrets found in public files');

console.log(failures.length ? `\n${failures.length} check(s) failed.` : '\nAll build checks passed.');
process.exit(failures.length ? 1 : 0);
