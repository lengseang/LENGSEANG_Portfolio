import type { Metadata } from 'next';
import { JetBrains_Mono, Manrope } from 'next/font/google';

import './globals.css';

// Body and headings: Manrope; labels and code: JetBrains Mono
const sans = Manrope({
  variable: '--font-manrope',
  subsets: ['latin'],
  display: 'swap',
});

const mono = JetBrains_Mono({
  variable: '--font-jetbrains',
  subsets: ['latin'],
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://www.lengseang.dev'),
  title: 'Khem Seangleng | Full-Stack Developer',
  description:
    'Khem Seangleng (Leng) is a full-stack developer in Phnom Penh, Cambodia, building web products with React, Next.js, Vue and NestJS. Creator of Deffier and TheCoAuthor.',
  openGraph: {
    title: 'Khem Seangleng | Full-Stack Developer',
    description: 'Full-stack developer in Phnom Penh. Creator of Deffier and TheCoAuthor.',
    url: 'https://www.lengseang.dev',
    images: ['/portfolio/khem-profile.jpg'],
  },
  icons: {
    icon: '/portfolio/khem-profile.jpg',
    shortcut: '/portfolio/khem-profile.jpg',
    apple: '/portfolio/khem-profile.jpg',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${sans.variable} ${mono.variable} scroll-smooth`} suppressHydrationWarning>
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  var t = localStorage.getItem('theme');
                  var isLight = t === 'light' || (!t && matchMedia('(prefers-color-scheme: light)').matches);
                  if (isLight) {
                    document.documentElement.classList.add('light');
                    document.documentElement.classList.remove('dark');
                  } else {
                    document.documentElement.classList.add('dark');
                    document.documentElement.classList.remove('light');
                  }
                } catch(e) {}
              })();
            `,
          }}
        />
      </head>
      <body suppressHydrationWarning className="relative min-h-screen">
        {children}
      </body>
    </html>
  );
}
