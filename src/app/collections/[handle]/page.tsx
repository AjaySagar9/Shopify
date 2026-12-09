'use client';

import React, { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { useParams, useSearchParams } from 'next/navigation';
import { PRODUCTS, PRODUCT_TABS } from '@/data/products';
import { COLLECTIONS, getCollectionByHandle } from '@/data/collections';
import ProductCard from '@/components/ProductCard';

const PAGE_SIZE = 12;
const COLORS = ['Black', 'Blue', 'Gold', 'Green', 'Multicolor'];
const SIZES = ['S', 'M', 'L', '4', '6', '8'];

export default function CollectionPage() {
  const params = useParams<{ handle: string }>();
  const searchParams = useSearchParams();
  const handle = params?.handle || 'all';
  const collection = handle === 'all' ? null : getCollectionByHandle(handle);
  const sortFromQuery = searchParams.get('sort');
  const querySort = sortFromQuery === 'newest' ? 'date-desc' : sortFromQuery === 'best-selling' ? 'best' : null;
  const [sortBy, setSortBy] = useState(querySort || 'title-asc');
  useEffect(() => {
    if (querySort) {
      setSortBy(querySort);
      setPage(1);
    }
  }, [querySort]);
  const pageTitle = collection?.title || (handle === 'all' ? (sortBy === 'date-desc' ? 'New Arrivals' : sortBy === 'best' ? 'Best Sellers' : 'Products') : 'Collection not found');
  const [page, setPage] = useState(1);
  const [availableOnly, setAvailableOnly] = useState(false);
  const [outOfStockOnly, setOutOfStockOnly] = useState(false);
  const [selectedColors, setSelectedColors] = useState<string[]>([]);
  const [selectedSizes, setSelectedSizes] = useState<string[]>([]);
  const [selectedVendors, setSelectedVendors] = useState<string[]>([]);
  const [maxPrice, setMaxPrice] = useState(80);

  const baseProducts = useMemo(() => {
    if (handle === 'all') return PRODUCTS;
    if (!collection) return [];
    return PRODUCTS.filter((product) => collection.productHandles.includes(product.handle));
  }, [collection, handle]);

  const vendors = useMemo(() => [...new Set(baseProducts.map((product) => product.vendor))].sort(), [baseProducts]);

  const filteredProducts = useMemo(() => baseProducts.filter((product) => {
    if (availableOnly && !product.variants.some((variant) => variant.available)) return false;
    if (outOfStockOnly && product.variants.some((variant) => variant.available)) return false;
    if (product.price > maxPrice) return false;
    if (selectedColors.length && !product.options.some((option) => option.name.toLowerCase() === 'color' && option.values.some((value) => selectedColors.includes(value)))) return false;
    if (selectedSizes.length && !product.options.some((option) => option.name.toLowerCase() === 'size' && option.values.some((value) => selectedSizes.includes(value)))) return false;
    if (selectedVendors.length && !selectedVendors.includes(product.vendor)) return false;
    return true;
  }), [baseProducts, availableOnly, outOfStockOnly, maxPrice, selectedColors, selectedSizes, selectedVendors]);

  const sortedProducts = useMemo(() => {
    let products = [...filteredProducts];
    if (sortBy === 'best') {
      const bestSellerHandles: readonly string[] = PRODUCT_TABS.find((tab) => tab.id === 'best-sellers')?.handles ?? [];
      const bestSellerRank = new Map(bestSellerHandles.map((productHandle, index) => [productHandle, index]));
      products = products
        .filter((product) => bestSellerRank.has(product.handle))
        .sort((a, b) => (bestSellerRank.get(a.handle) ?? Infinity) - (bestSellerRank.get(b.handle) ?? Infinity));
    }
    else if (sortBy === 'title-asc') products.sort((a, b) => a.title.localeCompare(b.title));
    else if (sortBy === 'title-desc') products.sort((a, b) => b.title.localeCompare(a.title));
    else if (sortBy === 'price-asc') products.sort((a, b) => a.price - b.price);
    else if (sortBy === 'price-desc') products.sort((a, b) => b.price - a.price);
    else if (sortBy === 'date-asc') products.reverse();
    // The local catalog is stored newest first, so date-desc preserves its source order.
    return products;
  }, [filteredProducts, sortBy]);

  const pageCount = Math.max(1, Math.ceil(sortedProducts.length / PAGE_SIZE));
  const visibleProducts = sortedProducts.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);
  const hasFilters = availableOnly || outOfStockOnly || selectedColors.length > 0 || selectedSizes.length > 0 || selectedVendors.length > 0 || maxPrice < 80;
  const toggleValue = (values: string[], value: string, setter: (values: string[]) => void) => {
    setter(values.includes(value) ? values.filter((entry) => entry !== value) : [...values, value]);
    setPage(1);
  };
  const clearFilters = () => {
    setAvailableOnly(false);
    setOutOfStockOnly(false);
    setSelectedColors([]);
    setSelectedSizes([]);
    setSelectedVendors([]);
    setMaxPrice(80);
    setPage(1);
  };

  return (
    <>
      <div className="page-breadcrumb-banner">
        <h1>{pageTitle}</h1>
        <div className="breadcrumb-links"><Link href="/">Home</Link><span>/</span><span>{pageTitle}</span></div>
      </div>

      <section className="collection-category-strip" aria-label="Shop by category">
        {COLLECTIONS.map((item) => (
          <Link href={`/collections/${item.handle}`} key={item.handle} className="collection-category-tile">
            <img src={item.image} alt="" width={300} height={300} loading="lazy" decoding="async" />
            <span>{item.title}</span>
          </Link>
        ))}
      </section>

      <div className="collection-promo-strip">
        <Link href="/collections/all" className="collection-promo-card">
          <img src="/media/banner-29.jpg" alt="" width={420} height={520} loading="lazy" />
          <span><strong>Style For Every Occasion</strong><small>From Casual to Formal, We’ve Got You Covered</small></span>
        </Link>
        <Link href="/collections/all" className="collection-promo-card">
          <img src="/media/banner-30.jpg" alt="" width={420} height={520} loading="lazy" />
          <span><strong>Get The Look You Want</strong><small>Shop Our Collection for Your Dream Wardrobe</small></span>
        </Link>
      </div>

      <div className="collection-parity-layout">
        <aside className="collection-facets" aria-label="Product filters">
          <section className="collection-facet">
            <h2>Categories</h2>
            <ul>{COLLECTIONS.map((item) => <li key={item.handle}><Link href={`/collections/${item.handle}`}>{item.title} <span>({item.productsCount})</span></Link></li>)}</ul>
          </section>
          <section className="collection-facet">
            <h2>Availability</h2>
            <label><input type="checkbox" checked={availableOnly} onChange={(e) => { setAvailableOnly(e.target.checked); setOutOfStockOnly(false); setPage(1); }} /> In stock <span>({baseProducts.filter((product) => product.variants.some((variant) => variant.available)).length})</span></label>
            <label><input type="checkbox" checked={outOfStockOnly} onChange={(e) => { setOutOfStockOnly(e.target.checked); setAvailableOnly(false); setPage(1); }} /> Out of stock <span>({baseProducts.filter((product) => product.variants.every((variant) => !variant.available)).length})</span></label>
          </section>
          <section className="collection-facet">
            <h2>Price</h2>
            <label className="price-filter-label">Up to ${maxPrice.toFixed(2)}</label>
            <input aria-label="Maximum price" type="range" min="0" max="80" value={maxPrice} onChange={(e) => { setMaxPrice(Number(e.target.value)); setPage(1); }} />
          </section>
          <section className="collection-facet">
            <h2>Color</h2>
            {COLORS.map((color) => <label key={color}><input type="checkbox" checked={selectedColors.includes(color)} onChange={() => toggleValue(selectedColors, color, setSelectedColors)} /> {color}</label>)}
          </section>
          <section className="collection-facet">
            <h2>Size</h2>
            {SIZES.map((size) => <label key={size}><input type="checkbox" checked={selectedSizes.includes(size)} onChange={() => toggleValue(selectedSizes, size, setSelectedSizes)} /> {size}</label>)}
          </section>
          <section className="collection-facet">
            <h2>Brand</h2>
            {vendors.map((vendor) => <label key={vendor}><input type="checkbox" checked={selectedVendors.includes(vendor)} onChange={() => toggleValue(selectedVendors, vendor, setSelectedVendors)} /> {vendor} <span>({baseProducts.filter((product) => product.vendor === vendor).length})</span></label>)}
          </section>
          <section className="collection-facet collection-featured-products">
            <h2>Feature Product</h2>
            {['vermeil-entwined-with-you', 'vermeil-endless-devotion', 'vermeil-depth-of-you'].map((handle) => {
              const product = PRODUCTS.find((item) => item.handle === handle);
              return product ? <Link href={`/products/${product.handle}`} key={product.handle}><img src={product.images[0]} alt="" width={800} height={1000} loading="lazy" /><span>{product.title}<small>${product.price.toFixed(2)}</small></span></Link> : null;
            })}
          </section>
        </aside>

        <main className="collection-main">
          <div className="collection-results-toolbar">
            <span>You’ve viewed {Math.min(page * PAGE_SIZE, sortedProducts.length)} of {sortedProducts.length} products</span>
            <label>Sort by
              <select aria-label="Sort products" value={sortBy} onChange={(e) => { setSortBy(e.target.value); setPage(1); }}>
                <option value="featured">Featured</option><option value="relevance">Most relevant</option><option value="best">Best selling</option><option value="title-asc">Alphabetically, A-Z</option><option value="title-desc">Alphabetically, Z-A</option><option value="price-asc">Price, low to high</option><option value="price-desc">Price, high to low</option><option value="date-asc">Date, old to new</option><option value="date-desc">Date, new to old</option>
              </select>
            </label>
          </div>
          {hasFilters && <button type="button" className="collection-clear-filters" onClick={clearFilters}>Clear all filters</button>}
          {visibleProducts.length ? <div className="collection-products-grid">{visibleProducts.map((product) => <ProductCard key={product.handle} product={product} />)}</div> : <div className="collection-empty-state"><h2>No products match these filters</h2><button type="button" className="btn-lamora-outline" onClick={clearFilters}>Clear filters</button></div>}
          {pageCount > 1 && <nav className="collection-pagination" aria-label="Collection pages"><button type="button" disabled={page === 1} onClick={() => setPage((current) => current - 1)}>‹ Previous</button>{Array.from({ length: pageCount }, (_, index) => <button type="button" key={index + 1} className={page === index + 1 ? 'active' : ''} aria-current={page === index + 1 ? 'page' : undefined} onClick={() => setPage(index + 1)}>{index + 1}</button>)}<button type="button" disabled={page === pageCount} onClick={() => setPage((current) => current + 1)}>Next ›</button></nav>}
        </main>
      </div>
    </>
  );
}
