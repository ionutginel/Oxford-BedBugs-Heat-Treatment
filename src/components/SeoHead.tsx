import { useEffect } from 'react';
import { getRouteMeta } from '../utils/seo';

interface SeoHeadProps {
  pathname: string;
}

function upsertMeta(selector: string, attrName: 'name' | 'property', attrValue: string, content: string) {
  let el = document.head.querySelector<HTMLMetaElement>(selector);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attrName, attrValue);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

export function SeoHead({ pathname }: SeoHeadProps) {
  useEffect(() => {
    const origin =
      typeof window !== 'undefined' ? window.location.origin : 'https://www.oxfordshirebedbugscontrol.co.uk';
    const meta = getRouteMeta(pathname, origin);

    document.title = meta.title;
    upsertMeta('meta[name="description"]', 'name', 'description', meta.description);
    upsertMeta('meta[name="keywords"]', 'name', 'keywords', meta.keywords);
    upsertMeta('meta[name="robots"]', 'name', 'robots', meta.robots);
    upsertMeta('meta[property="og:type"]', 'property', 'og:type', meta.ogType);
    upsertMeta('meta[property="og:title"]', 'property', 'og:title', meta.title);
    upsertMeta('meta[property="og:description"]', 'property', 'og:description', meta.description);
    if (meta.canonical) {
      upsertMeta('meta[property="og:url"]', 'property', 'og:url', meta.canonical);
    } else {
      document.head.querySelector('meta[property="og:url"]')?.remove();
    }
    upsertMeta('meta[property="og:image"]', 'property', 'og:image', meta.image);
    upsertMeta('meta[property="og:image:alt"]', 'property', 'og:image:alt', meta.imageAlt);
    upsertMeta('meta[name="twitter:title"]', 'name', 'twitter:title', meta.title);
    upsertMeta('meta[name="twitter:description"]', 'name', 'twitter:description', meta.description);
    upsertMeta('meta[name="twitter:image"]', 'name', 'twitter:image', meta.image);
    upsertMeta('meta[name="twitter:image:alt"]', 'name', 'twitter:image:alt', meta.imageAlt);

    const existingCanonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (meta.canonical) {
      let canonicalEl = existingCanonical;
      if (!canonicalEl) {
        canonicalEl = document.createElement('link');
        canonicalEl.setAttribute('rel', 'canonical');
        document.head.appendChild(canonicalEl);
      }
      canonicalEl.setAttribute('href', meta.canonical);
    } else {
      existingCanonical?.remove();
    }

    const existingDynamic = document.head.querySelectorAll('script[data-seo-jsonld="true"]');
    existingDynamic.forEach((node) => node.remove());

    for (const schema of meta.schemas) {
      const script = document.createElement('script');
      script.type = 'application/ld+json';
      script.setAttribute('data-seo-jsonld', 'true');
      script.textContent = JSON.stringify(schema);
      document.head.appendChild(script);
    }
  }, [pathname]);

  return null;
}
