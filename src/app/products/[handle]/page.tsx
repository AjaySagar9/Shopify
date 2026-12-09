'use client';

import React, { FormEvent, useEffect, useState } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { PRODUCTS, getProductByHandle } from '@/data/products';
import { useStore } from '@/context/StoreContext';
import ProductCard from '@/components/ProductCard';

type ProductTab = 'Description' | 'Reviews' | 'Shipping' | 'Return';

export default function ProductDetailPage() {
  const params = useParams<{ handle: string }>();
  const product = getProductByHandle(params?.handle || '');
  const { addToCart, toggleWishlist, isWishlisted, toggleCompare, isCompared, showToast } = useStore();
  const [activeImgIdx, setActiveImgIdx] = useState(0);
  const [qty, setQty] = useState(1);
  const [selectedOptions, setSelectedOptions] = useState<Record<string, string>>({});
  const [activeTab, setActiveTab] = useState<ProductTab>('Description');
  const [openPanel, setOpenPanel] = useState<'delivery' | 'returns' | null>(null);
  const [questionOpen, setQuestionOpen] = useState(false);
  const [question, setQuestion] = useState({ name: '', email: '', message: '' });
  const [isBuying, setIsBuying] = useState(false);
  const [termsAccepted, setTermsAccepted] = useState(false);

  useEffect(() => {
    if (!product) return;
    setActiveImgIdx(0);
    setQty(1);
    const defaults: Record<string, string> = {};
    for (const option of product.options) defaults[option.name] = option.values[0];
    setSelectedOptions(defaults);
  }, [product]);

  const activeVariant = product?.variants.find((variant) =>
    product.options.every((option, index) => {
      const optionValue = index === 0 ? variant.option1 : variant.option2;
      return !optionValue || optionValue === selectedOptions[option.name];
    })
  ) || product?.variants[0];

  if (!product) return <div className="editorial-container collection-empty-state"><h1>Product not found</h1><Link href="/collections/all" className="btn-lamora-dark">Continue shopping</Link></div>;

  const topRatedProducts = ['vermeil-entwined-with-you', 'vermeil-endless-devotion', 'vermeil-depth-of-you', 'vermeil-bloom-within']
    .map((handle) => getProductByHandle(handle)).filter((item) => item && item.handle !== product.handle);
  const relatedProducts = PRODUCTS.filter((item) => item.handle !== product.handle).slice(0, 4);
  const inStock = Boolean(activeVariant?.available);

  const beginCheckout = async () => {
    if (!activeVariant || !inStock) return;
    if (!termsAccepted) {
      showToast('Please agree to the terms and conditions before checkout.');
      return;
    }
    setIsBuying(true);
    try {
      const response = await fetch('/api/shopify/checkout', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ lines: [{ variantId: activeVariant.id, quantity: qty }] }),
      });
      const payload = await response.json();
      if (!response.ok) throw new Error(payload.error || 'Checkout is not configured yet.');
      window.location.assign(payload.checkoutUrl);
    } catch (error) {
      showToast(error instanceof Error ? error.message : 'Unable to start checkout.');
      setIsBuying(false);
    }
  };

  const submitQuestion = (event: FormEvent) => {
    event.preventDefault();
    const subject = encodeURIComponent(`Product question: ${product.title}`);
    const body = encodeURIComponent(`${question.message}\n\nName: ${question.name}\nEmail: ${question.email}`);
    window.location.href = `mailto:hello@lamorademo.com?subject=${subject}&body=${body}`;
    setQuestionOpen(false);
  };

  return (
    <div className="pdp-container">
      <div className="breadcrumb-links pdp-breadcrumb"><Link href="/">Home</Link><span>•</span><Link href="/collections/frontpage">Bracelets</Link><span>•</span><span>{product.title}</span></div>
      <div className="pdp-enhanced-grid">
        <aside className="pdp-top-rated">
          <h2>Top Rate Products</h2>
          {topRatedProducts.map((item) => item && <Link className="pdp-top-rated-item" href={`/products/${item.handle}`} key={item.handle}><img src={item.images[0]} alt="" width={800} height={1000} loading="lazy" /><span>{item.title}<small>${item.price.toFixed(2)}</small></span></Link>)}
        </aside>

        <div className="pdp-gallery">
          <div className="pdp-thumbs">{product.images.map((image, index) => <button key={image} type="button" className={index === activeImgIdx ? 'active' : ''} aria-label={`Show product image ${index + 1}`} onClick={() => setActiveImgIdx(index)}><img src={image} alt={`${product.title} view ${index + 1}`} width={800} height={1000} loading="lazy" decoding="async" /></button>)}</div>
          <div className="pdp-main-image"><img src={product.images[activeImgIdx] || activeVariant?.image || product.images[0]} alt={product.title} width={800} height={1000} loading="eager" fetchPriority="high" decoding="async" /></div>
        </div>

        <section className="pdp-info">
          <h1 className="pdp-title">{product.title}</h1>
          <div className="pdp-product-meta"><span>Vendor: {product.vendor}</span><span>•</span><span className={inStock ? 'in-stock' : 'out-stock'}>{inStock ? 'In stock' : 'Out of stock'}</span></div>
          <div className="pdp-current-price">{activeVariant?.compareAtPrice && <del>${activeVariant.compareAtPrice.toFixed(2)}</del>}<strong>${(activeVariant?.price ?? product.price).toFixed(2)}</strong></div>
          <p className="pdp-intro">{product.shortDescription}</p>
          <div className="pdp-social-proof"><span>◉</span> A Lamora customer favorite</div>

          {product.options.map((option) => <fieldset className="option-group" key={option.name}><legend className="option-group__label">{option.name}: {selectedOptions[option.name]}</legend><div className="option-pills">{option.values.map((value) => <button key={value} type="button" className={`option-pill ${selectedOptions[option.name] === value ? 'active' : ''}`} onClick={() => setSelectedOptions((previous) => ({ ...previous, [option.name]: value }))}>{value}</button>)}</div></fieldset>)}

          <div className="pdp-actions-row">
            <div className="qty-box pdp-qty-box"><button type="button" aria-label="Decrease quantity" onClick={() => setQty((current) => Math.max(1, current - 1))}>−</button><span>{qty}</span><button type="button" aria-label="Increase quantity" onClick={() => setQty((current) => current + 1)}>+</button></div>
            <button type="button" className="btn-lamora-dark pdp-add-button" disabled={!inStock} onClick={() => addToCart(product, activeVariant?.id, qty)}>{inStock ? 'Add To Cart' : 'Out of Stock'}</button>
            <button type="button" className="pdp-icon-button" aria-label="Add to wishlist" onClick={() => toggleWishlist(product.handle)}>{isWishlisted(product.handle) ? '♥' : '♡'}</button>
          </div>
          <label className="pdp-terms"><input type="checkbox" checked={termsAccepted} onChange={(event) => setTermsAccepted(event.target.checked)} /> I agree with the <Link href="/pages/terms-and-conditions">terms and conditions</Link></label>
          <button type="button" className="btn-lamora-outline pdp-buy-now" disabled={!inStock || isBuying} onClick={beginCheckout}>{isBuying ? 'Connecting to checkout…' : 'Buy It Now'}</button>

          <div className="pdp-action-links"><button type="button" onClick={() => toggleCompare(product.handle)}>{isCompared(product.handle) ? '✓ Compared' : 'Compare'}</button><button type="button" onClick={() => setQuestionOpen(true)}>Ask a question</button><button type="button" onClick={async () => { try { await navigator.clipboard.writeText(window.location.href); showToast('Product link copied'); } catch { showToast(window.location.href); } }}>Share</button></div>
          <div className="pdp-accordion"><button type="button" onClick={() => setOpenPanel(openPanel === 'delivery' ? null : 'delivery')}>Delivery &amp; Return <span>{openPanel === 'delivery' ? '−' : '+'}</span></button>{openPanel === 'delivery' && <p>Orders are prepared for dispatch as quickly as possible. Delivery timing and available options are confirmed during checkout.</p>}<button type="button" onClick={() => setOpenPanel(openPanel === 'returns' ? null : 'returns')}>Returns <span>{openPanel === 'returns' ? '−' : '+'}</span></button>{openPanel === 'returns' && <p>Unworn items in original packaging may be returned according to the store’s published return policy.</p>}</div>
          <div className="pdp-guaranteed">Guaranteed Checkout</div>
        </section>
      </div>

      <section className="pdp-detail-tabs">
        <div role="tablist" aria-label="Product details">{(['Description', 'Reviews', 'Shipping', 'Return'] as ProductTab[]).map((tab) => <button type="button" role="tab" aria-selected={activeTab === tab} className={activeTab === tab ? 'active' : ''} key={tab} onClick={() => setActiveTab(tab)}>{tab}</button>)}</div>
        <div role="tabpanel" className="pdp-tab-content">{activeTab === 'Description' && <div className="editorial-prose" dangerouslySetInnerHTML={{ __html: product.descriptionHtml || `<p>${product.shortDescription}</p>` }} />}{activeTab === 'Reviews' && <div><h2>Customer reviews</h2><p>No reviews yet for this product.</p></div>}{activeTab === 'Shipping' && <div><h2>Shipping</h2><p>Shipping options and delivery estimates are shown at checkout based on your destination.</p></div>}{activeTab === 'Return' && <div><h2>Returns</h2><p>Unworn products in original packaging may be returned or exchanged according to the store return policy.</p></div>}</div>
      </section>

      <section className="pdp-related"><h2 className="section-heading-45">Related Products</h2><div className="collection-products-grid">{relatedProducts.map((item) => <ProductCard key={item.handle} product={item} />)}</div></section>

      {questionOpen && <div className="pdp-modal-backdrop" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) setQuestionOpen(false); }}><form className="pdp-question-modal" onSubmit={submitQuestion}><button type="button" className="pdp-modal-close" aria-label="Close" onClick={() => setQuestionOpen(false)}>×</button><h2>Ask a question</h2><p>About {product.title}</p><label>Name<input required value={question.name} onChange={(event) => setQuestion({ ...question, name: event.target.value })} /></label><label>Email<input required type="email" value={question.email} onChange={(event) => setQuestion({ ...question, email: event.target.value })} /></label><label>Question<textarea required rows={4} value={question.message} onChange={(event) => setQuestion({ ...question, message: event.target.value })} /></label><button className="btn-lamora-dark" type="submit">Continue by email</button></form></div>}
    </div>
  );
}
