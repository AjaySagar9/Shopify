import React from 'react';
import Link from 'next/link';
import { HAPPY_CUSTOMERS } from '@/data/sections';
import { getProductByHandle } from '@/data/products';

export default function HappyCustomers() {
  return (
    <section className="wpbingo-section wpbingo-custom-section overflow-hidden testimonials-section">
      <div className="section-container" style={{ maxWidth: '1470px' }}>
        <h3 className="section-heading-45">{HAPPY_CUSTOMERS.title}</h3>
        <div className="wpbingo-block wpbingo-widget--testimonials">
          <div className="testimonials-grid">
            {HAPPY_CUSTOMERS.items.map((item) => {
              const product = getProductByHandle(item.productHandle);
              return (
                <div key={item.id} className="testimonial-card">
                  <div className="testimonial-card__inner">
                    <div className="test-top">
                      <div className="content-info">
                        <div
                          className="testimonial-card__rating"
                          aria-label={`${item.rating} out of 5 stars`}
                        >
                          {Array.from({ length: 5 }, (_, idx) => (
                            <span
                              key={idx}
                              className={
                                idx < item.rating
                                  ? 'testimonial-star-filled'
                                  : 'testimonial-star-empty'
                              }
                            >
                              ★
                            </span>
                          ))}
                        </div>
                        <h2 className="title-testimonial">{item.title}</h2>
                        <div className="content-review">
                          <div className="testimonial-card__content">
                            {item.quote}
                          </div>
                        </div>
                        <div className="testimonial-card__name">{item.name}</div>
                        <div className="testimonial-card__title">{item.role}</div>
                      </div>
                      <div className="testimonial-card__avatar">
                        <img
                          className="testimonial-card__avatar-img"
                          src={item.avatar}
                          alt={item.name}
                          loading="lazy"
                        />
                      </div>
                    </div>

                    {product && (
                      <div className="test-bottom">
                        <div className="content">
                          <div className="product-card">
                            <div className="product-card__image-wrapper">
                              <Link
                                className="product-card__image-link"
                                href={`/products/${product.handle}`}
                              >
                                <div className="product-card__image" style={{ paddingTop: 0 }}>
                                  <img
                                    src={item.productImage}
                                    alt={product.title}
                                    width={800}
                                    height={1000}
                                    loading="lazy"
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
                                    {product.compareAtPrice && (
                                      <div className="product-price product-price--regular">
                                        <span>${product.compareAtPrice.toFixed(2)}</span>
                                      </div>
                                    )}
                                    <div className="product-price">
                                      <span>${product.price.toFixed(2)}</span>
                                    </div>
                                  </div>
                                </div>
                              </div>
                              <div className="product-card__form">
                                <Link
                                  className="btn-link"
                                  href={`/products/${product.handle}`}
                                  aria-label={`View ${product.title}`}
                                >
                                  <i className="icon-top" />
                                </Link>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    )}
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
