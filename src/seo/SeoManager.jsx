import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import {
  SITE_LOCALE,
  SITE_NAME,
  buildJsonLd,
  canonicalUrl,
  resolveSeo,
} from './seoRoutes';

function setMeta(selector, attributes) {
  let element = document.head.querySelector(selector);
  if (!element) {
    element = document.createElement('meta');
    document.head.appendChild(element);
  }
  Object.entries(attributes).forEach(([name, value]) => {
    element.setAttribute(name, value);
  });
}

function setCanonical(href) {
  let element = document.head.querySelector('link[rel="canonical"]');
  if (!element) {
    element = document.createElement('link');
    element.setAttribute('rel', 'canonical');
    document.head.appendChild(element);
  }
  element.setAttribute('href', href);
}

function setJsonLd(seo) {
  let element = document.head.querySelector(
    'script[type="application/ld+json"][data-seo="page"]'
  );
  if (!element) {
    element = document.createElement('script');
    element.setAttribute('type', 'application/ld+json');
    element.setAttribute('data-seo', 'page');
    document.head.appendChild(element);
  }
  element.textContent = JSON.stringify(buildJsonLd(seo));
}

// Keeps document metadata in sync with the current route during client-side
// navigation. The build-time prerender script writes the same values into
// each route's static HTML shell for crawlers that read the initial HTML.
export const SeoManager = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    const seo = resolveSeo(pathname);
    const url = canonicalUrl(seo);

    document.documentElement.lang = SITE_LOCALE;
    document.title = seo.title;
    setMeta('meta[name="description"]', {
      name: 'description',
      content: seo.description,
    });
    setMeta('meta[name="robots"]', {
      name: 'robots',
      content: seo.indexable
        ? 'index, follow'
        : 'noindex, nofollow',
    });
    setCanonical(url);

    setMeta('meta[property="og:type"]', { property: 'og:type', content: 'website' });
    setMeta('meta[property="og:site_name"]', {
      property: 'og:site_name',
      content: SITE_NAME,
    });
    setMeta('meta[property="og:locale"]', {
      property: 'og:locale',
      content: 'bn_BD',
    });
    setMeta('meta[property="og:title"]', {
      property: 'og:title',
      content: seo.title,
    });
    setMeta('meta[property="og:description"]', {
      property: 'og:description',
      content: seo.description,
    });
    setMeta('meta[property="og:url"]', { property: 'og:url', content: url });

    setMeta('meta[name="twitter:card"]', {
      name: 'twitter:card',
      content: 'summary',
    });
    setMeta('meta[name="twitter:title"]', {
      name: 'twitter:title',
      content: seo.title,
    });
    setMeta('meta[name="twitter:description"]', {
      name: 'twitter:description',
      content: seo.description,
    });

    setJsonLd(seo);
  }, [pathname]);

  return null;
};
