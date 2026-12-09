'use client';

import React from 'react';
import Link from 'next/link';
import { useStore } from '@/context/StoreContext';
import { PRODUCTS } from '@/data/products';
import ProductCard from '@/components/ProductCard';

export default function WishlistPage() {
  const { wishlist } = useStore();
  const items = PRODUCTS.filter((p) => wishlist.includes(p.handle));

  return (
    <>
      <div className="page-breadcrumb-banner">
        <h1>Wishlist</h1>
        <div className="breadcrumb-links">
          <Link href="/">Home</Link>
          <span>/</span>
          <span>Wishlist</span>
        </div>
      </div>

      <div className="collection-page-wrap">
        {items.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '40px 0' }}>
            <p style={{ marginBottom: 20 }}>Your wishlist is currently empty.</p>
            <Link href="/collections/all" className="btn-lamora-dark">
              Explore Jewelry
            </Link>
          </div>
        ) : (
          <div className="collection-products-grid">
            {items.map((product) => (
              <ProductCard key={product.handle} product={product} />
            ))}
          </div>
        )}
      </div>
    </>
  );
}
