import type { Metadata } from 'next';

/**
 * A page's metadata. A page's openGraph replaces the layout's whole openGraph, so the share
 * picture is named again here rather than lost.
 */
export function pageMetadata({ title, description, path }: { title: string; description: string; path: string }): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title,
      description,
      url: path,
      type: 'article',
      siteName: 'Eatinsta',
      locale: 'en_IN',
      images: [{ url: '/share/eatinsta-pos-iq.jpg', width: 1200, height: 630, alt: 'EatInsta POS IQ' }],
    },
  };
}
