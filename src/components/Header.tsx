'use client';

import React, { useState, useEffect, useMemo, useRef } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  SITE_CONFIG,
  HOME_DROPDOWN_LINKS,
  SHOP_MEGA_BANNERS,
  SHOP_MEGA_COLUMNS,
  PRODUCT_MEGA_COLUMNS,
  BLOG_MEGA_COLUMNS,
  FEATURED_MEGA_COLUMNS,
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
  const { cartCount, wishlist, openCart, openNewsletter, openCompare } = useStore();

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
      if (!isDesktopMenuPinned) setActiveDesktopMenu(null);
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

  const handleSpecialNav = (e: React.MouseEvent, href: string) => {
    if (href === '#newsletter') {
      e.preventDefault();
      openNewsletter();
    } else if (href === '#compare') {
      e.preventDefault();
      openCompare();
    }
  };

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
                      <div
                        {...desktopMenuProps('home')}
                        className={`main-menu__nav-item menu-dropdown menu-dropdown--basic ${
                          isHome ? 'active' : ''
                        } ${activeDesktopMenu === 'home' && isDesktopMenuPinned ? 'is-open' : ''} ${isDesktopMenuDismissed ? 'is-dismissed' : ''}`}
                      >
                        <Link href="/">
                          <span className="menu-item-text">Home</span>
                          <span className="menu-dropdown-chevron">
                            <i className="feather-chevron-down" />
                          </span>
                        </Link>
                        <ul className="menu-dropdown__content">
                          {HOME_DROPDOWN_LINKS.map((item) => (
                            <li key={item.label}>
                              <Link href={item.href}>{item.label}</Link>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </li>

                    {/* Shop */}
                    <li>
                      <div
                        {...desktopMenuProps('shop')}
                        className={`main-menu__nav-item menu-dropdown menu-dropdown--mega ${
                          pathname.startsWith('/collections') ? 'active' : ''
                        } ${activeDesktopMenu === 'shop' && isDesktopMenuPinned ? 'is-open' : ''} ${isDesktopMenuDismissed ? 'is-dismissed' : ''}`}
                      >
                        <Link href="/collections/all">
                          <span className="menu-item-text">Shop</span>
                          <span className="menu-dropdown-chevron">
                            <i className="feather-chevron-down" />
                          </span>
                        </Link>
                        <div className="menu-dropdown__content menu-dropdown__content--megamenu">
                          <div className="menu-row">
                            {SHOP_MEGA_BANNERS.map((banner) => (
                              <div
                                key={banner.title}
                                className="menu-row__col"
                                style={{ width: '22%', flex: '0 0 22%' }}
                              >
                                <div className="megamenu-banner">
                                  <Link href={banner.href}>
                                    <img src={banner.image} alt={banner.title} loading="lazy" decoding="async" />
                                  </Link>
                                  <div className="content">
                                    <Link className="button" href={banner.href}>
                                      {banner.title}
                                    </Link>
                                  </div>
                                </div>
                              </div>
                            ))}
                            {SHOP_MEGA_COLUMNS.map((col, idx) => (
                              <div
                                key={col.heading}
                                className="menu-row__col"
                                style={{
                                  width: idx === 2 ? '17%' : idx === 1 ? '20%' : '19%',
                                  flex: `0 0 ${idx === 2 ? '17%' : idx === 1 ? '20%' : '19%'}`,
                                }}
                              >
                                <div className="megamenu-products">
                                  <div className="megamenu-heading">
                                    <span>{col.heading}</span>
                                  </div>
                                  <ul className="menu-list">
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
                      <div
                        {...desktopMenuProps('product')}
                        className={`main-menu__nav-item menu-dropdown menu-dropdown--mega ${
                          pathname.startsWith('/products') ? 'active' : ''
                        } ${activeDesktopMenu === 'product' && isDesktopMenuPinned ? 'is-open' : ''} ${isDesktopMenuDismissed ? 'is-dismissed' : ''}`}
                      >
                        <Link href="/products/18k-gold-vermeil-lotus-birthstone">
                          <span className="menu-item-text">Product</span>
                          <span className="menu-dropdown-chevron">
                            <i className="feather-chevron-down" />
                          </span>
                        </Link>
                        <div className="menu-dropdown__content menu-dropdown__content--megamenu">
                          <div className="menu-row">
                            {PRODUCT_MEGA_COLUMNS.map((col, idx) => (
                              <div
                                key={`${col.heading}-${idx}`}
                                className="menu-row__col"
                                style={{ width: '25%', flex: '0 0 25%' }}
                              >
                                <div className="megamenu-products">
                                  <div className="megamenu-heading">
                                    <span>{col.heading}</span>
                                  </div>
                                  <ul className="menu-list">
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

                    {/* Blog */}
                    <li>
                      <div
                        {...desktopMenuProps('blog')}
                        className={`main-menu__nav-item menu-dropdown menu-dropdown--mega ${
                          pathname.startsWith('/blogs') ? 'active' : ''
                        } ${activeDesktopMenu === 'blog' && isDesktopMenuPinned ? 'is-open' : ''} ${isDesktopMenuDismissed ? 'is-dismissed' : ''}`}
                      >
                        <Link href="/blogs/uncategorized">
                          <span className="menu-item-text">Blog</span>
                          <span className="menu-dropdown-chevron">
                            <i className="feather-chevron-down" />
                          </span>
                        </Link>
                        <div className="menu-dropdown__content menu-dropdown__content--megamenu width_custom_pos">
                          <div className="menu-row">
                            <div className="menu-row__col" style={{ width: '35%', flex: '0 0 35%' }}>
                              <div className="megamenu-products">
                                <div className="megamenu-heading">
                                  <span>{BLOG_MEGA_COLUMNS[0].heading}</span>
                                </div>
                                <ul className="menu-list">
                                  {BLOG_MEGA_COLUMNS[0].items.map((item) => (
                                    <li key={item.label} className="menu__item">
                                      <Link className="menu__link" href={item.href}>
                                        {item.label}
                                      </Link>
                                    </li>
                                  ))}
                                </ul>
                              </div>
                            </div>
                            <div className="menu-row__col" style={{ width: '65%', flex: '0 0 65%' }}>
                              <div className="megamenu-blog">
                                {JOURNAL_SECTION.articles.slice(0, 2).map((article) => (
                                  <div key={article.slug} className="featured-blog__post">
                                    <div className="article__image">
                                      <Link
                                        className="article__featured-image-link"
                                        href={`/blogs/uncategorized/${article.slug}`}
                                      >
                                        <img src={article.image} alt={article.alt} loading="lazy" decoding="async" />
                                      </Link>
                                    </div>
                                    <div className="article__content">
                                      <div className="blog-category">
                                        <Link href="/blogs/uncategorized">{article.category}</Link>
                                      </div>
                                      <h2 className="article__heading">
                                        <Link href={`/blogs/uncategorized/${article.slug}`}>
                                          {article.title}
                                        </Link>
                                      </h2>
                                    </div>
                                  </div>
                                ))}
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </li>

                    {/* Featured */}
                    <li>
                      <div
                        {...desktopMenuProps('featured')}
                        className={`main-menu__nav-item menu-dropdown menu-dropdown--mega ${activeDesktopMenu === 'featured' && isDesktopMenuPinned ? 'is-open' : ''} ${isDesktopMenuDismissed ? 'is-dismissed' : ''}`}
                      >
                        <Link href="/pages/about-us">
                          <span className="menu-item-text">Featured</span>
                          <span className="menu-dropdown-chevron">
                            <i className="feather-chevron-down" />
                          </span>
                        </Link>
                        <div className="menu-dropdown__content menu-dropdown__content--megamenu">
                          <div className="menu-row">
                            {FEATURED_MEGA_COLUMNS.map((col) => (
                              <div
                                key={col.heading}
                                className="menu-row__col"
                                style={{ width: '20%', flex: '0 0 20%' }}
                              >
                                <div className="megamenu-products">
                                  <div className="megamenu-heading">
                                    <span>{col.heading}</span>
                                  </div>
                                  <ul className="menu-list">
                                    {col.items.map((item) => (
                                      <li key={item.label} className="menu__item">
                                        <Link
                                          className="menu__link"
                                          href={item.href}
                                          onClick={(e) => handleSpecialNav(e, item.href)}
                                        >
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
            <Link href="/collections/all" title="Shop">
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
              { label: 'Home', href: '/', sub: HOME_DROPDOWN_LINKS },
              {
                label: 'Shop',
                href: '/collections/all',
                sub: SHOP_MEGA_COLUMNS.flatMap((c) => c.items.slice(0, 4)),
              },
              {
                label: 'Product',
                href: '/products/18k-gold-vermeil-lotus-birthstone',
                sub: PRODUCT_MEGA_COLUMNS[0].items.slice(0, 6),
              },
              {
                label: 'Blog',
                href: '/blogs/uncategorized',
                sub: JOURNAL_SECTION.articles.map((a) => ({
                  label: a.title,
                  href: `/blogs/uncategorized/${a.slug}`,
                })),
              },
              {
                label: 'Featured',
                href: '/pages/about-us',
                sub: FEATURED_MEGA_COLUMNS[0].items,
              },
            ].map((item) => {
              const isExpanded = expandedMobileMenu === item.label;
              return (
                <div key={item.label} className="menu-mobile__nav-item">
                  <div className="mm-nav__wrapper">
                    <Link href={item.href}>{item.label}</Link>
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
                  </div>
                  {isExpanded && (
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
                        alt={p.title}
                        loading="lazy"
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
