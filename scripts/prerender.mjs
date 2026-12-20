import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const ROOT = process.cwd();
const DIST_DIR = path.join(ROOT, 'dist');
const SSR_DIR = path.join(ROOT, '.ssr-dist');
const SITE_URL = 'https://nithishlabs.github.io';

async function run() {
  const templatePath = path.join(DIST_DIR, 'index.html');
  if (!fs.existsSync(templatePath)) {
    throw new Error('dist/index.html not found. Run vite build first.');
  }
  const template = fs.readFileSync(templatePath, 'utf8');

  const ssrEntryPath = path.join(SSR_DIR, 'entry-server.js');
  const { render, ALL_ROUTES } = await import(pathToFileURL(ssrEntryPath).href);

  const today = new Date().toISOString().split('T')[0];

  for (const route of ALL_ROUTES) {
    const { html, head } = render(route);
    const pageHtml = template
      .replace('<!--app-head-->', head)
      .replace('<!--app-html-->', html);

    const outPath =
      route === '/'
        ? path.join(DIST_DIR, 'index.html')
        : path.join(DIST_DIR, route.replace(/^\//, ''), 'index.html');

    fs.mkdirSync(path.dirname(outPath), { recursive: true });
    fs.writeFileSync(outPath, pageHtml, 'utf8');
    console.log(`[prerender] ${route} -> ${path.relative(ROOT, outPath)}`);
  }

  // SPA fallback 404.html for GitHub Pages client-side routing
  const homeRender = render('/');
  const notFoundHtml = template
    .replace('<!--app-head-->', homeRender.head)
    .replace('<!--app-html-->', homeRender.html);
  fs.writeFileSync(path.join(DIST_DIR, '404.html'), notFoundHtml, 'utf8');
  console.log('[prerender] 404.html written');

  // Generate sitemap.xml
  const sitemapEntries = ALL_ROUTES.map((route) => {
    const loc = route === '/' ? `${SITE_URL}/` : `${SITE_URL}${route}`;
    const priority = route === '/' ? '1.0' : route.split('/').length === 2 ? '0.9' : '0.8';
    return `  <url>\n    <loc>${loc}</loc>\n    <lastmod>${today}</lastmod>\n    <changefreq>monthly</changefreq>\n    <priority>${priority}</priority>\n  </url>`;
  }).join('\n');

  const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${sitemapEntries}\n</urlset>\n`;
  fs.writeFileSync(path.join(DIST_DIR, 'sitemap.xml'), sitemapXml, 'utf8');
  fs.writeFileSync(path.join(ROOT, 'public', 'sitemap.xml'), sitemapXml, 'utf8');
  console.log('[prerender] sitemap.xml generated');

  // Clean up temporary SSR build directory
  fs.rmSync(SSR_DIR, { recursive: true, force: true });
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
