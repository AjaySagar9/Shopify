'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { LOOKBOOK_DATA } from '@/data/sections';
import { getProductByHandle } from '@/data/products';
import { useStore } from '@/context/StoreContext';

export default function LookbookSimple() {
  const [activeHotspotIdx, setActiveHotspotIdx] = useState(0);
  const { addToCart } = useStore();

  const activeSpot = LOOKBOOK_DATA.hotspots[activeHotspotIdx];
  const activeProduct = getProductByHandle(activeSpot.productHandle);

  return (
    <section
      id="lookbook"
      className="wpbingo-section wpbingo-section--lookbook lookbook-simple overflow-hidden"
    >
      <div className="container-full">
        <div className="wpbingo-section__inner">
          <div className="wpbingo-lookbook__item">
            <div className="lookbook-card">
              <div className="lookbook-image">
                <img
                  className="featured-lookbook__img"
                  src={LOOKBOOK_DATA.image}
                  alt={LOOKBOOK_DATA.alt} width={1920} height={860} loading="lazy"
                  decoding="async"
                />

                {LOOKBOOK_DATA.hotspots.map((spot, idx) => {
                  const isActive = idx === activeHotspotIdx;
                  return (
                    <div
                      key={spot.id}
                      className="lookbook-card__item"
                      style={{ top: spot.top, left: spot.left }}
                    >
                      <div className="lookbook-card__point">
                        <div className="lookbook-card__button">
                          <button
                            type="button"
                            className={`lookbook-card__btn ${isActive ? 'active' : ''}`}
                            aria-label={`Select lookbook item ${spot.id}`}
                            onClick={() => setActiveHotspotIdx(idx)}
                          >
                            <span>{spot.id}</span>
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Top-left editorial overlay */}
              <div className="col-banner">
                <div className="content-banner">
                  <div className="info">
                    <h2 className="title-banner">{LOOKBOOK_DATA.title}</h2>
                    <div className="desc-banner">{LOOKBOOK_DATA.description}</div>
                    <Link className="bwp-button" href={LOOKBOOK_DATA.ctaHref}>
                      {LOOKBOOK_DATA.ctaLabel}
                    </Link>
                  </div>
                </div>
              </div>

              {/* Bottom-left active hotspot product card */}
              {activeProduct && (
                <div className="lookbook-product">
                  <div className="content-product-card active">
                    <div className="product-card">
                      <div className="product-card__image-wrapper">
                        <Link
                          className="product-card__image-link"
                          href={`/products/${activeProduct.handle}`}
                        >
                          <div className="product-card__image" style={{ paddingTop: 0 }}>
                            <img
                              src={activeSpot.image}
                              alt={activeProduct.title}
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
                            <Link href={`/products/${activeProduct.handle}`}>
                              {activeProduct.title}
                            </Link>
                          </div>
                          <div className="product-card__price">
                            <div className="product-group-price">
                              <div className="product-price">
                                <span>${activeProduct.price.toFixed(2)}</span>
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className="product-card__form">
                          <button
                            type="button"
                            className="btn--add-to-cart"
                            onClick={() => addToCart(activeProduct)}
                          >
                            <span>Add to Cart</span>
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
