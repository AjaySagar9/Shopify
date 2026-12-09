import type { Metadata } from 'next';
import './globals.css';
import { StoreProvider } from '@/context/StoreContext';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import StoreOverlays from '@/components/StoreOverlays';
import { SITE_CONFIG } from '@/data/site';

export const metadata: Metadata = {
  title: SITE_CONFIG.name,
  description: SITE_CONFIG.description,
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
          <main className="main-content" role="main">
            {children}
          </main>
          <Footer />
          <StoreOverlays />
        </StoreProvider>
      </body>
    </html>
  );
}
