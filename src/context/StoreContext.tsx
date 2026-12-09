'use client';

import React, { createContext, useContext, useState, useEffect, useCallback, useMemo } from 'react';
import { Product } from '@/data/products';
import { InstagramItem } from '@/data/sections';

export interface CartItem {
  handle: string;
  title: string;
  variantId: number;
  variantTitle: string;
  price: number;
  image: string;
  quantity: number;
}

interface StoreContextValue {
  cart: CartItem[];
  cartCount: number;
  cartSubtotal: number;
  isCartOpen: boolean;
  openCart: () => void;
  closeCart: () => void;
  addToCart: (product: Product, variantId?: number, quantity?: number) => void;
  updateQuantity: (variantId: number, quantity: number) => void;
  removeFromCart: (variantId: number) => void;
  clearCart: () => void;

  wishlist: string[];
  toggleWishlist: (handle: string) => void;
  isWishlisted: (handle: string) => boolean;

  compare: string[];
  toggleCompare: (handle: string) => void;
  isCompared: (handle: string) => boolean;
  isCompareOpen: boolean;
  openCompare: () => void;
  closeCompare: () => void;

  quickViewProduct: Product | null;
  openQuickView: (product: Product) => void;
  closeQuickView: () => void;

  activeInstagram: InstagramItem | null;
  openInstagram: (item: InstagramItem) => void;
  closeInstagram: () => void;

  isNewsletterOpen: boolean;
  openNewsletter: () => void;
  closeNewsletter: () => void;

  toastMessage: string | null;
  showToast: (msg: string) => void;
}

const StoreContext = createContext<StoreContextValue | null>(null);

const CART_STORAGE_KEY = 'lamora_cart_v1';
const WISHLIST_STORAGE_KEY = 'lamora_wishlist_v1';
const COMPARE_STORAGE_KEY = 'lamora_compare_v1';

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [compare, setCompare] = useState<string[]>([]);
  const [isHydrated, setIsHydrated] = useState(false);

  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCompareOpen, setIsCompareOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [activeInstagram, setActiveInstagram] = useState<InstagramItem | null>(null);
  const [isNewsletterOpen, setIsNewsletterOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    try {
      const savedCart = localStorage.getItem(CART_STORAGE_KEY);
      if (savedCart) setCart(JSON.parse(savedCart));
      const savedWishlist = localStorage.getItem(WISHLIST_STORAGE_KEY);
      if (savedWishlist) setWishlist(JSON.parse(savedWishlist));
      const savedCompare = localStorage.getItem(COMPARE_STORAGE_KEY);
      if (savedCompare) setCompare(JSON.parse(savedCompare));
    } catch {
      // Ignore storage errors
    }
    setIsHydrated(true);
  }, []);

  useEffect(() => {
    if (!isHydrated) return;
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // Ignore
    }
  }, [cart, isHydrated]);

  useEffect(() => {
    if (!isHydrated) return;
    try {
      localStorage.setItem(WISHLIST_STORAGE_KEY, JSON.stringify(wishlist));
    } catch {
      // Ignore
    }
  }, [wishlist, isHydrated]);

  useEffect(() => {
    if (!isHydrated) return;
    try {
      localStorage.setItem(COMPARE_STORAGE_KEY, JSON.stringify(compare));
    } catch {
      // Ignore
    }
  }, [compare, isHydrated]);

  const showToast = useCallback((msg: string) => {
    setToastMessage(msg);
  }, []);

  useEffect(() => {
    if (!toastMessage) return;
    const timer = setTimeout(() => setToastMessage(null), 2600);
    return () => clearTimeout(timer);
  }, [toastMessage]);

  const addToCart = useCallback(
    (product: Product, variantId?: number, quantity = 1) => {
      const variant =
        product.variants.find((v) => v.id === variantId) ||
        product.variants.find((v) => v.available) ||
        product.variants[0];
      if (!variant) return;
      if (!variant.available) {
        showToast('This product is currently out of stock');
        return;
      }

      setCart((prev) => {
        const existing = prev.find((i) => i.variantId === variant.id);
        if (existing) {
          return prev.map((i) =>
            i.variantId === variant.id ? { ...i, quantity: i.quantity + quantity } : i
          );
        }
        return [
          ...prev,
          {
            handle: product.handle,
            title: product.title,
            variantId: variant.id,
            variantTitle: variant.title === 'Default Title' ? '' : variant.title,
            price: variant.price,
            image: variant.image || product.images[0] || '',
            quantity,
          },
        ];
      });
      setIsCartOpen(true);
      showToast(`${product.title} added to cart`);
    },
    [showToast]
  );

  const updateQuantity = useCallback((variantId: number, quantity: number) => {
    if (quantity <= 0) {
      setCart((prev) => prev.filter((i) => i.variantId !== variantId));
    } else {
      setCart((prev) =>
        prev.map((i) => (i.variantId === variantId ? { ...i, quantity } : i))
      );
    }
  }, []);

  const removeFromCart = useCallback((variantId: number) => {
    setCart((prev) => prev.filter((i) => i.variantId !== variantId));
  }, []);

  const clearCart = useCallback(() => setCart([]), []);

  const toggleWishlist = useCallback(
    (handle: string) => {
      setWishlist((prev) => {
        const exists = prev.includes(handle);
        showToast(exists ? 'Removed from wishlist' : 'Added to wishlist');
        return exists ? prev.filter((h) => h !== handle) : [...prev, handle];
      });
    },
    [showToast]
  );

  const isWishlisted = useCallback(
    (handle: string) => wishlist.includes(handle),
    [wishlist]
  );

  const toggleCompare = useCallback(
    (handle: string) => {
      setCompare((prev) => {
        const exists = prev.includes(handle);
        if (exists) {
          showToast('Removed from compare');
          return prev.filter((h) => h !== handle);
        }
        if (prev.length >= 4) {
          showToast('You can compare up to 4 products');
          return prev;
        }
        showToast('Added to compare');
        return [...prev, handle];
      });
    },
    [showToast]
  );

  const isCompared = useCallback(
    (handle: string) => compare.includes(handle),
    [compare]
  );

  const cartCount = useMemo(
    () => cart.reduce((sum, item) => sum + item.quantity, 0),
    [cart]
  );

  const cartSubtotal = useMemo(
    () => cart.reduce((sum, item) => sum + item.price * item.quantity, 0),
    [cart]
  );

  const value = useMemo<StoreContextValue>(
    () => ({
      cart,
      cartCount,
      cartSubtotal,
      isCartOpen,
      openCart: () => setIsCartOpen(true),
      closeCart: () => setIsCartOpen(false),
      addToCart,
      updateQuantity,
      removeFromCart,
      clearCart,
      wishlist,
      toggleWishlist,
      isWishlisted,
      compare,
      toggleCompare,
      isCompared,
      isCompareOpen,
      openCompare: () => setIsCompareOpen(true),
      closeCompare: () => setIsCompareOpen(false),
      quickViewProduct,
      openQuickView: (p) => setQuickViewProduct(p),
      closeQuickView: () => setQuickViewProduct(null),
      activeInstagram,
      openInstagram: (item) => setActiveInstagram(item),
      closeInstagram: () => setActiveInstagram(null),
      isNewsletterOpen,
      openNewsletter: () => setIsNewsletterOpen(true),
      closeNewsletter: () => setIsNewsletterOpen(false),
      toastMessage,
      showToast,
    }),
    [
      cart,
      cartCount,
      cartSubtotal,
      isCartOpen,
      addToCart,
      updateQuantity,
      removeFromCart,
      clearCart,
      wishlist,
      toggleWishlist,
      isWishlisted,
      compare,
      toggleCompare,
      isCompared,
      isCompareOpen,
      quickViewProduct,
      activeInstagram,
      isNewsletterOpen,
      toastMessage,
      showToast,
    ]
  );

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore(): StoreContextValue {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useStore must be used inside StoreProvider');
  return ctx;
}
