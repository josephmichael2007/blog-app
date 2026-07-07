import type { Metadata } from 'next';
import { Source_Serif_4, Inter } from 'next/font/google';
import './globals.css';
import Providers from './providers';
import Header from '@/components/Header';

const serif = Source_Serif_4({
  subsets: ['latin'],
  variable: '--font-serif',
  display: 'swap',
});

const sans = Inter({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
});

export const metadata: Metadata = {
  title: {
    default: 'The Marginalia — A Reading Blog',
    template: '%s | The Marginalia',
  },
  description:
    'A small blog built with Next.js, server-side rendering, and a mock API — essays and notes worth a second look.',
  metadataBase: new URL('http://localhost:3000'),
  openGraph: {
    title: 'The Marginalia',
    description: 'Essays and notes worth a second look.',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${serif.variable} ${sans.variable}`}>
      <body>
        <Providers>
          <Header />
          <main id="main-content">{children}</main>
        </Providers>
      </body>
    </html>
  );
}
