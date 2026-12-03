import type { Metadata } from 'next';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import './globals.css';
import './studio.css';

export const metadata: Metadata = {
  title: { default: 'Gaurang Joshi | Forward Deployed Engineer', template: '%s | Gaurang Joshi' },
  description: 'Gaurang Joshi, Forward Deployed Engineer in Pune. Explore projects in interface design, software and embedded systems.',
};

const restoreTheme = "try { if (localStorage.getItem('portfolio-theme') === 'dark') document.documentElement.dataset.theme = 'dark' } catch {}";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head><script dangerouslySetInnerHTML={{ __html: restoreTheme }} /></head>
      <body>
        <a className="skip" href="#content">Skip to content</a>
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
