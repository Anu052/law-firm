import { useEffect } from 'react';
import { firmConfig } from '../config/firmConfig';

interface SeoHeadProps {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
  structuredData?: Record<string, unknown>;
}

function upsertMeta(selector: string, attrName: 'name' | 'property', attrValue: string, content: string) {
  let element = document.head.querySelector<HTMLMetaElement>(selector);
  if (!element) {
    element = document.createElement('meta');
    element.setAttribute(attrName, attrValue);
    document.head.appendChild(element);
  }
  element.setAttribute('content', content);
}

export function SeoHead({ title, description, path, keywords, structuredData }: SeoHeadProps) {
  useEffect(() => {
    const normalizedPath = path.startsWith('/') ? path : `/${path}`;
    const canonicalUrl = `${firmConfig.siteUrl.replace(/\/$/, '')}${normalizedPath}`;

    document.title = title;
    upsertMeta('meta[name="description"]', 'name', 'description', description);
    upsertMeta('meta[property="og:title"]', 'property', 'og:title', title);
    upsertMeta('meta[property="og:description"]', 'property', 'og:description', description);
    upsertMeta('meta[property="og:url"]', 'property', 'og:url', canonicalUrl);
    upsertMeta('meta[property="og:type"]', 'property', 'og:type', 'website');

    if (keywords && keywords.length > 0) {
      upsertMeta('meta[name="keywords"]', 'name', 'keywords', keywords.join(', '));
    }

    let canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    canonical.setAttribute('href', canonicalUrl);

    const scriptId = 'xtreme-law-jsonld';
    const existingScript = document.getElementById(scriptId);
    if (existingScript) {
      existingScript.remove();
    }

    const baseSchema = structuredData ?? {
      '@context': 'https://schema.org',
      '@type': 'LegalService',
      name: firmConfig.brandName,
      url: canonicalUrl,
      description,
      areaServed: ['Punjab', 'Haryana', 'Chandigarh'],
      serviceType: [
        'Civil & Property Law',
        'Criminal Law',
        'Family & Matrimonial Law',
        'Corporate & Business Law',
        'Consumer Law',
        'Legal Documentation',
        'Banking & Financial Matters',
        'Employment & Labour Law',
        'Motor Accident & Insurance',
      ],
    };

    const ldScript = document.createElement('script');
    ldScript.id = scriptId;
    ldScript.type = 'application/ld+json';
    ldScript.textContent = JSON.stringify(baseSchema);
    document.head.appendChild(ldScript);
  }, [title, description, path, keywords, structuredData]);

  return null;
}
