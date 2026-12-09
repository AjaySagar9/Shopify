'use client';

import React, { useState, useEffect, useMemo, useRef } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  SITE_CONFIG,
  SHOP_MEGA_BANNERS,
  SHOP_CATEGORY_COLUMNS,
} from '@/data/site';
import { PRODUCTS } from '@/data/products';
import { JOURNAL_SECTION } from '@/data/sections';
import { useStore } from '@/context/StoreContext';

export default function Header() {
  const pathname = usePathname();
  const configuredShopDomain = process.env.NEXT_PUBLIC_SHOPIFY_STORE_DOMAIN
    ?.replace('https://', '')
    .replace('http://', '');
  const shopDomain = configuredShopDomain?.endsWith('/')
    ? configuredShopDomain.slice(0, -1)
    : configuredShopDomain;
  const accountHref = shopDomain ? 'https://' + shopDomain + '/account' : '/pages/account';
  const isHome = pathname === '/';
  const { cartCount, wishlist, openCart } = useStore();

  const headerRef = useRef<HTMLElement>(null);
  const [isSticky, setIsSticky] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [expandedMobileMenu, setExpandedMobileMenu] = useState<string | null>(null);
  const [activeDesktopMenu, setActiveDesktopMenu] = useState<string | null>(null);
  const [isDesktopMenuPinned, setIsDesktopMenuPinned] = useState(false);
  const [isDesktopMenuDismissed, setIsDesktopMenuDismissed] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setIsSticky(window.scrollY > 120);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setIsSearchOpen(false);
    setIsMobileMenuOpen(false);
    setExpandedMobileMenu(null);
    setIsDesktopMenuPinned(false);
    setActiveDesktopMenu(null);
    setIsDesktopMenuDismissed(true);
  }, [pathname]);

  useEffect(() => {
    if (!isDesktopMenuPinned) return;

    const closePinnedMenu = (event: PointerEvent) => {
      if (!headerRef.current?.contains(event.target as Node)) {
        setIsDesktopMenuPinned(false);
        setActiveDesktopMenu(null);
        setIsDesktopMenuDismissed(true);
      }
    };
    const closeMenuOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsDesktopMenuPinned(false);
        setActiveDesktopMenu(null);
        setIsDesktopMenuDismissed(true);
      }
    };

    document.addEventListener('pointerdown', closePinnedMenu);
    document.addEventListener('keydown', closeMenuOnEscape);
    return () => {
      document.removeEventListener('pointerdown', closePinnedMenu);
      document.removeEventListener('keydown', closeMenuOnEscape);
    };
  }, [isDesktopMenuPinned]);

  const desktopMenuProps = (menu: string) => ({
    onMouseEnter: () => {
      setIsDesktopMenuDismissed(false);
      setActiveDesktopMenu(menu);
      setIsDesktopMenuPinned(false);
    },
    onMouseLeave: () => {
      setIsDesktopMenuPinned(false);
      setActiveDesktopMenu(null);
      setIsDesktopMenuDismissed(true);
    },
    onClickCapture: (event: React.MouseEvent<HTMLDivElement>) => {
      const target = event.target;
      if (target instanceof Element && target.closest('.main-menu__nav-item a')) {
        setIsDesktopMenuPinned(false);
        setActiveDesktopMenu(null);
        setIsDesktopMenuDismissed(true);
        return;
      }
      setIsDesktopMenuDismissed(false);
      setActiveDesktopMenu(menu);
      setIsDesktopMenuPinned(true);
    },
  });

  const matchedProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return PRODUCTS.slice(0, 4);
    return PRODUCTS.filter(
      (p) =>
        p.title.toLowerCase().includes(q) ||
        p.handle.toLowerCase().includes(q)
    ).slice(0, 8);
  }, [searchQuery]);

  const matchedArticles = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return [];
    return JOURNAL_SECTION.articles.filter((a) =>
      a.title.toLowerCase().includes(q)
    );
  }, [searchQuery]);

  return (
    <header
      ref={headerRef}
      className={`bwp-header header_2 ${isHome ? 'header-absolute' : 'is-inner-page'} ${
        isSticky ? 'sticky' : ''
      }`}
    >
      {/* Desktop Header */}
      <div className="header-desktop">
        <h1 className="d-none">{SITE_CONFIG.name}</h1>
        <div className="container">
          <div className="header-center__inner">
            <div className="header-logo">
              <Link href="/" className="header-logo__link">
                <img
                  className="header-logo__img logo-home"
                  src={SITE_CONFIG.logoWhite}
                  alt={SITE_CONFIG.name}
                  width={485}
                  height={106}
                />
                <img
                  className="header-logo__img logo-main"
                  src={SITE_CONFIG.logoDark}
                  alt={SITE_CONFIG.name}
                  width={485}
                  height={106}
                />
              </Link>
            </div>

            <div className="header-left">
              <div className="main-menu">
                <nav className="main-menu__wrap" aria-label="Main navigation">
                  <ul className="main-menu__nav">
                    {/* Home */}
                    <li>
                      <div className={`main-menu__nav-item ${isHome ? 'active' : ''}`}>
                        <Link href="/">
                          <span className="menu-item-text">Home</span>
                        </Link>
                      </div>
                    </li>

                    {/* Shop */}
                    <li>
                      <div
                        {...desktopMenuProps('shop')}
                        className={`main-menu__nav-item menu-dropdown menu-dropdown--mega ${
                          (pathname === '/collections' || (pathname.startsWith('/collections/') && pathname !== '/collections/all')) ? 'active' : ''
                        } ${activeDesktopMenu === 'shop' && isDesktopMenuPinned ? 'is-open' : ''} ${isDesktopMenuDismissed ? 'is-dismissed' : ''}`}
                      >
                        <Link href="/collections">
                          <span className="menu-item-text">Shop</span>
                          <span className="menu-dropdown-chevron">
                            <i className="feather-chevron-down" />
                          </span>
                        </Link>
                        <div className="menu-dropdown__content menu-dropdown__content--megamenu shop-megamenu">
                          <div className="menu-row shop-megamenu__row">
                            {SHOP_MEGA_BANNERS.map((banner) => (
                              <div
                                key={banner.title}
                                className="menu-row__col shop-megamenu__banner-column"
                              >
                                <div className="megamenu-banner">
                                  <Link href={banner.href}>
                                    <img src={banner.image} alt={banner.title} width={360} height={390} loading="lazy" decoding="async" />
                                  </Link>
                                  <div className="content">
                                    <Link className="button" href={banner.href}>
                                      {banner.title}
                                    </Link>
                                  </div>
                                </div>
                              </div>
                            ))}
                            {SHOP_CATEGORY_COLUMNS.map((col) => (
                              <div
                                key={col.heading}
                                className="menu-row__col shop-megamenu__categories-column"
                              >
                                <div className="megamenu-products">
                                  <div className="megamenu-heading">
                                    <span>{col.heading}</span>
                                  </div>
                                  <ul className="menu-list shop-megamenu__categories-list">
                                    {col.items.map((item) => (
                                      <li key={item.label} className="menu__item">
                                        <Link className="menu__link" href={item.href}>
                                          {item.label}
                                          {item.badge && (
                                            <span className={item.badge.toLowerCase()}>
                                              {item.badge}
                                            </span>
                                          )}
                                        </Link>
                                      </li>
                                    ))}
                                  </ul>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    </li>

                    {/* Product */}
                    <li>
                      <div className={`main-menu__nav-item ${pathname === '/collections/all' ? 'active' : ''}`}>
                        <Link href="/collections/all">
                          <span className="menu-item-text">Product</span>
                        </Link>
                      </div>
                    </li>

                    {/* Blog */}
                    <li>
                      <div className={`main-menu__nav-item ${pathname.startsWith('/blogs') ? 'active' : ''}`}>
                        <Link href="/blogs/uncategorized">
                          <span className="menu-item-text">Blog</span>
                        </Link>
                      </div>
                    </li>

                    {/* Featured */}
                    <li>
                      <div className="main-menu__nav-item">
                        <Link href="/pages/about-us">
                          <span className="menu-item-text">Featured</span>
                        </Link>
                      </div>
                    </li>
                  </ul>
                </nav>
              </div>
            </div>

            {/* Right Icons */}
            <div className="header-right">
              <div className="header-page-link">
                <button
                  type="button"
                  className="search-toggle"
                  aria-label="Search"
                  onClick={() => setIsSearchOpen(true)}
                >
                  <i className="icon-search" />
                </button>
                <div className="header-account">
                  <Link className="login-account" href={accountHref} aria-label="Account">
                    <i className="icon-account" />
                  </Link>
                </div>
                <Link className="wishlist" href="/pages/wishlist" aria-label="Wishlist">
                  <i className="icon-wishlist" />
                  {wishlist.length > 0 && <span className="count">{wishlist.length}</span>}
                </Link>
                <div className="header-cart">
                  <button
                    type="button"
                    className="header-cart__link"
                    aria-label="Open Cart"
                    onClick={openCart}
                  >
                    <span className="header-cart__count">{cartCount}</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Header */}
      <div className="header-mobile">
        <div className="header-top-mobile">
          <div className="container">
            <div className="header-center__inner">
              <div className="button-menu">
                <button
                  className="menu-mobile__btn"
                  type="button"
                  aria-label="Open menu"
                  onClick={() => setIsMobileMenuOpen(true)}
                >
                  <i className="feather-menu" />
                </button>
                <button
                  type="button"
                  className="search-toggle"
                  aria-label="Search"
                  onClick={() => setIsSearchOpen(true)}
                >
                  <i className="icon-search" />
                </button>
              </div>
              <div className="header-logo">
                <Link href="/" className="header-logo__link">
                  <img
                    className="header-logo__img"
                    src={SITE_CONFIG.logoDark}
                    alt={SITE_CONFIG.name}
                    width={485}
                    height={106}
                  />
                </Link>
              </div>
              <div className="header-right">
                <Link href="/pages/wishlist" className="wishlist" aria-label="Wishlist">
                  <i className="icon-wishlist" />
                  {wishlist.length > 0 && <span className="count">{wishlist.length}</span>}
                </Link>
                <button
                  type="button"
                  className="header-cart__link"
                  aria-label="Cart"
                  onClick={openCart}
                >
                  <span className="header-cart__count">{cartCount}</span>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Mobile Bottom Fixed Bar */}
        <div className="header-bottom-fixed">
          <div className="home-mobile">
            <Link href="/" title="Home">
              <i className="feather-home" />
              <span>Home</span>
            </Link>
          </div>
          <div className="shop-mobile">
            <Link href="/collections" title="Shop">
              <i className="feather-grid" />
              <span>Shop</span>
            </Link>
          </div>
          <div className="account-mobile">
            <Link href={accountHref} title="Account">
              <i className="icon-account" />
              <span>Account</span>
            </Link>
          </div>
          <div className="wishlist-mobile">
            <Link href="/pages/wishlist" title="Wishlist">
              <i className="feather-heart" />
              <span>Wishlist</span>
            </Link>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      <div className={`menu-mobile ${isMobileMenuOpen ? 'active' : ''}`}>
        <div
          className="menu-mobile__overlay"
          onClick={() => setIsMobileMenuOpen(false)}
        />
        <div className="menu-mobile__inner">
          <div className="menu-mobile__close">
            <button
              type="button"
              className="drawer__close-button"
              aria-label="Close menu"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              &times;
            </button>
          </div>
          <div className="menu-mobile__nav">
            {[
              { label: 'Home', href: '/', sub: [] },
              {
                label: 'Shop',
                href: '/collections',
                sub: SHOP_CATEGORY_COLUMNS.flatMap((column) => column.items),
              },
              {
                label: 'Product',
                href: '/collections/all',
                sub: [],
              },
              {
                label: 'Blog',
                href: '/blogs/uncategorized',
                sub: [],
              },
              {
                label: 'Featured',
                href: '/pages/about-us',
                sub: [],
              },
            ].map((item) => {
              const isExpanded = expandedMobileMenu === item.label;
              return (
                <div key={item.label} className="menu-mobile__nav-item">
                  <div className="mm-nav__wrapper">
                    <Link href={item.href}>{item.label}</Link>
                    {item.sub.length > 0 && (
                      <button
                        type="button"
                        className="mm-nav__btn"
                        aria-label={`Toggle ${item.label}`}
                        onClick={() =>
                          setExpandedMobileMenu(isExpanded ? null : item.label)
                        }
                      >
                        <i className={isExpanded ? 'feather-chevron-down' : 'feather-chevron-right'} />
                      </button>
                    )}
                  </div>
                  {isExpanded && item.sub.length > 0 && (
                    <div className="mm-nav__sublist">
                      {item.sub.map((s) => (
                        <Link key={s.label} href={s.href}>
                          {s.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Search Overlay */}
      <div className={`content-search-toggle ${isSearchOpen ? 'active' : ''}`}>
        <div
          className="close-search-toggle"
          onClick={() => setIsSearchOpen(false)}
        />
        <div className="contents-search">
          <div className="contents-search-top">
            <button
              type="button"
              className="close-search"
              aria-label="Close search"
              onClick={() => setIsSearchOpen(false)}
            >
              &times;
            </button>
            <div className="search-modal__form">
              <div className="field">
                <input
                  className="search__input field__input"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search product"
                  autoFocus={isSearchOpen}
                />
                <i className="icon-search" />
              </div>
              <div className="predictive-search-content">
                <div className="predictive-search-grid">
                  {matchedProducts.map((p) => (
                    <Link
                      key={p.handle}
                      href={`/products/${p.handle}`}
                      style={{ display: 'block' }}
                      onClick={() => setIsSearchOpen(false)}
                    >
                      <img
                        src={p.images[0]}
                        alt={p.title} width={800} height={1000} loading="lazy"
                        decoding="async"
                        style={{ aspectRatio: '4/5', objectFit: 'cover', marginBottom: 8 }}
                      />
                      <div style={{ fontSize: 14, color: '#000' }}>{p.title}</div>
                      <div style={{ fontSize: 14, color: '#7e7e84' }}>
                        ${p.price.toFixed(2)}
                      </div>
                    </Link>
                  ))}
                </div>
                {matchedArticles.length > 0 && (
                  <div style={{ marginTop: 24, borderTop: '1px solid #ededed', paddingTop: 16 }}>
                    <div style={{ fontSize: 13, textTransform: 'uppercase', marginBottom: 10 }}>
                      Journal Articles
                    </div>
                    {matchedArticles.map((a) => (
                      <Link
                        key={a.slug}
                        href={`/blogs/uncategorized/${a.slug}`}
                        style={{ display: 'block', marginBottom: 6, color: '#000' }}
                        onClick={() => setIsSearchOpen(false)}
                      >
                        {a.title}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
