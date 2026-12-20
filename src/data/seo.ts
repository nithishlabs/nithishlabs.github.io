import { SITE } from './profile';

export interface RouteMeta {
  path: string;
  title: string;
  description: string;
  type?: 'website' | 'article';
  jsonLd?: Record<string, unknown>[];
}

const personSchema = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: SITE.name,
  alternateName: 'nithishlabs',
  url: SITE.url,
  jobTitle: 'Senior Frontend Engineer',
  address: {
    '@type': 'PostalAddress',
    addressRegion: 'Tamil Nadu',
    addressCountry: 'IN',
  },
  email: `mailto:${SITE.email}`,
  sameAs: [
    SITE.github,
    'https://www.npmjs.com/package/@nithish_atum/atumui',
    'https://www.npmjs.com/package/atum-icons',
    'https://www.npmjs.com/package/atum-localization',
  ],
  knowsAbout: [
    'React',
    'TypeScript',
    'Three.js',
    'WebGL',
    'Design Systems',
    'Enterprise DMS',
    'Localization',
    'React Native',
  ],
};

export const ROUTE_META: Record<string, RouteMeta> = {
  '/': {
    path: '/',
    title: 'Nithishkumar Thiruselvam — Senior Frontend Engineer (React, TypeScript, WebGL)',
    description:
      'Scroll-driven 3D/WebGL portfolio of Nithishkumar Thiruselvam (nithishlabs). 4.5 yrs building enterprise React/TypeScript systems, published npm packages, and interactive WebGL experiences.',
    jsonLd: [personSchema],
  },
  '/projects': {
    path: '/projects',
    title: 'Projects — Enterprise DMS/ETL, ERP, Mobile & npm Libraries | nithishlabs',
    description:
      'Filterable index of 10 projects covering Contentverse Lite/DMS, CVInsight, XPERT ETL, WMS (Kubota/Escorts/TPI), Precot SFDA, Dealer Portal Pro, Barcode & QR ERP apps, and published Atum npm packages.',
    jsonLd: [personSchema],
  },
  '/projects/contentverse-dms': {
    path: '/projects/contentverse-dms',
    title: 'Contentverse Lite / DMS Case Study | Nithishkumar Thiruselvam',
    description:
      'Enterprise content management for Computhink. Migrated legacy Java/jQuery/JSP to React, TypeScript, Redux Toolkit, and TanStack Query with Syncfusion/LEADTOOLS viewers.',
    type: 'article',
    jsonLd: [
      {
        '@context': 'https://schema.org',
        '@type': 'CreativeWork',
        name: 'Contentverse Lite / DMS',
        author: { '@type': 'Person', name: SITE.name },
        url: `${SITE.url}/projects/contentverse-dms`,
      },
    ],
  },
  '/projects/cvinsight': {
    path: '/projects/cvinsight',
    title: 'CVInsight — LLM Document Intelligence Case Study | Nithishkumar Thiruselvam',
    description:
      'LLM-powered document intelligence platform for extraction, summarization, and interactive AI chat built with React, TypeScript, LLM, and SSE streaming.',
    type: 'article',
    jsonLd: [
      {
        '@context': 'https://schema.org',
        '@type': 'CreativeWork',
        name: 'CVInsight',
        author: { '@type': 'Person', name: SITE.name },
        url: `${SITE.url}/projects/cvinsight`,
      },
    ],
  },
  '/projects/xpert-etl': {
    path: '/projects/xpert-etl',
    title: 'XPERT ETL — Oracle-to-SAP Data Transfer Case Study | Nithishkumar Thiruselvam',
    description:
      'Standalone web application for one-click Oracle-to-SAP data transfers with staged validation, live SSE run logs, and diff inspection.',
    type: 'article',
    jsonLd: [
      {
        '@context': 'https://schema.org',
        '@type': 'CreativeWork',
        name: 'XPERT ETL',
        author: { '@type': 'Person', name: SITE.name },
        url: `${SITE.url}/projects/xpert-etl`,
      },
    ],
  },
  '/projects/wms-kubota-escorts-tpi': {
    path: '/projects/wms-kubota-escorts-tpi',
    title: 'WMS — Kubota / Escorts / TPI Case Study | Nithishkumar Thiruselvam',
    description:
      'Warehouse Management Systems integrated with Oracle ERP and SAP S4/HANA featuring real-time inventory, QR generation, and Bluetooth printing.',
    type: 'article',
    jsonLd: [
      {
        '@context': 'https://schema.org',
        '@type': 'CreativeWork',
        name: 'WMS — Kubota / Escorts / TPI',
        author: { '@type': 'Person', name: SITE.name },
        url: `${SITE.url}/projects/wms-kubota-escorts-tpi`,
      },
    ],
  },
  '/projects/precot-sfda': {
    path: '/projects/precot-sfda',
    title: 'Precot SFDA — Dynamic Schema-Driven Form Engine | Nithishkumar Thiruselvam',
    description:
      'Automated 699+ manual industrial forms using a dynamic schema-driven React, Redux Toolkit, and TypeScript form engine.',
    type: 'article',
    jsonLd: [
      {
        '@context': 'https://schema.org',
        '@type': 'CreativeWork',
        name: 'Precot SFDA',
        author: { '@type': 'Person', name: SITE.name },
        url: `${SITE.url}/projects/precot-sfda`,
      },
    ],
  },
  '/projects/dealer-portal-pro': {
    path: '/projects/dealer-portal-pro',
    title: 'Dealer Portal Pro — BGPPL Mobile Approvals | Nithishkumar Thiruselvam',
    description:
      'Mobile app for BGPPL streamlining multi-level purchase order and requisition approvals.',
    type: 'article',
    jsonLd: [
      {
        '@context': 'https://schema.org',
        '@type': 'CreativeWork',
        name: 'Dealer Portal Pro',
        author: { '@type': 'Person', name: SITE.name },
        url: `${SITE.url}/projects/dealer-portal-pro`,
      },
    ],
  },
  '/projects/barcode-qr-erp': {
    path: '/projects/barcode-qr-erp',
    title: 'Barcode & QR ERP Applications — DR Axion / Craftsman / TPI | Nithishkumar Thiruselvam',
    description:
      'Oracle ERP integrated barcode/QR printing and inventory apps for manufacturing clients (DR Axion, Craftsman, TPI).',
    type: 'article',
    jsonLd: [
      {
        '@context': 'https://schema.org',
        '@type': 'CreativeWork',
        name: 'Barcode & QR ERP Applications',
        author: { '@type': 'Person', name: SITE.name },
        url: `${SITE.url}/projects/barcode-qr-erp`,
      },
    ],
  },
  '/packages': {
    path: '/packages',
    title: 'Atum npm Ecosystem — AtumUI, atum-icons, atum-localization | nithishlabs',
    description:
      'Published npm packages by Nithishkumar Thiruselvam: AtumUI (@nithish_atum/atumui), atum-icons (850+ SVG components), and atum-localization. Source repositories are private.',
    jsonLd: [personSchema],
  },
  '/packages/atum-ui': {
    path: '/packages/atum-ui',
    title: 'AtumUI (@nithish_atum/atumui) — React Design System | nithishlabs',
    description:
      'Published npm React design system with layout primitives, form & feedback components. Source repo is private; public npm package and live showcase only.',
    jsonLd: [
      {
        '@context': 'https://schema.org',
        '@type': 'SoftwareApplication',
        name: 'AtumUI',
        applicationCategory: 'DeveloperApplication',
        operatingSystem: 'Cross-platform',
        url: `${SITE.url}/packages/atum-ui`,
        installUrl: 'https://www.npmjs.com/package/@nithish_atum/atumui',
        author: { '@type': 'Person', name: SITE.name },
      },
    ],
  },
  '/packages/atum-icons': {
    path: '/packages/atum-icons',
    title: 'atum-icons — 850+ SVG React Icons | nithishlabs',
    description:
      'Tree-shakeable SVG icon library across 6 variants (Linear, Outline, Bold, Bulk, Broken, Twotone) via Figma-to-React SVGO/SVGR pipeline. Live showcase on Netlify.',
    jsonLd: [
      {
        '@context': 'https://schema.org',
        '@type': 'SoftwareApplication',
        name: 'atum-icons',
        applicationCategory: 'DeveloperApplication',
        operatingSystem: 'Cross-platform',
        url: `${SITE.url}/packages/atum-icons`,
        installUrl: 'https://www.npmjs.com/package/atum-icons',
        author: { '@type': 'Person', name: SITE.name },
      },
    ],
  },
  '/packages/atum-localization': {
    path: '/packages/atum-localization',
    title: 'atum-localization — Zero-Dependency React i18n | nithishlabs',
    description:
      'Zero-dependency runtime React i18n npm package (useSyncExternalStore) + StringShift direction. Source repo is private; public npm package and live showcase only.',
    jsonLd: [
      {
        '@context': 'https://schema.org',
        '@type': 'SoftwareApplication',
        name: 'atum-localization',
        applicationCategory: 'DeveloperApplication',
        operatingSystem: 'Cross-platform',
        url: `${SITE.url}/packages/atum-localization`,
        installUrl: 'https://www.npmjs.com/package/atum-localization',
        author: { '@type': 'Person', name: SITE.name },
      },
    ],
  },
  '/freelance': {
    path: '/freelance',
    title: 'Freelance & Advisory — React, TypeScript & WebGL | nithishlabs',
    description:
      'Engagement models for React/TS architecture, UI rescue and bug-fixing, and interactive 3D/WebGL builds. Message first to confirm availability before calls.',
    jsonLd: [personSchema],
  },
  '/contact': {
    path: '/contact',
    title: 'Contact — Direct Mail Composer | Nithishkumar Thiruselvam',
    description:
      'Direct mailto composer and one-click email copy for job opportunities, freelance projects, 3D/WebGL builds, and React/TypeScript bug fixes.',
    jsonLd: [personSchema],
  },
};

export const ALL_ROUTES = Object.keys(ROUTE_META);

export function getRouteMeta(pathname: string): RouteMeta {
  const normalized = pathname !== '/' && pathname.endsWith('/') ? pathname.slice(0, -1) : pathname;
  return ROUTE_META[normalized] || ROUTE_META['/'];
}

export function buildHeadTags(meta: RouteMeta): string {
  const canonical = `${SITE.url}${meta.path === '/' ? '/' : meta.path}`;
  const ogType = meta.type || 'website';
  const tags = [
    `<title>${escapeHtml(meta.title)}</title>`,
    `<meta name="description" content="${escapeHtml(meta.description)}" />`,
    `<meta name="author" content="${escapeHtml(SITE.name)}" />`,
    `<meta name="robots" content="index, follow" />`,
    `<link rel="canonical" href="${canonical}" />`,
    `<meta property="og:title" content="${escapeHtml(meta.title)}" />`,
    `<meta property="og:description" content="${escapeHtml(meta.description)}" />`,
    `<meta property="og:type" content="${ogType}" />`,
    `<meta property="og:url" content="${canonical}" />`,
    `<meta property="og:site_name" content="${escapeHtml(SITE.shortName)}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${escapeHtml(meta.title)}" />`,
    `<meta name="twitter:description" content="${escapeHtml(meta.description)}" />`,
  ];

  if (meta.jsonLd && meta.jsonLd.length > 0) {
    for (const block of meta.jsonLd) {
      tags.push(`<script type="application/ld+json">${JSON.stringify(block)}</script>`);
    }
  }

  return tags.join('\n    ');
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}
