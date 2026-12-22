import { defineConfig, loadEnv, createServer } from 'vite';
import react from '@vitejs/plugin-react';
import { execSync } from 'node:child_process';
import { createRequire } from 'node:module';
import fs from 'node:fs';
import path from 'node:path';

const require = createRequire(import.meta.url);

/**
 * When the content last changed: the last git commit's time as a full ISO 8601 date-time with timezone
 * (e.g. 2026-12-19T15:45:12+05:30). Google requires a date-time, not a bare date, for ProfilePage dateModified.
 * Falls back to the build time (UTC).
 */
function lastModified() {
  try {
    const iso = execSync('git log -1 --format=%cI', { cwd: __dirname, stdio: ['ignore', 'pipe', 'ignore'] }).toString().trim();
    if (/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}([+-]\d{2}:\d{2}|Z)$/.test(iso)) return iso;
  } catch { /* not a git checkout */ }
  return new Date().toISOString().replace(/\.\d{3}Z$/, 'Z');
}

/** Renders the real React app to static HTML, so crawlers and link previews get the full page without running JS. */
async function prerenderApp(base) {
  const React = require('react');
  const { prerenderToNodeStream } = require('react-dom/static');
  const vite = await createServer({
    root: __dirname,
    base,
    mode: 'production',
    configFile: false,
    plugins: [react()],
    logLevel: 'error',
    appType: 'custom',
    server: { middlewareMode: true, hmr: false, watch: null },
  });
  try {
    const { default: App } = await vite.ssrLoadModule('/src/App.jsx');
    const { prelude } = await prerenderToNodeStream(React.createElement(App));
    let html = '';
    for await (const chunk of prelude) html += chunk;
    return html;
  } finally {
    await vite.close();
  }
}

const notFoundPage = (base, siteName) => `<!doctype html>
<html lang="en-IN">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Page not found | ${siteName}</title>
    <meta name="robots" content="noindex" />
    <link rel="icon" type="image/svg+xml" href="${base}favicon.svg" />
    <style>
      body { margin: 0; min-height: 100vh; display: grid; place-items: center; background: #f7f7f4; color: #626c67; font: 17px/1.7 system-ui, sans-serif; }
      main { max-width: 34rem; padding: 2rem 1.5rem; text-align: center; }
      h1 { margin: 0 0 .5rem; color: #252b2b; font: 400 2.6rem/1.1 Georgia, serif; }
      a { display: inline-block; margin-top: 1.5rem; padding: .75rem 1.5rem; border-radius: 999px; background: #35463e; color: #f7f7f4; text-decoration: none; font-weight: 600; }
    </style>
  </head>
  <body>
    <main>
      <h1>Page not found</h1>
      <p>This page doesn't exist. The portfolio of ${siteName} is on the home page.</p>
      <a href="${base}">Go to the home page</a>
    </main>
  </body>
</html>
`;

/**
 * SEO + static-hosting helpers:
 *  - strips search-engine verification tags that have no code configured
 *  - preloads the fonts used above the fold
 *  - pre-renders the app into index.html
 *  - writes sitemap.xml, robots.txt and a noindex 404.html for the configured site URL
 */
function seo(env, base) {
  const site = (env.VITE_SITE_URL || 'http://localhost:5173').replace(/\/$/, '');
  const lastmod = lastModified();
  let isSsrBuild = false;
  return {
    name: 'portfolio-seo',
    configResolved(config) {
      isSsrBuild = Boolean(config.build.ssr);
    },
    transformIndexHtml(html, ctx) {
      let out = html.replaceAll('%BUILD_LASTMOD%', lastmod); // JSON-LD dateModified: full date-time
      if (!env.VITE_GOOGLE_SITE_VERIFICATION) out = out.replace(/\s*<meta name="google-site-verification"[^>]*>/, '');
      if (!env.VITE_BING_SITE_VERIFICATION) out = out.replace(/\s*<meta name="msvalidate.01"[^>]*>/, '');
      if (!env.VITE_GITHUB_URL) out = out.replace(/,\s*"%VITE_GITHUB_URL%"/, '');
      if (!ctx.bundle) return out;
      // Hero heading (serif + serif italic) and body text (Inter): fetch them in parallel with the CSS
      const fonts = Object.keys(ctx.bundle).filter((f) =>
        /(dm-serif-display-latin-400-(normal|italic)|inter-latin-wght-normal)-[\w-]+\.woff2$/.test(f));
      const tags = fonts.map((f) => ({ tag: 'link', attrs: { rel: 'preload', href: base + f, as: 'font', type: 'font/woff2', crossorigin: '' }, injectTo: 'head' }));
      return { html: out, tags };
    },
    async closeBundle() {
      if (isSsrBuild) return;
      const dist = path.resolve(__dirname, 'dist');
      const index = path.join(dist, 'index.html');
      if (!fs.existsSync(index)) return;

      const app = await prerenderApp(base);
      const html = fs.readFileSync(index, 'utf8');
      if (!html.includes('<div id="root"></div>')) throw new Error('prerender: <div id="root"></div> not found in index.html');
      fs.writeFileSync(index, html.replace('<div id="root"></div>', () => `<div id="root">${app}</div>`));

      fs.writeFileSync(
        path.join(dist, 'sitemap.xml'),
        `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n  <url><loc>${site}/</loc><lastmod>${lastmod.slice(0, 10)}</lastmod></url>\n</urlset>\n`,
      );
      fs.writeFileSync(path.join(dist, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${site}/sitemap.xml\n`);
      fs.writeFileSync(path.join(dist, '404.html'), notFoundPage(base, 'Shyam Rajendra Wasankar'));
      fs.writeFileSync(path.join(dist, '.nojekyll'), '');
    },
  };
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, __dirname, 'VITE_');
  const base = env.VITE_BASE || '/';
  return {
    base,
    plugins: [react(), seo(env, base)],
    server: {
      port: 5173,
      proxy: { '/api': { target: 'http://localhost:5050', changeOrigin: true } },
    },
    build: {
      target: 'es2020',
      rollupOptions: {
        output: {
          manualChunks: { react: ['react', 'react-dom'], motion: ['framer-motion'] },
        },
      },
    },
  };
});
