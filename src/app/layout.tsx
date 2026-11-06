import type { Metadata, Viewport } from 'next';
import { Space_Grotesk, Inter, Saira_Stencil, Anton, Syne } from 'next/font/google';
import './globals.css';
import { ClientProviders } from '@/components/providers/ClientProviders';

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  themeColor: '#000000',
};

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-heading',
  display: 'swap',
});

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-body',
  display: 'swap',
});

const sairaStencil = Saira_Stencil({
  subsets: ['latin'],
  weight: ['400'],
  variable: '--font-stencil',
  display: 'swap',
  adjustFontFallback: false,
});

const anton = Anton({
  subsets: ['latin'],
  weight: ['400'],
  variable: '--font-anton',
  display: 'swap',
});

const syne = Syne({
  subsets: ['latin'],
  weight: ['800'],
  variable: '--font-syne',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'MANZAR 21.0 | Institute of Chemical Technology, Mumbai',
  description: 'Where moments become memories. An immersive cultural festival platform.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`dark ${spaceGrotesk.variable} ${inter.variable} ${sairaStencil.variable} ${anton.variable} ${syne.variable}`}
      suppressHydrationWarning
    >
      <body className="antialiased min-h-screen bg-black text-white font-body selection:bg-indigo-500 selection:text-white relative">
        <ClientProviders>
          {children}
        </ClientProviders>
      </body>
    </html>
  );
}
