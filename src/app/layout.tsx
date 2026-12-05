import type { Metadata, Viewport } from 'next';
import Script from 'next/script';
import { Cormorant_Garamond, Manrope } from 'next/font/google';
import '@/styles/globals.css';
import ClientLayout from '@/components/ClientLayout';
import JsonLd from '@/components/JsonLd';
import { HOTEL_INFO } from '@/data/hotelInfo';
import { SITE_URL } from '@/lib/seo/canonical';

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  style: ['normal', 'italic'],
  display: 'swap',
  variable: '--font-cormorant',
});

const manrope = Manrope({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  display: 'swap',
  variable: '--font-manrope',
});

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  viewportFit: 'cover',
  themeColor: '#142A25',
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  manifest: '/manifest.json',
  appleWebApp: {
    capable: true,
    statusBarStyle: 'black-translucent',
    title: 'The Aurum',
  },
  title: {
    default: `${HOTEL_INFO.fullName} | Luxury Hotel in Srinagar`,
    template: `%s | ${HOTEL_INFO.brand}`,
  },
  description:
    'Experience refined luxury in close proximity to Dal Lake Boulevard Road, Srinagar. The Aurum Luxury Collection offers handcrafted wooden cottages, panoramic Dal View chalets, dining, and warm Kashmir hospitality.',
  keywords: [
    'Luxury hotel in Srinagar',
    'Hotel 10 minutes’ drive from Dal Lake Srinagar',
    'Luxury stay in Kashmir',
    'Dal View Chalet Srinagar',
    'Premium accommodation in Srinagar',
    'The Aurum Luxury Collection',
    'Stay Pattern Kashmir',
    'Srinagar boutique chalets',
  ],
  authors: [{ name: HOTEL_INFO.fullName }],
  creator: 'Stay Pattern',
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: SITE_URL,
    title: `${HOTEL_INFO.fullName} | Luxury Hotel in Srinagar`,
    description:
      'Discover an exceptional stay in close proximity to Dal Lake Boulevard Road. Handcrafted cottages, panoramic Dal Lake views, and refined Kashmiri hospitality.',
    siteName: HOTEL_INFO.fullName,
    images: [
      {
        url: `${SITE_URL}/images/hero/aurum-luxury-collection-dal-lake-srinagar.webp`,
        width: 1200,
        height: 630,
        alt: 'The Aurum Luxury Collection property nestled 10 minutes’ drive from Dal Lake Srinagar',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: `${HOTEL_INFO.fullName} | Luxury Hotel in Srinagar`,
    description:
      'Discover an exceptional stay in close proximity to Dal Lake Boulevard Road. Handcrafted cottages, panoramic Dal Lake views, and refined Kashmiri hospitality.',
    images: [
      `${SITE_URL}/images/hero/aurum-luxury-collection-dal-lake-srinagar.webp`,
    ],
  },
  alternates: {
    canonical: SITE_URL,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  verification: {
    google:
      process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION ||
      '_6sLkhoUeF08gXueMX9GC4K1cjbpkXqZhgqrqcmlc1s',
    other: {
      'msvalidate.01': process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION || '',
    },
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${cormorant.variable} ${manrope.variable}`}>
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <meta name="mobile-web-app-capable" content="yes" />
      </head>
      <body>
        {/* Google Tag Manager (Non-blocking afterInteractive) */}
        <Script
          id="gtm-script"
          src="https://www.googletagmanager.com/gtm.js?id=GTM-NDHBPXPP"
          strategy="afterInteractive"
        />
        <Script id="gtm-init" strategy="afterInteractive">
          {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());`}
        </Script>

        {/* Core Global Structured Data */}
        <JsonLd type="Hotel" />
        <JsonLd type="WebSite" />
        <JsonLd type="Organization" />
        <ClientLayout>{children}</ClientLayout>
      </body>
    </html>
  );
}
