import React from 'react';
import Link from 'next/link';
import { PROMO_BANNERS } from '@/data/sections';

export default function PromoBanners() {
  return (
    <section className="wpbingo-section wpbingo-custom-section overflow-hidden promo-banners-section">
      <div className="section-container" style={{ maxWidth: '1790px' }}>
        <div className="promo-banners-grid">
          {PROMO_BANNERS.map((banner) => (
            <div key={banner.id} className="promo-banners-col">
              <div className="wpbingo-block bwp-widget-banner overflow-hidden">
                <div className="featured-banner bwp-effect-grow">
                  <div className="bwp-image overflow-hidden">
                    <Link className="image image-effect" href={banner.href}>
                      <img
                        className="featured-banner__img"
                        src={banner.image}
                        alt={banner.alt} width={420} height={520} loading="lazy"
                        decoding="async"
                      />
                    </Link>
                  </div>
                  <div className="banner-wrapper-infor">
                    <div className="info">
                      <div className="content">
                        <h3 className="bwp-block-title">{banner.title}</h3>
                        <div className="wpbingo-button layout-1">
                          <Link className="bwp-button" href={banner.href}>
                            <span>{banner.ctaLabel}</span>
                          </Link>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
