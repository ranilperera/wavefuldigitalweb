import type { Metadata, Viewport } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Waveful Digital Platforms — Building the next wave of digital platforms',
  description:
    'Waveful Digital Platforms builds digital platforms, marketplaces and AI-powered applications for modern businesses and communities. A business name of Onsys Pty Ltd.',
  openGraph: {
    title: 'Waveful Digital Platforms',
    description:
      'Digital platforms, marketplaces and AI-powered applications for modern businesses and communities.',
    type: 'website',
  },
  icons: { icon: '/waveful_logo_dark.png' },
};

export const viewport: Viewport = {
  themeColor: '#02111f',
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght,SOFT@9..144,300..900,0..100&family=Outfit:wght@300;400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
