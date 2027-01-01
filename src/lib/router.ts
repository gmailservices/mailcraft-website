import { useEffect } from 'react';

export interface SeoMeta {
  title: string;
  description: string;
  path: string;
}

export const ROUTES = {
  home: '/',
  about: '/about',
  businessGmail: '/services/business-gmail-setup',
  googleWorkspace: '/services/google-workspace-services',
  customDomain: '/services/custom-domain-email-setup',
  emailMigration: '/services/email-migration',
  dnsAuth: '/services/spf-dkim-dmarc-setup',
  emailSecurity: '/services/email-security',
  emailDeliverability: '/services/email-deliverability-support',
  pricing: '/pricing',
  faq: '/faq',
  contact: '/contact',
  privacy: '/privacy-policy',
  terms: '/terms-and-conditions',
} as const;

export const normalizePath = (rawPath: string): string => {
  if (!rawPath || rawPath === '/') return '/';
  const clean = rawPath.split('?')[0].split('#')[0].replace(/\/+$/, '');
  return clean || '/';
};

export const usePageSeo = ({ title, description, path }: SeoMeta) => {
  useEffect(() => {
    document.title = title;

    const updateMeta = (selector: string, attribute: string, value: string) => {
      let element = document.querySelector(selector);
      if (!element) {
        element = document.createElement('meta');
        if (selector.includes('property=')) {
          const propMatch = selector.match(/property="([^"]+)"/);
          if (propMatch) element.setAttribute('property', propMatch[1]);
        } else {
          const nameMatch = selector.match(/name="([^"]+)"/);
          if (nameMatch) element.setAttribute('name', nameMatch[1]);
        }
        document.head.appendChild(element);
      }
      element.setAttribute(attribute, value);
    };

    updateMeta('meta[name="description"]', 'content', description);
    updateMeta('meta[property="og:title"]', 'content', title);
    updateMeta('meta[property="og:description"]', 'content', description);
    updateMeta('meta[name="twitter:title"]', 'content', title);
    updateMeta('meta[name="twitter:description"]', 'content', description);

    const canonicalUrl = `${window.location.origin}${path}`;
    updateMeta('meta[property="og:url"]', 'content', canonicalUrl);

    let canonical = document.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    canonical.setAttribute('href', canonicalUrl);
  }, [title, description, path]);
};
