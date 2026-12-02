import type { Metadata, Viewport } from 'next';
import { GeistSans } from 'geist/font/sans';
import Header from '@/components/Header';
import Providers from '@/components/Providers';

export const metadata: Metadata = {
  title: { default: 'Zeriff — Watch anime', template: '%s · Zeriff' },
  description: 'Discover trending anime and movies, powered by AniList and MyAnimeList.',
};

export const viewport: Viewport = {
  themeColor: '#000000',
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={GeistSans.variable}>
      <body>
        <Providers>
          <Header />
          {children}
        </Providers>
      </body>
    </html>
  );
}
