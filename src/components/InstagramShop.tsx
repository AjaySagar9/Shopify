'use client';

import React, { useState } from 'react';
import { INSTAGRAM_SECTION } from '@/data/sections';
import { useStore } from '@/context/StoreContext';

export default function InstagramShop() {
  const { openInstagram } = useStore();
  const [startIdx, setStartIdx] = useState(0);

  const items = INSTAGRAM_SECTION.items;
  const visibleCount = 5;
  const displayed = Array.from({ length: visibleCount }, (_, i) => {
    return items[(startIdx + i) % items.length];
  });

  return (
    <>
      <section className="wpbingo-section wpbingo-custom-section overflow-hidden instagram-title-section">
        <div className="section-container" style={{ maxWidth: '1470px' }}>
          <h3 className="section-heading-45" style={{ marginBottom: 0 }}>
            {INSTAGRAM_SECTION.title}
          </h3>
        </div>
      </section>

      <section
        id="instagram-shop"
        className="wpbingo-section wpbingo-section--lookbook lookbook-instagram-slider overflow-hidden instagram-section"
      >
        <div className="bwp-container" style={{ maxWidth: '1470px' }}>
          <div className="wpbingo-section__inner" style={{ position: 'relative' }}>
            <div className="instagram-grid">
              {displayed.map((item) => (
                <div key={item.id} className="wpbingo-lookbook__item">
                  <div className="lookbook-card">
                    <div className="lookbook-image">
                      <button
                        type="button"
                        aria-label={`View Instagram look ${item.alt}`}
                        onClick={() => openInstagram(item)}
                      >
                        <img
                          className="featured-lookbook__img"
                          src={item.image}
                          alt={item.alt}
                          loading="lazy"
                          decoding="async"
                        />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <button
              type="button"
              aria-label="Previous Instagram photos"
              className="carousel-nav-btn carousel-nav-btn--prev"
              style={{ top: '50%' }}
              onClick={() =>
                setStartIdx((prev) => (prev - 1 + items.length) % items.length)
              }
            >
              <i className="icon-arrow-left" />
            </button>
            <button
              type="button"
              aria-label="Next Instagram photos"
              className="carousel-nav-btn carousel-nav-btn--next"
              style={{ top: '50%' }}
              onClick={() => setStartIdx((prev) => (prev + 1) % items.length)}
            >
              <i className="icon-arrow-right" />
            </button>
          </div>
        </div>
      </section>
    </>
  );
}
