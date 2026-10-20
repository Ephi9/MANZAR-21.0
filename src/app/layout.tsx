import type { Metadata, Viewport } from 'next';
import { Space_Grotesk, Inter, Saira_Stencil_One } from 'next/font/google';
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

const sairaStencil = Saira_Stencil_One({
  subsets: ['latin'],
  weight: ['400'],
  variable: '--font-stencil',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'MANZAR 21.0 | Institute of Chemical Technology, Mumbai',
  description: 'Where moments become memories. An immersive cultural festival platform.',
};

// Inline script to enforce desktop layout on mobile before first paint (eliminates layout shift)
const forceDesktopEarlyScript = `
(function() {
  try {
    var ua = navigator.userAgent || navigator.vendor || window.opera || '';
    var isMobileUA = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini|Mobile|mobile|CriOS|FxiOS/i.test(ua);
    var isIPadOS = navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1;
    var hasTouch = ('ontouchstart' in window) || (navigator.maxTouchPoints && navigator.maxTouchPoints > 0);
    var isSmallScreen = window.screen && (window.screen.width < 1024 || window.screen.height < 1024);
    var isMobile = isMobileUA || isIPadOS || (hasTouch && isSmallScreen);

    if (isMobile) {
      document.documentElement.classList.add('forced-desktop');
      var meta = document.querySelector('meta[name="viewport"]');
      if (!meta) {
        meta = document.createElement('meta');
        meta.name = 'viewport';
        document.head.appendChild(meta);
      }
      var screenW = window.screen.width || window.innerWidth || 390;
      var screenH = window.screen.height || window.innerHeight || 844;
      var currentW = window.orientation === 90 || window.orientation === -90 ? Math.max(screenW, screenH) : Math.min(screenW, screenH);
      var targetW = 1280;
      var scale = Math.min(1, Math.max(0.15, currentW / targetW));
      meta.setAttribute('content', 'width=' + targetW + ', initial-scale=' + scale.toFixed(4) + ', minimum-scale=0.2, maximum-scale=5, user-scalable=yes');
    }
  } catch (e) {}
})();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`dark ${spaceGrotesk.variable} ${inter.variable} ${sairaStencil.variable}`} suppressHydrationWarning>
      <head>
        <script
          id="force-desktop-mode"
          dangerouslySetInnerHTML={{ __html: forceDesktopEarlyScript }}
        />
      </head>
      <body className="antialiased min-h-screen bg-black text-white font-body selection:bg-indigo-500 selection:text-white relative">
        <ClientProviders>
          {children}
        </ClientProviders>
      </body>
    </html>
  );
}
