import { useEffect } from 'react';

export const SITE_URL = 'https://faizfauzan.space';
export const DEFAULT_TITLE = 'Muhammad Faiz Fauzan — Frontend Developer & UI/UX Designer';
export const DEFAULT_DESCRIPTION =
  'Official portfolio of Muhammad Faiz Fauzan (Faiz Fauzan), Computer Science student at Universitas Brawijaya specializing in Frontend Development (React, Next.js, TypeScript) and UI/UX Design.';
export const DEFAULT_IMAGE = `${SITE_URL}/tumnail.png`;

function upsertMeta(selector, attributes) {
  let element = document.head.querySelector(selector);
  if (!element) {
    element = document.createElement('meta');
    document.head.appendChild(element);
  }
  Object.entries(attributes).forEach(([key, value]) => {
    element.setAttribute(key, value);
  });
}

function upsertLink(rel, href) {
  let element = document.head.querySelector(`link[rel="${rel}"]`);
  if (!element) {
    element = document.createElement('link');
    element.setAttribute('rel', rel);
    document.head.appendChild(element);
  }
  element.setAttribute('href', href);
}

export function useSeo({
  title = DEFAULT_TITLE,
  description = DEFAULT_DESCRIPTION,
  path = '/',
  image = DEFAULT_IMAGE,
  type = 'website',
  robots = 'index, follow, max-image-preview:large',
  jsonLd = null,
} = {}) {
  const jsonLdString = jsonLd ? JSON.stringify(jsonLd) : '';

  useEffect(() => {
    const rawPath = path.startsWith('/') ? path : `/${path}`;
    const normalizedPath =
      rawPath.length > 1 ? rawPath.replace(/\/+$/, '') : rawPath;
    const canonicalUrl = `${SITE_URL}${normalizedPath}`;
    const resolvedImage = image?.startsWith('http')
      ? image
      : `${SITE_URL}${image?.startsWith('/') ? image : `/${image || 'tumnail.png'}`}`;

    document.title = title;

    upsertMeta('meta[name="description"]', { name: 'description', content: description });
    upsertMeta('meta[name="robots"]', { name: 'robots', content: robots });
    upsertLink('canonical', canonicalUrl);

    upsertMeta('meta[property="og:type"]', { property: 'og:type', content: type });
    upsertMeta('meta[property="og:url"]', { property: 'og:url', content: canonicalUrl });
    upsertMeta('meta[property="og:title"]', { property: 'og:title', content: title });
    upsertMeta('meta[property="og:description"]', {
      property: 'og:description',
      content: description,
    });
    upsertMeta('meta[property="og:image"]', { property: 'og:image', content: resolvedImage });

    upsertMeta('meta[name="twitter:title"]', { name: 'twitter:title', content: title });
    upsertMeta('meta[name="twitter:description"]', {
      name: 'twitter:description',
      content: description,
    });
    upsertMeta('meta[name="twitter:image"]', { name: 'twitter:image', content: resolvedImage });

    const scriptId = 'route-jsonld';
    const existingScript = document.getElementById(scriptId);

    if (jsonLdString) {
      const script = existingScript || document.createElement('script');
      script.id = scriptId;
      script.type = 'application/ld+json';
      script.textContent = jsonLdString;
      if (!existingScript) {
        document.head.appendChild(script);
      }
    } else if (existingScript) {
      existingScript.remove();
    }

    return () => {
      const activeScript = document.getElementById(scriptId);
      if (activeScript && jsonLdString) {
        activeScript.remove();
      }
    };
  }, [title, description, path, image, type, robots, jsonLdString]);
}

export default function Seo(props) {
  useSeo(props);
  return null;
}
