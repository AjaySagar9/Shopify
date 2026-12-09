'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useStore } from '@/context/StoreContext';

export default function CartPage() {
  const { cart, cartSubtotal, updateQuantity, removeFromCart, showToast } =
    useStore();
  const [isCheckingOut, setIsCheckingOut] = useState(false);

  const proceedToCheckout = async () => {
    setIsCheckingOut(true);
    try {
      const response = await fetch('/api/shopify/checkout', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ lines: cart.map((item) => ({ variantId: item.variantId, quantity: item.quantity })) }),
      });
      const payload = await response.json();
      if (!response.ok) throw new Error(payload.error || 'Checkout is not configured yet.');
      window.location.assign(payload.checkoutUrl);
    } catch (error) {
      showToast(error instanceof Error ? error.message : 'Unable to start checkout.');
      setIsCheckingOut(false);
    }
  };

  return (
    <>
      <div className="page-breadcrumb-banner">
        <h1>Shopping Cart</h1>
        <div className="breadcrumb-links">
          <Link href="/">Home</Link>
          <span>/</span>
          <span>Cart</span>
        </div>
      </div>

      <div className="collection-page-wrap">
        {cart.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '50px 0' }}>
            <p style={{ marginBottom: 8, color: '#000', textTransform: 'uppercase' }}>Your cart is currently empty.</p>
            <p style={{ marginBottom: 24, color: '#777' }}>Before proceeding to checkout, add some products to your shopping cart.<br />You’ll find a lot of interesting products on our website.</p>
            <Link href="/collections/all" className="btn-lamora-dark">
              Go To Shopping
            </Link>
          </div>
        ) : (
          <div>
            <div className="compare-table-wrap">
              <table className="compare-table-grid">
                <thead>
                  <tr>
                    <th>Product</th>
                    <th>Price</th>
                    <th>Quantity</th>
                    <th>Total</th>
                    <th></th>
                  </tr>
                </thead>
                <tbody>
                  {cart.map((item) => (
                    <tr key={item.variantId}>
                      <td>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 15 }}>
                          <img
                            src={item.image}
                            alt={item.title}
                            style={{ width: 70, height: 88, objectFit: 'cover' }}
                          />
                          <div>
                            <Link
                              href={`/products/${item.handle}`}
                              style={{ color: '#000', fontWeight: 500 }}
                            >
                              {item.title}
                            </Link>
                            {item.variantTitle && (
                              <div style={{ fontSize: 13 }}>{item.variantTitle}</div>
                            )}
                          </div>
                        </div>
                      </td>
                      <td>${item.price.toFixed(2)}</td>
                      <td>
                        <div className="qty-box">
                          <button
                            type="button"
                            onClick={() =>
                              updateQuantity(item.variantId, item.quantity - 1)
                            }
                          >
                            -
                          </button>
                          <span>{item.quantity}</span>
                          <button
                            type="button"
                            onClick={() =>
                              updateQuantity(item.variantId, item.quantity + 1)
                            }
                          >
                            +
                          </button>
                        </div>
                      </td>
                      <td style={{ color: '#000' }}>
                        ${(item.price * item.quantity).toFixed(2)}
                      </td>
                      <td>
                        <button
                          type="button"
                          className="btn-remove-item"
                          onClick={() => removeFromCart(item.variantId)}
                        >
                          Remove
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div
              style={{
                display: 'flex',
                justifyContent: 'flex-end',
                marginTop: 35,
              }}
            >
              <div style={{ width: 340, maxWidth: '100%' }}>
                <div className="mini-cart__subtotal">
                  <span>Subtotal</span>
                  <strong>${cartSubtotal.toFixed(2)}</strong>
                </div>
                <div style={{ display: 'flex', gap: 12 }}>
                  <button
                    type="button"
                    className="btn-lamora-dark"
                    style={{ flex: 1 }}
                    onClick={proceedToCheckout}
                    disabled={isCheckingOut}
                  >
                    {isCheckingOut ? 'Connecting…' : 'Proceed to Checkout'}
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </>
  );
}
