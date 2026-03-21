import type { Metadata } from 'next';
import { Space_Grotesk, Playfair_Display } from 'next/font/google';
import './globals.css';

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-space-grotesk',
});

const playfair = Playfair_Display({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-playfair',
  style: ['normal', 'italic'],
});

export const metadata: Metadata = {
  title: 'Gaurang Joshi | Creative Developer',
  description: 'Portfolio of Gaurang Joshi, a Creative Developer specializing in scalable software and impactful IoT solutions.',
};

import ScrollRestoration from '@/components/ScrollRestoration';

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`dark ${spaceGrotesk.variable} ${playfair.variable}`}>
      <body className="antialiased w-full min-h-screen overflow-x-hidden bg-black text-white selection:bg-purple-500 selection:text-white font-sans">
        <ScrollRestoration />
        {children}
      </body>
    </html>
  );
}
