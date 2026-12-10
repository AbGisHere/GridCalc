import type { Metadata, Viewport } from 'next';
import { Analytics } from '@vercel/analytics/next';
import './globals.css';
import { SITE_URL } from './site';

const title = 'GridCalc: a browser spreadsheet with its own formula engine';
const description = 'A virtualized spreadsheet with a custom formula parser, evaluator and dependency-aware recalculation.';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title,
  description,
  applicationName: 'GridCalc',
  authors: [{ name: 'Abhinav Gupta', url: 'https://abgupta.me' }],
  creator: 'Abhinav Gupta',
  alternates: { canonical: '/' },
  openGraph: { title, description, type: 'website', url: '/', siteName: 'GridCalc', locale: 'en_US' },
  twitter: { card: 'summary_large_image', title, description },
};

// Structured data for search engines; static, so no user input reaches the script tag.
const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'WebApplication',
  name: 'GridCalc',
  url: SITE_URL,
  description,
  applicationCategory: 'BusinessApplication',
  operatingSystem: 'Any',
  browserRequirements: 'Requires JavaScript.',
  isAccessibleForFree: true,
  offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
  author: { '@type': 'Person', name: 'Abhinav Gupta', url: 'https://abgupta.me' },
  creator: { '@type': 'Person', name: 'Abhinav Gupta', url: 'https://abgupta.me' },
};

export const viewport: Viewport = {
  viewportFit: 'cover',
  interactiveWidget: 'resizes-content',
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#ffffff' },
    { media: '(prefers-color-scheme: dark)', color: '#161716' },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    // public/theme.js sets data-theme on <html> before React hydrates.
    <html lang="en" suppressHydrationWarning>
      <head>
        <script src="/theme.js" />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }} />
      </head>
      <body>
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  );
}
