'use client';

import React, { useState } from 'react';
import { PRODUCT_TABS, getProductsByHandles } from '@/data/products';
import ProductCard from './ProductCard';

export default function ProductTabs() {
  const [activeTabId, setActiveTabId] = useState<string>(PRODUCT_TABS[0].id);
  const [startIdx, setStartIdx] = useState(0);

  const activeTab =
    PRODUCT_TABS.find((t) => t.id === activeTabId) || PRODUCT_TABS[0];
  const products = getProductsByHandles(activeTab.handles);

  // Show 4 products per page in the carousel window while allowing arrow cycling over all 5
  const visibleCount = 4;
  const displayedProducts =
    products.length <= visibleCount
      ? products
      : Array.from({ length: visibleCount }, (_, i) => {
          return products[(startIdx + i) % products.length];
        });

  const handleTabChange = (tabId: string) => {
    setActiveTabId(tabId);
    setStartIdx(0);
  };

  return (
    <section className="wpbingo-section wpbingo-section--product-tabs product-tabs overflow-hidden">
      <div className="bwp-container" style={{ maxWidth: '1790px' }}>
        <div className="wpbingo-section__inner">
          <div className="wpbingo-section__content">
            <div className="product-tabs__nav">
              <ul className="nav" role="tablist">
                {PRODUCT_TABS.map((tab) => {
                  const isActive = tab.id === activeTabId;
                  return (
                    <li key={tab.id} className="nav-item product-tabs__nav-item">
                      <button
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        className={`product-tabs__nav-link ${
                          isActive ? 'active' : ''
                        }`}
                        onClick={() => handleTabChange(tab.id)}
                      >
                        {tab.label}
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>

            <div className="product-tabs__grid-wrap">
              <div className="product-tabs__grid">
                {displayedProducts.map((product) => (
                  <ProductCard key={`${activeTabId}-${product.handle}`} product={product} />
                ))}
              </div>

              {products.length > visibleCount && (
                <>
                  <button
                    type="button"
                    aria-label="Previous products"
                    className="carousel-nav-btn carousel-nav-btn--prev"
                    onClick={() =>
                      setStartIdx(
                        (prev) => (prev - 1 + products.length) % products.length
                      )
                    }
                  >
                    <i className="icon-arrow-left" />
                  </button>
                  <button
                    type="button"
                    aria-label="Next products"
                    className="carousel-nav-btn carousel-nav-btn--next"
                    onClick={() =>
                      setStartIdx((prev) => (prev + 1) % products.length)
                    }
                  >
                    <i className="icon-arrow-right" />
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
