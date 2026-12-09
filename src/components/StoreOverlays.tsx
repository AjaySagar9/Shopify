'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useStore } from '@/context/StoreContext';
import { getProductByHandle, PRODUCTS } from '@/data/products';
import { SITE_CONFIG } from '@/data/site';

export default function StoreOverlays() {
  const {
    cart,
    cartSubtotal,
    isCartOpen,
    closeCart,
    updateQuantity,
    removeFromCart,
    addToCart,
    quickViewProduct,
    closeQuickView,
    compare,
    toggleCompare,
    isCompareOpen,
    openCompare,
    closeCompare,
    activeInstagram,
    closeInstagram,
    isNewsletterOpen,
    closeNewsletter,
    toastMessage,
    showToast,
  } = useStore();

  // Quick View local state
  const [qvImgIdx, setQvImgIdx] = useState(0);
  const [qvQty, setQvQty] = useState(1);
  const [qvOptions, setQvOptions] = useState<Record<string, string>>({});

  useEffect(() => {
    if (!quickViewProduct) return;
    setQvImgIdx(0);
    setQvQty(1);
    const defaults: Record<string, string> = {};
    for (const opt of quickViewProduct.options) {
      defaults[opt.name] = opt.values[0];
    }
    setQvOptions(defaults);
  }, [quickViewProduct]);

  // Cookie consent & scroll-to-top state
  const [cookieDismissed, setCookieDismissed] = useState(true);
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [newsletterEmail, setNewsletterEmail] = useState('');

  useEffect(() => {
    try {
      const saved = localStorage.getItem('lamora_cookie_consent');
      setCookieDismissed(Boolean(saved));
    } catch {
      setCookieDismissed(false);
    }

    const onScroll = () => setShowScrollTop(window.scrollY > 350);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const dismissCookies = (choice: string) => {
    try {
      localStorage.setItem('lamora_cookie_consent', choice);
    } catch {
      // Ignore
    }
    setCookieDismissed(true);
  };

  // Resolve QuickView variant
  const qvVariant = quickViewProduct
    ? quickViewProduct.variants.find((v) => {
        const opt1Match =
          !quickViewProduct.options[0] ||
          v.option1 === qvOptions[quickViewProduct.options[0].name];
        const opt2Match =
          !quickViewProduct.options[1] ||
          v.option2 === qvOptions[quickViewProduct.options[1].name];
        return opt1Match && opt2Match;
      }) || quickViewProduct.variants[0]
    : null;

  const comparedProducts = compare
    .map((h) => PRODUCTS.find((p) => p.handle === h))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  const igProduct = activeInstagram
    ? getProductByHandle(activeInstagram.productHandle)
    : null;

  return (
    <>
      {/* Mini Cart Drawer */}
      <div className={`mini-cart layout-drawer ${isCartOpen ? 'is-open' : ''}`}>
        <div className="drawer__overlay" onClick={closeCart} />
        <div className="drawer drawer--right" role="dialog" aria-label="Shopping cart">
          <div className="drawer__header">
            <div className="drawer__title">Shopping Cart</div>
            <button
              type="button"
              className="drawer__close-button"
              aria-label="Close cart"
              onClick={closeCart}
            >
              &times;
            </button>
          </div>
          <div className="drawer__inner">
            {cart.length === 0 ? (
              <div className="cart-empty-state">
                <p className="cart-empty-message">Your cart is currently empty.</p>
                <Link
                  href="/collections/all"
                  className="btn-lamora-dark"
                  onClick={closeCart}
                >
                  Continue Shopping
                </Link>
              </div>
            ) : (
              <div className="cart-drawer-items">
                {cart.map((item) => (
                  <div key={item.variantId} className="cart-drawer-item">
                    <Link href={`/products/${item.handle}`} onClick={closeCart}>
                      <img src={item.image} alt={item.title} width={800} height={1000} loading="lazy" decoding="async" />
                    </Link>
                    <div className="cart-drawer-item__info">
                      <Link
                        href={`/products/${item.handle}`}
                        className="cart-drawer-item__title"
                        onClick={closeCart}
                      >
                        {item.title}
                      </Link>
                      {item.variantTitle && (
                        <div className="cart-drawer-item__variant">
                          {item.variantTitle}
                        </div>
                      )}
                      <div className="cart-drawer-item__price">
                        ${(item.price * item.quantity).toFixed(2)}
                      </div>
                      <div className="cart-drawer-item__actions">
                        <div className="qty-box">
                          <button
                            type="button"
                            aria-label="Decrease quantity"
                            onClick={() =>
                              updateQuantity(item.variantId, item.quantity - 1)
                            }
                          >
                            -
                          </button>
                          <span>{item.quantity}</span>
                          <button
                            type="button"
                            aria-label="Increase quantity"
                            onClick={() =>
                              updateQuantity(item.variantId, item.quantity + 1)
                            }
                          >
                            +
                          </button>
                        </div>
                        <button
                          type="button"
                          className="btn-remove-item"
                          onClick={() => removeFromCart(item.variantId)}
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
          {cart.length > 0 && (
            <div className="mini-cart__footer">
              <div className="mini-cart__subtotal">
                <span>Subtotal</span>
                <strong>${cartSubtotal.toFixed(2)}</strong>
              </div>
              <div className="mini-cart__buttons">
                <Link
                  href="/cart"
                  className="btn-lamora-outline"
                  onClick={closeCart}
                >
                  View Cart
                </Link>
                <Link
                  href="/cart?checkout=1"
                  className="btn-lamora-dark"
                  onClick={closeCart}
                >
                  Check Out
                </Link>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Quick View Modal */}
      {quickViewProduct && (
        <div className="lamora-modal" role="dialog" aria-label="Quick view">
          <div className="lamora-modal__overlay" onClick={closeQuickView} />
          <div className="lamora-modal__dialog">
            <button
              type="button"
              className="lamora-modal__close"
              aria-label="Close quick view"
              onClick={closeQuickView}
            >
              &times;
            </button>
            <div className="quickview-grid">
              <div>
                <img
                  src={
                    quickViewProduct.images[qvImgIdx] ||
                    quickViewProduct.images[0]
                  }
                  alt={quickViewProduct.title}
                  style={{ width: '100%', aspectRatio: '4/5', objectFit: 'cover' }} width={800} height={1000} loading="lazy"
                  decoding="async"
                />
                {quickViewProduct.images.length > 1 && (
                  <div className="quickview-thumbs">
                    {quickViewProduct.images.map((img, idx) => (
                      <button
                        key={img}
                        type="button"
                        className={idx === qvImgIdx ? 'active' : ''}
                        onClick={() => setQvImgIdx(idx)}
                      >
                        <img src={img} alt="" width={800} height={1000} loading="lazy" decoding="async" />
                      </button>
                    ))}
                  </div>
                )}
              </div>
              <div>
                <h2 className="quickview-title">{quickViewProduct.title}</h2>
                <div className="quickview-price">
                  {qvVariant?.compareAtPrice && (
                    <span className="product-price--regular">
                      ${qvVariant.compareAtPrice.toFixed(2)}
                    </span>
                  )}
                  <span>
                    ${(qvVariant?.price ?? quickViewProduct.price).toFixed(2)}
                  </span>
                </div>
                <p className="quickview-desc">
                  {quickViewProduct.shortDescription}
                </p>

                {quickViewProduct.options.map((opt) => (
                  <div key={opt.name} className="option-group">
                    <span className="option-group__label">
                      {opt.name}: {qvOptions[opt.name]}
                    </span>
                    <div className="option-pills">
                      {opt.values.map((val) => (
                        <button
                          key={val}
                          type="button"
                          className={`option-pill ${
                            qvOptions[opt.name] === val ? 'active' : ''
                          }`}
                          onClick={() =>
                            setQvOptions((prev) => ({
                              ...prev,
                              [opt.name]: val,
                            }))
                          }
                        >
                          {val}
                        </button>
                      ))}
                    </div>
                  </div>
                ))}

                <div className="pdp-actions-row">
                  <div className="qty-box pdp-qty-box">
                    <button
                      type="button"
                      onClick={() => setQvQty((q) => Math.max(1, q - 1))}
                    >
                      -
                    </button>
                    <span>{qvQty}</span>
                    <button type="button" onClick={() => setQvQty((q) => q + 1)}>
                      +
                    </button>
                  </div>
                  <button
                    type="button"
                    className="btn-lamora-dark"
                    style={{ flex: 1 }}
                    onClick={() => {
                      addToCart(quickViewProduct, qvVariant?.id, qvQty);
                      closeQuickView();
                    }}
                  >
                    Add to Cart
                  </button>
                </div>

                <Link
                  href={`/products/${quickViewProduct.handle}`}
                  className="footer-direction-link"
                  onClick={closeQuickView}
                >
                  View Full Product Details
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Compare Floating Trigger & Modal */}
      {compare.length > 0 && (
        <div className="compare-floating-bar">
          <button
            type="button"
            className="show-compare-btn"
            onClick={openCompare}
          >
            <span>Compare</span>
            <span className="count">{compare.length}</span>
          </button>
        </div>
      )}

      {isCompareOpen && (
        <div className="lamora-modal" role="dialog" aria-label="Compare products">
          <div className="lamora-modal__overlay" onClick={closeCompare} />
          <div className="lamora-modal__dialog">
            <button
              type="button"
              className="lamora-modal__close"
              aria-label="Close compare"
              onClick={closeCompare}
            >
              &times;
            </button>
            <h2 className="quickview-title" style={{ marginBottom: 20 }}>
              Compare Products
            </h2>
            {comparedProducts.length === 0 ? (
              <p>No products selected for comparison yet.</p>
            ) : (
              <div className="compare-table-wrap">
                <table className="compare-table-grid">
                  <tbody>
                    <tr>
                      <th>Product</th>
                      {comparedProducts.map((p) => (
                        <td key={p.handle}>
                          <Link href={`/products/${p.handle}`} onClick={closeCompare}>
                            <strong>{p.title}</strong>
                          </Link>
                        </td>
                      ))}
                    </tr>
                    <tr>
                      <th>Image</th>
                      {comparedProducts.map((p) => (
                        <td key={p.handle}>
                          <img
                            src={p.images[0]}
                            alt={p.title} width={800} height={1000} style={{ width: 110, height: 135, objectFit: 'cover' }}
                          />
                        </td>
                      ))}
                    </tr>
                    <tr>
                      <th>Price</th>
                      {comparedProducts.map((p) => (
                        <td key={p.handle}>${p.price.toFixed(2)}</td>
                      ))}
                    </tr>
                    <tr>
                      <th>Availability</th>
                      {comparedProducts.map((p) => (
                        <td key={p.handle}>In Stock</td>
                      ))}
                    </tr>
                    <tr>
                      <th>Action</th>
                      {comparedProducts.map((p) => (
                        <td key={p.handle}>
                          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                            <button
                              type="button"
                              className="btn-lamora-dark"
                              onClick={() => addToCart(p)}
                            >
                              Add to Cart
                            </button>
                            <button
                              type="button"
                              className="btn-remove-item"
                              onClick={() => toggleCompare(p.handle)}
                            >
                              Remove
                            </button>
                          </div>
                        </td>
                      ))}
                    </tr>
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Instagram Shop Lightbox */}
      {activeInstagram && (
        <div className="lamora-modal" role="dialog" aria-label="Instagram Shop">
          <div className="lamora-modal__overlay" onClick={closeInstagram} />
          <div className="lamora-modal__dialog">
            <button
              type="button"
              className="lamora-modal__close"
              aria-label="Close Instagram modal"
              onClick={closeInstagram}
            >
              &times;
            </button>
            <div className="quickview-grid">
              <div>
                <img
                  src={activeInstagram.image}
                  alt={activeInstagram.alt} width={500} height={500} style={{ width: '100%', aspectRatio: '1/1', objectFit: 'cover' }}
                />
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                <div style={{ fontSize: 12, textTransform: 'uppercase', letterSpacing: 1, marginBottom: 8 }}>
                  Shop the Look
                </div>
                {igProduct && (
                  <>
                    <h2 className="quickview-title">{igProduct.title}</h2>
                    <div className="quickview-price">
                      <span>${igProduct.price.toFixed(2)}</span>
                    </div>
                    <p className="quickview-desc">{igProduct.shortDescription}</p>
                    <div style={{ display: 'flex', gap: 12 }}>
                      <button
                        type="button"
                        className="btn-lamora-dark"
                        onClick={() => {
                          addToCart(igProduct);
                          closeInstagram();
                        }}
                      >
                        Add to Cart
                      </button>
                      <Link
                        href={`/products/${igProduct.handle}`}
                        className="btn-lamora-outline"
                        onClick={closeInstagram}
                      >
                        View Piece
                      </Link>
                    </div>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Newsletter Popup */}
      {isNewsletterOpen && (
        <div className="lamora-modal" role="dialog" aria-label="Newsletter signup">
          <div className="lamora-modal__overlay" onClick={closeNewsletter} />
          <div className="lamora-modal__dialog newsletter-popup__dialog">
            <button
              type="button"
              className="lamora-modal__close"
              aria-label="Close newsletter"
              onClick={closeNewsletter}
            >
              &times;
            </button>
            <div className="newsletter-popup__inner">
              <div className="image">
                <img src={SITE_CONFIG.newsletterImage} alt="Join our family" width={360} height={460} loading="lazy" decoding="async" />
              </div>
              <div className="newsletter-popup__content">
                <div className="title-newsletter">Join the our family</div>
                <div className="text-newsletter">
                  Sign up for our newsletter and receive updates you’re looking for: interior inspiration, the latest trends and discounts
                </div>
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    showToast('Thank you for joining the Lamora family!');
                    setNewsletterEmail('');
                    closeNewsletter();
                  }}
                >
                  <div className="newsletter-form__wrap">
                    <input
                      className="newsletter-form__input"
                      type="email"
                      value={newsletterEmail}
                      onChange={(e) => setNewsletterEmail(e.target.value)}
                      placeholder="Email address"
                      required
                    />
                    <button className="newsletter-form__submit" type="submit">
                      Subscribe
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Cookie Consent */}
      {!cookieDismissed && (
        <div className="cookie-consent" role="dialog" aria-label="Cookie consent">
          <div className="cookie-consent__wrapper">
            <div className="cookie-consent__message">
              This website uses cookies to ensure you get the best experience on our website.
              <Link href="/pages/about-us">Privacy Policy</Link>
            </div>
            <div className="cookie-consent__dismiss">
              <button
                className="btn-dismiss"
                type="button"
                onClick={() => dismissCookies('declined')}
              >
                Not agree
              </button>
              <button
                className="btn-agree"
                type="button"
                onClick={() => dismissCookies('agreed')}
              >
                Agree
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Scroll to Top */}
      {showScrollTop && (
        <button
          type="button"
          className="scroll-to-top"
          aria-label="Scroll to top"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        >
          <i className="feather-arrow-up" />
        </button>
      )}

      {/* Toast */}
      {toastMessage && (
        <div className="lamora-toast" role="status">
          {toastMessage}
        </div>
      )}
    </>
  );
}
