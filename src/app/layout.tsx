import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';
import { Anek_Latin, IBM_Plex_Mono, IBM_Plex_Sans } from 'next/font/google';
import { SiteFooter } from '@/components/site-footer';
import { SiteHeader } from '@/components/site-header';
import { SITE_URL } from '@/lib/site';
import './globals.css';

/*
 * Anek Latin (Ek Type, Mumbai) sets headings, semi-condensed through its width axis; its Odia and
 * Devanagari siblings keep the same voice if the site is translated. IBM Plex Sans sets the text,
 * and also has a Devanagari version. Plex Mono appears only on printed paper in the drawings.
 * next/font downloads them at build time and serves them from this site: no request to Google.
 */
const anek = Anek_Latin({ subsets: ['latin'], axes: ['wdth'], variable: '--font-anek', display: 'swap' });
const plex = IBM_Plex_Sans({ subsets: ['latin'], weight: ['400', '500', '600'], variable: '--font-plex', display: 'swap' });
const plexMono = IBM_Plex_Mono({ subsets: ['latin'], weight: ['400', '500'], variable: '--font-plex-mono', display: 'swap' });

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'EatInsta POS IQ: billing for your store that works without internet',
    template: '%s | Eatinsta',
  },
  description:
    'EatInsta POS IQ is a billing app for restaurants, cafés and shops in India. Bills, KOTs and printing keep going with no internet, and your customers’ details reach Eatinsta only if you ask it to keep a copy of your shop.',
  applicationName: 'Eatinsta',
  openGraph: {
    type: 'website',
    siteName: 'Eatinsta',
    locale: 'en_IN',
    images: [{ url: '/share/eatinsta-pos-iq.jpg', width: 1200, height: 630, alt: 'EatInsta POS IQ' }],
  },
};

export const viewport: Viewport = {
  themeColor: '#ffffff',
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en-IN" className={`${anek.variable} ${plex.variable} ${plexMono.variable}`}>
      <body>
        <a href="#main" className="skip-link">
          Skip to the page
        </a>
        <SiteHeader />
        <main id="main">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
