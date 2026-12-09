import Link from 'next/link';
import { COLLECTIONS } from '@/data/collections';

export default function ShopCategoriesPage() {
  return (
    <>
      <header className="page-breadcrumb-banner">
        <h1>Shop by Category</h1>
        <nav className="breadcrumb-links" aria-label="Breadcrumb"><Link href="/">Home</Link><span>/</span><span>Shop</span></nav>
      </header>
      <main className="shop-category-page">
        <p className="shop-category-intro">Explore our collections and find the pieces that feel like you.</p>
        <section className="shop-category-grid" aria-label="Product categories">
          {COLLECTIONS.map((category) => (
            <Link href={`/collections/${category.handle}`} key={category.handle} className="shop-category-card">
              <img src={category.image} alt="" width={300} height={300} loading="lazy" decoding="async" />
              <span className="shop-category-card__shade" />
              <span className="shop-category-card__content"><strong>{category.title === 'Earings' ? 'Earrings' : category.title}</strong><small>{category.productsCount} pieces</small></span>
            </Link>
          ))}
        </section>
      </main>
    </>
  );
}
