import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { getRouteMeta } from '@/data/seo';
import { SITE } from '@/data/profile';

function setMeta(selector: string, attr: string, value: string) {
  let el = document.head.querySelector(selector);
  if (!el) {
    el = document.createElement('meta');
    if (selector.includes('property=')) {
      const m = selector.match(/property="([^"]+)"/);
      if (m) el.setAttribute('property', m[1]);
    } else if (selector.includes('name=')) {
      const m = selector.match(/name="([^"]+)"/);
      if (m) el.setAttribute('name', m[1]);
    }
    document.head.appendChild(el);
  }
  el.setAttribute(attr, value);
}

export function SeoHead() {
  const { pathname } = useLocation();

  useEffect(() => {
    const meta = getRouteMeta(pathname);
    const canonicalUrl = `${SITE.url}${meta.path === '/' ? '/' : meta.path}`;

    document.title = meta.title;
    setMeta('meta[name="description"]', 'content', meta.description);
    setMeta('meta[property="og:title"]', 'content', meta.title);
    setMeta('meta[property="og:description"]', 'content', meta.description);
    setMeta('meta[property="og:url"]', 'content', canonicalUrl);
    setMeta('meta[property="og:type"]', 'content', meta.type || 'website');
    setMeta('meta[name="twitter:title"]', 'content', meta.title);
    setMeta('meta[name="twitter:description"]', 'content', meta.description);

    let canonical = document.head.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    canonical.setAttribute('href', canonicalUrl);

    // Replace dynamic JSON-LD blocks
    document.head.querySelectorAll('script[type="application/ld+json"]').forEach((n) => n.remove());
    if (meta.jsonLd) {
      for (const block of meta.jsonLd) {
        const script = document.createElement('script');
        script.type = 'application/ld+json';
        script.textContent = JSON.stringify(block);
        document.head.appendChild(script);
      }
    }
  }, [pathname]);

  return null;
}
