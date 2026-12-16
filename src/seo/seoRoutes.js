// Single source of truth for SEO metadata.
//
// Used by:
// - SeoManager.jsx at runtime (client-side navigation)
// - scripts/prerender-meta.mjs at build time (per-route static HTML shells,
//   sitemap.xml)
//
// When a new public route is added to src/routes/AppRoutes.jsx, add it here
// too. Dynamic routes also need a matching rewrite in vercel.json.

export const SITE_URL = 'https://amader-alomthepara.vercel.app';
export const SITE_NAME = 'আলমদীপাড়া ডিজিটাল গ্রাম';
export const SITE_NAME_EN = 'Alamdipara Digital Village';
export const SITE_LOCALE = 'bn-BD';

const page = (path, title, description, breadcrumb) => ({
  path,
  title: `${title} | ${SITE_NAME}`,
  description,
  breadcrumb: breadcrumb || title,
  indexable: true,
});

const privatePage = (path, title) => ({
  path,
  title: `${title} | ${SITE_NAME}`,
  description: `${SITE_NAME} — ${title}।`,
  breadcrumb: title,
  indexable: false,
});

export const SEO_ROUTES = [
  {
    path: '/',
    title: `${SITE_NAME} | আলমদীপাড়া গ্রাম, বাংলাদেশ`,
    description:
      'আলমদীপাড়া ডিজিটাল গ্রাম (Alamdipara Digital Village) — আলমদীপাড়া গ্রামের কৃষি, শিক্ষা, মসজিদ, খেলাধুলা, আবহাওয়া, মানচিত্র ও সামাজিক সেবার তথ্য এক জায়গায়।',
    breadcrumb: 'হোম',
    indexable: true,
  },
  page(
    '/map',
    'আলমদীপাড়া ডিজিটাল মানচিত্র',
    'আলমদীপাড়া গ্রামের ডিজিটাল মানচিত্র — মসজিদ, সরকারি প্রাথমিক বিদ্যালয়, কৃষি মাঠ ও গুরুত্বপূর্ণ স্থানসমূহের অবস্থান দেখুন।',
    'ডিজিটাল ম্যাপ'
  ),
  page(
    '/agriculture',
    'কৃষি ও আবহাওয়া',
    'আলমদীপাড়া গ্রামের কৃষি সেবা — লাটিয়াকুড়ি, চড়ে বন্দ ও মাগুড়া বন্দ মাঠের ফসলের অবস্থা, সেচ, কৃষিযন্ত্রপাতি ও জমি লিজের তথ্য।',
    'কৃষি ও আবহাওয়া'
  ),
  page(
    '/sports',
    'খেলাধুলা ও টুর্নামেন্ট',
    'আলমদীপাড়া গ্রামের খেলাধুলা — ফুটবল ও ক্রিকেট টুর্নামেন্ট, টিম রেজিস্ট্রেশন, ফিক্সচার ও লাইভ স্কোরের তথ্য।',
    'খেলাধুলা'
  ),
  page(
    '/education',
    'শিক্ষা প্রতিষ্ঠানসমূহ',
    'আলমদীপাড়া শিক্ষা প্রতিষ্ঠানসমূহ — সরকারি প্রাথমিক বিদ্যালয়ের ভর্তি তথ্য, বই বিতরণ ও নোটিশ।',
    'শিক্ষা'
  ),
  page(
    '/mosques',
    'মসজিদসমূহ ও নামাজের সময়সূচি',
    'আলমদীপাড়া মসজিদসমূহ — বায়তুল নূর ও বায়তুল মামুর জামে মসজিদের নামাজের জামাত, জুম্মা ও ঈদের জামাতের সময়সূচি।',
    'মসজিদ'
  ),
  page(
    '/organization',
    'মাদকবিরোধী ও যুব উন্নয়ন সংঘ',
    'আলমদীপাড়া মাদকবিরোধী ও যুব উন্নয়ন সংঘ — মাদকমুক্ত সমাজ গঠন, ডিজিটাল প্রশিক্ষণ ও সাপ্তাহিক রাত্রিকালীন গ্রাম পাহারা কর্মসূচি।',
    'যুব সংঘ'
  ),
  page(
    '/culture',
    'সাংস্কৃতিক উৎসব ও অনুষ্ঠান',
    'আলমদীপাড়া গ্রামের সাংস্কৃতিক উৎসব ও অনুষ্ঠান — বৈশাখী মেলা, লোকজ গান, পিঠা উৎসব ও সাংস্কৃতিক সন্ধ্যার তথ্য।',
    'সংস্কৃতি'
  ),
  page(
    '/social',
    'সামাজিক কর্মকাণ্ড ও সেবাসমূহ',
    'আলমদীপাড়া গ্রামের সামাজিক কর্মকাণ্ড ও সেবাসমূহ — বৃক্ষরোপণ, সবুজায়ন ও সামাজিক কল্যাণমূলক উদ্যোগের তথ্য।',
    'সামাজিক সেবা'
  ),
  page(
    '/emergency',
    'জরুরি সভা ও গ্রাম সতর্কবার্তা',
    'আলমদীপাড়া গ্রামের জরুরি সভা, সতর্কবার্তা ও জরুরি নোটিশের সর্বশেষ তথ্য।',
    'জরুরি মিটিং'
  ),
  page(
    '/religious-events',
    'ওয়াজ মাহফিল ও ইসলামিক সভা',
    'আলমদীপাড়া গ্রামের ওয়াজ মাহফিল, ইসলামিক সভা ও ধর্মীয় অনুষ্ঠানের সময়সূচি ও তথ্য।',
    'ধর্মীয় অনুষ্ঠান'
  ),
  page(
    '/weather',
    'ডিজিটাল আবহাওয়া সেন্টার',
    'আলমদীপাড়া গ্রামের বর্তমান আবহাওয়া, ঘণ্টাভিত্তিক ও ৭ দিনের পূর্বাভাস এবং কৃষি আবহাওয়া নির্দেশিকা।',
    'আবহাওয়া'
  ),
  // Auth and authenticated pages: served, but never indexed.
  privatePage('/login', 'লগইন'),
  privatePage('/register', 'রেজিস্ট্রেশন'),
  privatePage('/forgot-password', 'পাসওয়ার্ড পুনরুদ্ধার'),
  privatePage('/verify-email', 'ইমেইল যাচাই'),
  privatePage('/profile', 'প্রোফাইল'),
  privatePage('/dashboard', 'ড্যাশবোর্ড'),
  privatePage('/admin', 'অ্যাডমিন'),
];

// Detail routes whose content comes from Firestore at runtime. They get a
// descriptive template title and a self-referencing canonical; they are not
// listed in sitemap.xml because their URLs are data-driven.
const DYNAMIC_ROUTES = [
  {
    pattern: /^\/agriculture\/[^/]+$/,
    title: `কৃষি মাঠের বিস্তারিত তথ্য | ${SITE_NAME}`,
    description:
      'আলমদীপাড়া গ্রামের কৃষি মাঠের ফসলের অবস্থা, সেচ ব্যবস্থা ও যন্ত্রপাতির বিস্তারিত তথ্য।',
    breadcrumb: 'কৃষি মাঠ',
    parent: '/agriculture',
    indexable: true,
  },
  {
    pattern: /^\/mosques\/[^/]+$/,
    title: `মসজিদের বিস্তারিত তথ্য | ${SITE_NAME}`,
    description:
      'আলমদীপাড়া গ্রামের মসজিদের নামাজের জামাত, ঈদের জামাতের সময়সূচি ও প্রয়োজনীয় দোয়ার তথ্য।',
    breadcrumb: 'মসজিদ',
    parent: '/mosques',
    indexable: true,
  },
  {
    pattern: /^\/education\/[^/]+$/,
    title: `শিক্ষা প্রতিষ্ঠানের বিস্তারিত তথ্য | ${SITE_NAME}`,
    description: 'আলমদীপাড়া গ্রামের শিক্ষা প্রতিষ্ঠানের বিস্তারিত তথ্য ও নোটিশ।',
    breadcrumb: 'শিক্ষা প্রতিষ্ঠান',
    parent: '/education',
    indexable: true,
  },
  {
    pattern: /^\/tournament\/[^/]+\/manage$/,
    title: `টুর্নামেন্ট ব্যবস্থাপনা | ${SITE_NAME}`,
    description: `${SITE_NAME} — টুর্নামেন্ট ব্যবস্থাপনা।`,
    breadcrumb: 'টুর্নামেন্ট ব্যবস্থাপনা',
    parent: '/sports',
    indexable: false,
  },
  {
    pattern: /^\/tournament\/[^/]+$/,
    title: `টুর্নামেন্টের বিস্তারিত তথ্য | ${SITE_NAME}`,
    description:
      'আলমদীপাড়া গ্রামের টুর্নামেন্টের ফিক্সচার, টিম ও ম্যাচের বিস্তারিত তথ্য।',
    breadcrumb: 'টুর্নামেন্ট',
    parent: '/sports',
    indexable: true,
  },
  {
    pattern: /^\/match\/[^/]+$/,
    title: `লাইভ ম্যাচ | ${SITE_NAME}`,
    description: 'আলমদীপাড়া গ্রামের ম্যাচের লাইভ স্কোর ও বিস্তারিত তথ্য।',
    breadcrumb: 'লাইভ ম্যাচ',
    parent: '/sports',
    indexable: true,
  },
];

export const NOT_FOUND_SEO = {
  path: null,
  title: `পৃষ্ঠাটি পাওয়া যায়নি | ${SITE_NAME}`,
  description: 'আপনি যে পৃষ্ঠাটি খুঁজছেন তা পাওয়া যায়নি।',
  breadcrumb: 'পাওয়া যায়নি',
  indexable: false,
};

const normalize = (pathname) => {
  if (!pathname || pathname === '/') return '/';
  return pathname.replace(/\/+$/, '') || '/';
};

// Resolve SEO metadata for a pathname. Query strings never create a separate
// canonical URL (e.g. /organization?tab=guard canonicalizes to /organization).
export function resolveSeo(pathname) {
  const path = normalize(pathname);
  const exact = SEO_ROUTES.find((route) => route.path === path);
  if (exact) return { ...exact, canonicalPath: exact.path };

  const dynamic = DYNAMIC_ROUTES.find((route) => route.pattern.test(path));
  if (dynamic) {
    const { pattern, ...rest } = dynamic;
    return { ...rest, path, canonicalPath: path };
  }

  return { ...NOT_FOUND_SEO, path, canonicalPath: path };
}

export function canonicalUrl(seo) {
  const canonicalPath = seo.canonicalPath || seo.path;
  return canonicalPath === '/' ? `${SITE_URL}/` : `${SITE_URL}${canonicalPath}`;
}

// Truthful structured data only: the website itself and the current page.
// No ratings, addresses, or organization details are asserted here.
export function buildJsonLd(seo) {
  const url = canonicalUrl(seo);
  const graph = [
    {
      '@type': 'WebSite',
      '@id': `${SITE_URL}/#website`,
      url: `${SITE_URL}/`,
      name: SITE_NAME,
      alternateName: SITE_NAME_EN,
      inLanguage: SITE_LOCALE,
    },
    {
      '@type': 'WebPage',
      '@id': `${url}#webpage`,
      url,
      name: seo.title,
      description: seo.description,
      inLanguage: SITE_LOCALE,
      isPartOf: { '@id': `${SITE_URL}/#website` },
    },
  ];

  if (seo.indexable && (seo.canonicalPath || seo.path) !== '/') {
    const items = [
      { '@type': 'ListItem', position: 1, name: 'হোম', item: `${SITE_URL}/` },
    ];
    if (seo.parent) {
      const parent = SEO_ROUTES.find((route) => route.path === seo.parent);
      if (parent) {
        items.push({
          '@type': 'ListItem',
          position: 2,
          name: parent.breadcrumb,
          item: `${SITE_URL}${parent.path}`,
        });
      }
    }
    items.push({
      '@type': 'ListItem',
      position: items.length + 1,
      name: seo.breadcrumb,
      item: url,
    });
    graph.push({ '@type': 'BreadcrumbList', itemListElement: items });
  }

  return { '@context': 'https://schema.org', '@graph': graph };
}
