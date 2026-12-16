# SEO — Alamdipara Digital Village

Production domain (verified in Vercel, the only domain on the project):
`https://amader-alomthepara.vercel.app`

Primary language: Bengali (`bn-BD`). Target searches include আলমদীপাড়া,
আলমদীপাড়া গ্রাম, আলমদীপাড়া ডিজিটাল ভিলেজ, Alamdipara, and
Alamdipara Digital Village. Ranking position cannot be guaranteed; this setup
implements Google's documented technical best practices.

## How it works

This is a React + Vite SPA, so SEO metadata is handled in two layers that
share one source of truth, `src/seo/seoRoutes.js`:

1. **Build time** — `npm run build` runs Vite, then
   `scripts/prerender-meta.mjs`. For every static route it writes
   `dist/<route>/index.html` (the app shell with that route's own title,
   description, canonical, robots directive, Open Graph/Twitter tags, and
   JSON-LD in the initial HTML) and regenerates `dist/sitemap.xml` from the
   indexable routes.
2. **Runtime** — `src/seo/SeoManager.jsx` updates the same metadata on
   client-side navigation, including dynamic detail routes
   (`/agriculture/:id`, `/mosques/:id`, `/education/:id`, `/tournament/:id`,
   `/match/:id`), which get descriptive template titles and self-referencing
   canonicals. Query strings never create a separate canonical
   (e.g. `/organization?tab=guard` canonicalizes to `/organization`).

`vercel.json` sets `cleanUrls` and `trailingSlash: false` (trailing-slash
variants 308-redirect to the canonical path) and only rewrites dynamic detail
routes to `/index.html`. Static routes are served from their prerendered
shells, `robots.txt`/`sitemap.xml` are real files, and unknown URLs return a
real 404 instead of a soft-404 homepage shell. In-app, unknown routes render
the Bengali `NotFound` page.

Indexable: `/`, `/map`, `/agriculture`, `/sports`, `/education`, `/mosques`,
`/organization`, `/culture`, `/social`, `/emergency`, `/religious-events`,
`/weather`, plus dynamic detail pages.
Never indexed (`noindex` + `robots.txt` disallow): `/admin`, `/dashboard`,
`/profile`, `/tournament/:id/manage`, `/login`, `/register`,
`/forgot-password`, `/verify-email`. Authentication and role guards are
unchanged; `noindex` is not access control.

Structured data is limited to truthful `WebSite`, `WebPage`, and
`BreadcrumbList` JSON-LD. No ratings, addresses, or organization claims are
asserted.

### Adding a route

1. Add the route in `src/routes/AppRoutes.jsx`.
2. Add its metadata in `src/seo/seoRoutes.js` (indexable or not).
3. If it is a dynamic route, add a matching rewrite in `vercel.json`.
4. Rebuild — the shell and sitemap regenerate automatically.

### If a custom domain is added later

1. Add and verify the domain in Vercel; make it the production domain and
   redirect the `vercel.app` domain to it.
2. Change `SITE_URL` in `src/seo/seoRoutes.js`, the canonical/OG URLs and
   JSON-LD in `index.html`, and the `Sitemap:` line in `public/robots.txt`.
3. Rebuild and redeploy, then add the new domain property in Search Console
   and submit the sitemap again.

## Google Search Console — manual owner steps

These require the site owner's Google account; they cannot be done from the
codebase, and no indexing claim should be made until Search Console shows it.

1. Open https://search.google.com/search-console and add a property.
   - With only a `vercel.app` subdomain, use a **URL-prefix property** for
     `https://amader-alomthepara.vercel.app/` and verify with the HTML tag or
     HTML file method (the tag/file would be added to `index.html`/`public/`
     and deployed). DNS TXT domain verification needs a custom domain you
     control; if you add one, prefer a **Domain property** verified by the
     DNS TXT record Google provides.
2. In **Sitemaps**, submit `sitemap.xml`.
3. In **URL Inspection**, inspect the homepage, confirm the canonical Google
   selects matches `https://amader-alomthepara.vercel.app/`, then
   **Request Indexing**. Repeat for `/organization`, `/mosques`,
   `/agriculture`, and `/education`.
4. Check **Pages** (index coverage) for soft-404, duplicate-without-canonical,
   and blocked-by-robots reports; check **Core Web Vitals** and mobile
   usability reports after data accumulates.
5. Monitor **Performance**: impressions, clicks, CTR, average position, and
   the queries আলমদীপাড়া / Alamdipara. Expect data to lag by days.

## Google Analytics 4 (optional, not installed)

No measurement ID exists in the project, so no tracking was added. If the
owner creates a GA4 property, add its `G-…` ID via a `VITE_GA_MEASUREMENT_ID`
environment variable and load `gtag.js` once in `index.html`, sending a
page_view on route change from `SeoManager`. Search Console already covers
queries/impressions/clicks/position; GA4 adds on-site behaviour. Consider a
privacy notice before enabling analytics.

## Known remaining issues

- **Committed `.env`, `node_modules/`, and `dist/`**: a `.gitignore` now
  exists, but already-tracked files stay tracked until removed with
  `git rm -r --cached .env node_modules dist` in a dedicated commit. If `.env`
  contains real secrets, rotate them — removing the file does not unpublish
  history. (Firebase web config values are not secret by themselves; check
  what is actually in the file.)
- **Dynamic detail URLs are not in the sitemap** because they come from
  Firestore. They are crawlable via internal links. A future step is a
  build-time or scheduled sitemap generated from Firestore, or per-item
  titles from the loaded document data.
- **Content is still client-rendered.** Metadata is in the initial HTML, but
  page body content requires JavaScript. Full SSR/prerendering of body
  content would be the next step if indexing of body text proves weak in
  Search Console; it was not done here to avoid changing the architecture.
- One homepage category image was observed broken in the live audit
  (alt "সামাজিক অনুষ্ঠান"); its source is content-managed, so fix it in the
  admin/editable content rather than in code.
