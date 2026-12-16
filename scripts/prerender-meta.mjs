// Build-time SEO prerender for the Vite SPA.
//
// For every static route in src/seo/seoRoutes.js this writes
// dist/<route>/index.html — the same app shell, but with that route's own
// title, description, canonical, robots, Open Graph/Twitter tags and JSON-LD
// in the initial HTML. Vercel serves those files directly; vercel.json only
// rewrites dynamic detail routes to /index.html, so unknown URLs return a
// real 404 instead of a soft-404 homepage shell.
//
// It also regenerates dist/sitemap.xml from the indexable static routes so
// the sitemap can never drift from the route metadata. Dynamic detail URLs
// are data-driven (Firestore) and intentionally excluded.

import { mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  SEO_ROUTES,
  SITE_URL,
  buildJsonLd,
  canonicalUrl,
} from '../src/seo/seoRoutes.js';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.join(root, 'dist');

const escapeHtml = (value) =>
  value
    .replaceAll('&', '&amp;')
    .replaceAll('"', '&quot;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;');

function replaceMeta(html, selectorPattern, replacement) {
  if (!selectorPattern.test(html)) {
    throw new Error(`prerender-meta: pattern not found in dist/index.html: ${selectorPattern}`);
  }
  return html.replace(selectorPattern, replacement);
}

function renderShell(template, seo) {
  const url = canonicalUrl(seo);
  const title = escapeHtml(seo.title);
  const description = escapeHtml(seo.description);
  const robots = seo.indexable ? 'index, follow' : 'noindex, nofollow';
  let html = template;

  html = replaceMeta(html, /<title>[\s\S]*?<\/title>/, `<title>${title}</title>`);
  html = replaceMeta(
    html,
    /<meta name="description" content="[^"]*" \/>/,
    `<meta name="description" content="${description}" />`
  );
  html = replaceMeta(
    html,
    /<meta name="robots" content="[^"]*" \/>/,
    `<meta name="robots" content="${robots}" />`
  );
  html = replaceMeta(
    html,
    /<link rel="canonical" href="[^"]*" \/>/,
    `<link rel="canonical" href="${url}" />`
  );
  for (const [property, content] of [
    ['og:title', title],
    ['og:description', description],
    ['og:url', url],
  ]) {
    html = replaceMeta(
      html,
      new RegExp(`<meta property="${property}" content="[^"]*" />`),
      `<meta property="${property}" content="${content}" />`
    );
  }
  for (const [name, content] of [
    ['twitter:title', title],
    ['twitter:description', description],
  ]) {
    html = replaceMeta(
      html,
      new RegExp(`<meta name="${name}" content="[^"]*" />`),
      `<meta name="${name}" content="${content}" />`
    );
  }
  html = replaceMeta(
    html,
    /<script type="application\/ld\+json" data-seo="page">[\s\S]*?<\/script>/,
    `<script type="application/ld+json" data-seo="page">${JSON.stringify(buildJsonLd(seo))}</script>`
  );
  return html;
}

function renderSitemap() {
  const urls = SEO_ROUTES.filter((route) => route.indexable).map(
    (route) => `  <url>\n    <loc>${canonicalUrl(route)}</loc>\n  </url>`
  );
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`;
}

const template = await readFile(path.join(dist, 'index.html'), 'utf8');

for (const seo of SEO_ROUTES) {
  const html = renderShell(template, seo);
  if (seo.path === '/') {
    await writeFile(path.join(dist, 'index.html'), html);
  } else {
    const dir = path.join(dist, seo.path.replace(/^\//, ''));
    await mkdir(dir, { recursive: true });
    await writeFile(path.join(dir, 'index.html'), html);
  }
}

await writeFile(path.join(dist, 'sitemap.xml'), renderSitemap());

console.log(
  `prerender-meta: wrote ${SEO_ROUTES.length} route shells and sitemap.xml (${SEO_ROUTES.filter((r) => r.indexable).length} indexable URLs, base ${SITE_URL})`
);
