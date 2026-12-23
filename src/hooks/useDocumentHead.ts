import { useEffect } from 'react';

interface DocumentHeadOptions {
  title: string;
  description?: string;
  canonicalUrl?: string;
  ogImage?: string;
  ogType?: 'website' | 'article' | 'profile';
  schema?: object | object[];
  keywords?: string;
  author?: string;
  publishedTime?: string;
  modifiedTime?: string;
}

function setMeta(name: string, content: string, attr: 'name' | 'property' = 'name') {
  const selector = `meta[${attr}="${name}"]`;
  let el = document.querySelector(selector) as HTMLMetaElement | null;
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, name);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function setCanonical(url: string) {
  let el = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', 'canonical');
    document.head.appendChild(el);
  }
  el.setAttribute('href', url);
}

function setSchema(schema: object | object[]) {
  const existing = document.querySelector('script[data-schema="dynamic"]');
  if (existing) existing.remove();
  const script = document.createElement('script');
  script.type = 'application/ld+json';
  script.setAttribute('data-schema', 'dynamic');
  script.textContent = JSON.stringify(Array.isArray(schema) ? schema : schema);
  document.head.appendChild(script);
}

export function useDocumentHead({
  title,
  description = '',
  canonicalUrl,
  ogImage = 'https://www.jenial.fr/jenial-logo-v4.png',
  ogType = 'website',
  schema,
  keywords,
  author,
  publishedTime,
  modifiedTime,
}: DocumentHeadOptions) {
  useEffect(() => {
    const siteTitle = title.includes('JENIAL') ? title : `${title} | JENIAL`;
    document.title = siteTitle;

    setMeta('description', description);
    if (keywords) setMeta('keywords', keywords);
    if (author) setMeta('author', author);

    // Open Graph
    setMeta('og:title', siteTitle, 'property');
    setMeta('og:description', description, 'property');
    setMeta('og:type', ogType, 'property');
    setMeta('og:image', ogImage, 'property');
    setMeta('og:site_name', 'JENIAL', 'property');
    setMeta('og:locale', 'fr_FR', 'property');
    if (canonicalUrl) {
      setMeta('og:url', canonicalUrl, 'property');
      setMeta('twitter:url', canonicalUrl, 'name');
      setCanonical(canonicalUrl);
    }
    if (publishedTime) setMeta('article:published_time', publishedTime, 'property');
    if (modifiedTime) setMeta('article:modified_time', modifiedTime, 'property');

    // Twitter Card
    setMeta('twitter:card', 'summary_large_image', 'name');
    setMeta('twitter:title', siteTitle, 'name');
    setMeta('twitter:description', description, 'name');
    setMeta('twitter:image', ogImage, 'name');

    // JSON-LD Schema
    if (schema) setSchema(schema);

    return () => {
      // Clean up dynamic schema on unmount
      const s = document.querySelector('script[data-schema="dynamic"]');
      if (s) s.remove();
    };
  }, [title, description, canonicalUrl, ogImage, ogType, schema, keywords, author, publishedTime, modifiedTime]);
}
