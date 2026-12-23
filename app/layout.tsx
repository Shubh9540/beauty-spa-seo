import type { Metadata } from 'next';
import type { CSSProperties } from 'react';
import rawData from '@/data/templates.json';
import type { BeautySpaTemplateData } from '@/types/templates.types';
import './globals.css';

export const metadata: Metadata = {
  title: 'AuraGlow Beauty & Spa — Relax, Rejuvenate & Rediscover Your Beauty',
  description:
    'Indulge in expert beauty treatments, therapeutic spa massages, facials, hair care, and holistic wellness therapies for a healthier, glowing you.',
  keywords: [
    'Beauty & Spa',
    'Facial Therapy',
    'Body Massage',
    'Hair Care & Styling',
    'Nail Care',
    'Aromatherapy',
    'Wellness Spa',
    'Skincare Salon',
  ],
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: 'AuraGlow Beauty & Spa — Relax, Rejuvenate & Rediscover Your Beauty',
    description:
      'Expert beauty treatments, therapeutic spa massages, and personalized wellness care in a calm, luxurious environment.',
    type: 'website',
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'AuraGlow Beauty & Spa — Relax, Rejuvenate & Rediscover Your Beauty',
    description:
      'Expert beauty treatments, therapeutic spa massages, and personalized wellness care in a calm, luxurious environment.',
  },
  icons: {
    icon: [{ url: '/icon.svg', type: 'image/svg+xml' }],
    shortcut: '/icon.svg',
    apple: '/icon.svg',
  },
};

function buildGoogleFontsUrl(bodyFont: string, displayFont: string): string {
  const body = encodeURIComponent(bodyFont);
  const display = encodeURIComponent(displayFont);
  if (bodyFont === displayFont) {
    return `https://fonts.googleapis.com/css2?family=${body}:wght@400;500;600;700;800&display=swap`;
  }
  return `https://fonts.googleapis.com/css2?family=${display}:wght@500;600;700;800&family=${body}:wght@400;500;600;700&display=swap`;
}

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const data = rawData as BeautySpaTemplateData;
  const bodyFont = data.common.theme.fontFamily;
  const displayFont = data.common.theme.displayFontFamily;
  const googleFontsHref = buildGoogleFontsUrl(bodyFont, displayFont);

  const fontStyle = {
    '--font-site': `'${bodyFont}', system-ui, sans-serif`,
    '--font-display-site': `'${displayFont}', system-ui, sans-serif`,
    fontFamily: `'${bodyFont}', system-ui, sans-serif`,
  } as CSSProperties;

  return (
    <html lang="en" className="scroll-smooth overflow-x-clip w-full relative">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link rel="stylesheet" href={googleFontsHref} />
      </head>
      <body
        style={fontStyle}
        className="antialiased overflow-x-clip w-full relative"
      >
        {children}
      </body>
    </html>
  );
}
