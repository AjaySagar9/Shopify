import type { Metadata } from 'next';
import './globals.css';
import { StoreProvider } from '@/context/StoreContext';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import StoreOverlays from '@/components/StoreOverlays';
import SmoothScroll from '@/components/SmoothScroll';
import { SITE_CONFIG } from '@/data/site';

export const metadata: Metadata = {
  title: SITE_CONFIG.name,
  description: SITE_CONFIG.description,
  icons: { icon: '/favicon.ico' },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <StoreProvider>
          <Header />
          <SmoothScroll>
            <main className="main-content" role="main">
              {children}
            </main>
            <Footer />
          </SmoothScroll>
          <StoreOverlays />
        </StoreProvider>
      </body>
    </html>
  );
}
