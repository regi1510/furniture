import type { Metadata } from 'next';
import { JetBrains_Mono } from 'next/font/google';
import './globals.css';

const jetbrains = JetBrains_Mono({ subsets: ['latin'], variable: '--font-data' });

export const metadata: Metadata = {
  title: 'TERRA NOVA LANDSCAPING | Premium Outdoor Living Spaces',
  description: 'Terra Nova creates extraordinary outdoor environments. From lush gardens to modern hardscapes, we transform landscapes into living art. Award-winning design and sustainable solutions.',
  keywords: ['landscaping', 'garden design', 'outdoor living', 'hardscape', 'sustainable landscaping', 'Terra Nova', 'premium landscaping', 'landscape architecture'],
  authors: [{ name: 'Terra Nova Landscaping' }],
  metadataBase: new URL('https://terranovalandscaping.com'),
  alternates: {
    canonical: '/',
    languages: {
      'en-US': '/',
    },
  },
  openGraph: {
    title: 'TERRA NOVA LANDSCAPING | Where Nature Meets Design',
    description: 'Award-winning landscape architects crafting extraordinary outdoor environments. Transform your space into living art.',
    url: 'https://terranovalandscaping.com',
    siteName: 'Terra Nova Landscaping',
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'TERRA NOVA LANDSCAPING | Premium Outdoor Design',
    description: 'Experience landscape architecture at its finest. Gardens, hardscapes, and sustainable outdoor living.',
  },
  icons: {
    icon: '/favicon.ico',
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
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${jetbrains.variable}`}>
      <head>
        <meta name="geo.region" content="US-CA" />
        <meta name="geo.placename" content="San Francisco" />
        <meta name="geo.position" content="37.7749;-122.4194" />
        <meta name="ICBM" content="37.7749, -122.4194" />
      </head>
      <body className="font-sans bg-[#0D0D12] text-[#FAF8F5] antialiased selection:bg-[#C9A84C]/30 selection:text-[#FAF8F5]" suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
