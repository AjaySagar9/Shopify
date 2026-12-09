'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { HERO_SLIDES } from '@/data/sections';

export default function HeroSlideshow() {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 8000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="wpbingo-section wpbingo-section--slideshow overflow-hidden">
      <div className="container-full">
        <div className="wpbingo-slideshow__inner">
          <div className="wpbingo-slideshow">
            <div className="wpbingo-slideshow__track">
              {HERO_SLIDES.map((slide, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <div
                    key={slide.id}
                    className={`wpbingo-slideshow__slide ${isActive ? 'is-active' : ''}`}
                  >
                    <div className="wpbingo-slideshow__item">
                      <Image
                        className="wpbingo-slideshow__item-image"
                        src={slide.image}
                        alt={slide.alt}
                        width={1920}
                        height={860}
                        sizes="100vw"
                        priority={idx === 0}
                        loading={idx === 0 ? undefined : 'lazy'}
                        fetchPriority={isActive ? 'high' : 'auto'}
                        decoding="async"
                      />
                      <div className="slideshow-caption disable_absolute">
                        <div className="container">
                          <div className="slideshow-caption__inner">
                            <div className="slideshow-caption__content">
                              <h3 className="bwp-block-title">
                                {slide.titleLines[0]}
                                <br />
                                {slide.titleLines[1]}
                              </h3>
                              <div className="bwp-block-text">
                                <div>{slide.subtitle}</div>
                              </div>
                              <div className="wpbingo-button layout-1">
                                <Link className="bwp-button" href={slide.ctaHref}>
                                  <span>{slide.ctaLabel}</span>
                                </Link>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Circular Thumbnail Pagination with Progress Ring */}
            <div className="swiper-pagination" aria-label="Slideshow Pagination">
              {HERO_SLIDES.map((slide, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={slide.id}
                    type="button"
                    aria-label={`Go to slide ${idx + 1}`}
                    className={`swiper-pagination-bullet ${
                      isActive ? 'swiper-pagination-bullet-active' : ''
                    }`}
                    onClick={() => setActiveIndex(idx)}
                  >
                    <svg className="progress" viewBox="0 0 60 60" key={`ring-${idx}-${activeIndex}`}>
                      <circle className="circle-origin" cx="30" cy="30" r="29" />
                      <circle className="progress-ring__circle" cx="30" cy="30" r="29" />
                    </svg>
                    <span
                      className="number"
                      style={{ backgroundImage: `url(${slide.image})` }}
                    >
                      {idx + 1}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
