'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { Product, SWATCH_COLOR_MAP } from '@/data/products';
import { useStore } from '@/context/StoreContext';

interface CountdownParts {
  days: string;
  hours: string;
  mins: string;
  secs: string;
}

function computeCountdown(targetIso: string): CountdownParts | null {
  const target = new Date(targetIso).getTime();
  const diff = target - Date.now();
  if (Number.isNaN(target) || diff <= 0) return null;
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const mins = Math.floor((diff / (1000 * 60)) % 60);
  const secs = Math.floor((diff / 1000) % 60);
  return {
    days: String(days).padStart(2, '0'),
    hours: String(hours).padStart(2, '0'),
    mins: String(mins).padStart(2, '0'),
    secs: String(secs).padStart(2, '0'),
  };
}

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const {
    addToCart,
    toggleWishlist,
    isWishlisted,
    toggleCompare,
    isCompared,
    openQuickView,
  } = useStore();

  const colorOption = product.options.find(
    (o) => o.name.toLowerCase() === 'color'
  );
  const [selectedColor, setSelectedColor] = useState<string | null>(
    colorOption?.values[0] || null
  );
  const [countdown, setCountdown] = useState<CountdownParts | null>(null);

  useEffect(() => {
    if (!product.countdown) return;
    setCountdown(computeCountdown(product.countdown));
    const timer = setInterval(() => {
      setCountdown(computeCountdown(product.countdown!));
    }, 1000);
    return () => clearInterval(timer);
  }, [product.countdown]);

  const activeVariant =
    product.variants.find((v) =>
      selectedColor ? v.option1 === selectedColor : true
    ) || product.variants[0];

  const primaryImage = activeVariant?.image || product.images[0];
  const secondaryImage =
    product.images.find((img) => img !== primaryImage) || null;

  const wishlisted = isWishlisted(product.handle);
  const compared = isCompared(product.handle);

  return (
    <div className="product-card hover_style_1">
      <div className="product-card__image-wrapper transform">
        <Link
          className="product-card__image-link"
          href={`/products/${product.handle}`}
        >
          <div className="product-card__image">
            <img
              className={`product-card__img-visible ${
                !secondaryImage ? 'no-secondary' : ''
              }`}
              src={primaryImage}
              alt={product.title} width={800} height={1000} loading="lazy"
              decoding="async"
            />
            {secondaryImage && (
              <img
                className="product-card__img-hidden"
                src={secondaryImage}
                alt={`${product.title} alternate`} width={800} height={1000} loading="lazy"
                decoding="async"
              />
            )}
          </div>
        </Link>

        {/* Discount Badge */}
        {product.discountPercent && (
          <div className="product-card__label">
            <span className="product-card__on-sale">-{product.discountPercent}%</span>
          </div>
        )}

        {/* Hover Action Buttons */}
        <div className="product-card__buttons">
          <div className="product-card__form">
            <button
              type="button"
              className="btn--add-to-cart"
              title="Add to Cart"
              onClick={() => addToCart(product, activeVariant?.id, 1)}
            >
              <span>Add to Cart</span>
            </button>
          </div>
          <div className="button-wishlist">
            <button
              type="button"
              aria-label="Wishlist"
              title={wishlisted ? 'Remove from Wishlist' : 'Add to Wishlist'}
              className={`btn-action-icon ${wishlisted ? 'active' : ''}`}
              onClick={() => toggleWishlist(product.handle)}
            >
              <i className="icon-wishlist" />
            </button>
          </div>
          <div className="button-compare">
            <button
              type="button"
              aria-label="Compare"
              title={compared ? 'Remove from Compare' : 'Compare'}
              className={`btn-action-icon ${compared ? 'active' : ''}`}
              onClick={() => toggleCompare(product.handle)}
            >
              <i className="icon-compare" />
            </button>
          </div>
          <div className="product-card__quickview">
            <button
              type="button"
              aria-label="Quick View"
              title="Quick View"
              className="btn-action-icon"
              onClick={() => openQuickView(product)}
            >
              <i className="wpb-icon-eye" />
            </button>
          </div>
        </div>

        {/* Marquee Ribbon */}
        {product.hasMarquee && (
          <div className="product-card__marquee">
            <div className="product-marquee">
              <ul>
                {[0, 1, 2, 3].map((i) => (
                  <li key={i}>
                    <span>Hot Sale 20% Off.</span>
                    <span className="icon-flast" />
                    <span>Hot Sale 20% Off.</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}

        {/* Countdown Timer */}
        {countdown && (
          <div className="countdown-product style_2">
            <div className="countdown">
              <div className="countdown__item">
                <span>{countdown.days}</span>
                <span className="unit">d</span>
              </div>
              <span>:</span>
              <div className="countdown__item">
                <span>{countdown.hours}</span>
                <span className="unit">h</span>
              </div>
              <span>:</span>
              <div className="countdown__item">
                <span>{countdown.mins}</span>
                <span className="unit">m</span>
              </div>
              <span>:</span>
              <div className="countdown__item">
                <span>{countdown.secs}</span>
                <span className="unit">s</span>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Card Body */}
      <div className="product-card__content">
        <div className="product-card__review" aria-label="No reviews">
          {[0, 1, 2, 3, 4].map((s) => (
            <span key={s} className="star-empty">
              ★
            </span>
          ))}
          <span className="review-count">No reviews</span>
        </div>

        <div className="product-card__name">
          <Link href={`/products/${product.handle}`}>{product.title}</Link>
        </div>

        <div className="product-card__price">
          <div className="product-group-price">
            {activeVariant?.compareAtPrice && (
              <div className="product-price product-price--regular">
                <span>${activeVariant.compareAtPrice.toFixed(2)}</span>
              </div>
            )}
            <div className="product-price">
              <span>${(activeVariant?.price ?? product.price).toFixed(2)}</span>
            </div>
          </div>
        </div>

        {/* Color Swatches */}
        {colorOption && colorOption.values.length > 0 && (
          <div className="wpb-variants-swatch">
            <div className="swatch-content">
              {colorOption.values.map((val) => {
                const isActive = selectedColor === val;
                const bg = SWATCH_COLOR_MAP[val] || val.toLowerCase();
                return (
                  <div
                    key={val}
                    className={`swatch-items ${isActive ? 'active' : ''}`}
                  >
                    <button
                      type="button"
                      title={val}
                      aria-label={`Select color ${val}`}
                      onClick={() => setSelectedColor(val)}
                    >
                      <span
                        className="swatch-dot"
                        style={{ background: bg }}
                      />
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
