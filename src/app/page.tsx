import React from 'react';
import HeroSlideshow from '@/components/HeroSlideshow';
import PromoBanners from '@/components/PromoBanners';
import ProductTabs from '@/components/ProductTabs';
import SectionDivider from '@/components/SectionDivider';
import MarqueeTicker from '@/components/MarqueeTicker';
import LookbookSimple from '@/components/LookbookSimple';
import HolidayGiftGuide from '@/components/HolidayGiftGuide';
import HappyCustomers from '@/components/HappyCustomers';
import FromTheJournal from '@/components/FromTheJournal';
import InstagramShop from '@/components/InstagramShop';

type HomeSearchParams = Promise<{ home?: string | string[] }>;

const HOME_SECTION_ORDERS: Record<number, string[]> = {
  1: ['hero', 'promos', 'products', 'divider', 'marquee', 'lookbook', 'gifts', 'customers', 'journal', 'spacedDivider', 'instagram'],
  2: ['hero', 'products', 'promos', 'marquee', 'lookbook', 'gifts', 'customers', 'journal', 'instagram', 'spacedDivider'],
  3: ['hero', 'promos', 'marquee', 'products', 'gifts', 'lookbook', 'journal', 'customers', 'instagram', 'spacedDivider'],
  4: ['promos', 'hero', 'lookbook', 'products', 'divider', 'gifts', 'marquee', 'customers', 'journal', 'instagram', 'spacedDivider'],
  5: ['hero', 'lookbook', 'promos', 'gifts', 'products', 'marquee', 'journal', 'customers', 'instagram', 'spacedDivider'],
  6: ['promos', 'products', 'hero', 'lookbook', 'customers', 'marquee', 'gifts', 'journal', 'instagram', 'spacedDivider'],
  7: ['hero', 'marquee', 'promos', 'products', 'gifts', 'lookbook', 'customers', 'journal', 'divider', 'instagram', 'spacedDivider'],
  8: ['hero', 'promos', 'products', 'gifts', 'customers', 'lookbook', 'marquee', 'journal', 'instagram', 'divider', 'spacedDivider'],
};

export default async function HomePage({
  searchParams,
}: {
  searchParams: HomeSearchParams;
}) {
  const params = await searchParams;
  const requestedHome = Array.isArray(params.home) ? params.home[0] : params.home;
  const parsedHome = Number.parseInt(requestedHome ?? '1', 10);
  const home = Number.isInteger(parsedHome) && parsedHome >= 1 && parsedHome <= 8 ? parsedHome : 1;

  const sections: Record<string, React.ReactNode> = {
    hero: <HeroSlideshow />,
    promos: <PromoBanners />,
    products: <ProductTabs />,
    divider: <SectionDivider />,
    marquee: <MarqueeTicker />,
    lookbook: <LookbookSimple />,
    gifts: <HolidayGiftGuide />,
    customers: <HappyCustomers />,
    journal: <FromTheJournal />,
    spacedDivider: <SectionDivider spaced />,
    instagram: <InstagramShop />,
  };

  return (
    <main className={`home-page home-page--${home}`} data-home-variant={home}>
      {HOME_SECTION_ORDERS[home].map((section) => (
        <React.Fragment key={section}>{sections[section]}</React.Fragment>
      ))}
    </main>
  );
}
