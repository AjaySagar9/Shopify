'use client';

import React from 'react';
import Link from 'next/link';
import { HOLIDAY_GIFT_GUIDE } from '@/data/sections';
import { getProductByHandle } from '@/data/products';
import { useStore } from '@/context/StoreContext';
import DeferredVideo from './DeferredVideo';

export default function HolidayGiftGuide() {
  const { openQuickView } = useStore();

  return (
    <section className="wpbingo-section wpbingo-custom-section overflow-hidden holiday-gift-section">
      <div className="section-container" style={{ maxWidth: '1790px' }}>
        <h3 className="section-heading-45">{HOLIDAY_GIFT_GUIDE.title}</h3>
        <div className="wpbingo-block wpbingo-widget--products-video">
          <div className="video-products-grid">
            {HOLIDAY_GIFT_GUIDE.items.map((item) => {
              const product = getProductByHandle(item.productHandle);
              if (!product) return null;
              return (
                <div key={item.id} className="featured-video">
                  <div className="bwp-video">
                    <DeferredVideo src={item.videoSrc} poster={item.image} />
                  </div>
                  <div className="content">
                    <div className="product-card">
                      <div className="product-card__image-wrapper">
                        <Link
                          className="product-card__image-link"
                          href={`/products/${product.handle}`}
                        >
                          <div className="product-card__image" style={{ paddingTop: 0 }}>
                            <img
                              src={item.image}
                              alt={product.title}
                              width={800}
                              height={1000}
                              loading="lazy"
                              decoding="async"
                            />
                          </div>
                        </Link>
                      </div>
                      <div className="product-card__content">
                        <div className="product-top">
                          <div className="product-card__name">
                            <Link href={`/products/${product.handle}`}>
                              {product.title}
                            </Link>
                          </div>
                          <div className="product-card__price">
                            <div className="product-group-price">
                              <div className="product-price">
                                <span>${product.price.toFixed(2)}</span>
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className="product-card__quickview">
                          <button
                            type="button"
                            className="btn--quickview"
                            title="Quick View"
                            onClick={() => openQuickView(product)}
                          >
                            <span>Quick View</span>
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
