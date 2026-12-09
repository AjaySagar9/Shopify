'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  SITE_CONFIG,
  FOOTER_INFORMATION_LINKS,
  FOOTER_ABOUT_LINKS,
} from '@/data/site';
import { useStore } from '@/context/StoreContext';
import SectionDivider from './SectionDivider';

export default function Footer() {
  const [email, setEmail] = useState('');
  const { showToast } = useStore();

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    try {
      const response = await fetch('/api/newsletter', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || 'Could not subscribe.');
      showToast('You’re subscribed to Lamora updates.');
      setEmail('');
    } catch (error) {
      showToast(error instanceof Error ? error.message : 'Could not subscribe.');
    }
  };

  return (
    <footer className="bwp-footer have-menu-bottom">
      <SectionDivider />

      {/* Top Logo + Social Icons */}
      <section className="footer-top-brand">
        <div className="section-container" style={{ maxWidth: '1470px' }}>
          <div className="footer-top-brand__row">
            <div className="footer-top-brand__logo">
              <Link href="/">
                <img
                  src={SITE_CONFIG.logoDark}
                  alt={SITE_CONFIG.brand}
                  width={485}
                  height={106}
                  loading="lazy"
                  decoding="async"
                />
              </Link>
            </div>
            <ul className="social-icons">
              <li>
                <a href="#facebook" aria-label="Facebook" title="Lamora on Facebook">
                  <svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 640 640">
                    <path d="M240 363.3L240 576L356 576L356 363.3L442.5 363.3L460.5 265.5L356 265.5L356 230.9C356 179.2 376.3 159.4 428.7 159.4C445 159.4 458.1 159.8 465.7 160.6L465.7 71.9C451.4 68 416.4 64 396.2 64C289.3 64 240 114.5 240 223.4L240 265.5L174 265.5L174 363.3L240 363.3z" />
                  </svg>
                  <span>Facebook</span>
                </a>
              </li>
              <li>
                <a href="#twitter" aria-label="Twitter" title="Lamora on Twitter">
                  <svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 640 640">
                    <path d="M453.2 112L523.8 112L369.6 288.2L551 528L409 528L297.7 382.6L170.5 528L99.8 528L264.7 339.5L90.8 112L236.4 112L336.9 244.9L453.2 112zM428.4 485.8L467.5 485.8L215.1 152L173.1 152L428.4 485.8z" />
                  </svg>
                  <span>Twitter</span>
                </a>
              </li>
              <li>
                <a href="#whatsapp" aria-label="WhatsApp" title="Lamora on WhatsApp">
                  <svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 640 640">
                    <path d="M476.9 161.1C435 119.1 379.2 96 319.9 96C197.5 96 97.9 195.6 97.9 318C97.9 357.1 108.1 395.3 127.5 429L96 544L213.7 513.1C246.1 530.8 282.6 540.1 319.8 540.1L319.9 540.1C442.2 540.1 544 440.5 544 318.1C544 258.8 518.8 203.1 476.9 161.1zM319.9 502.7C286.7 502.7 254.2 493.8 225.9 477L219.2 473L149.4 491.3L168 423.2L163.6 416.2C145.1 386.8 135.4 352.9 135.4 318C135.4 216.3 218.2 133.5 320 133.5C369.3 133.5 415.6 152.7 450.4 187.6C485.2 222.5 506.6 268.8 506.5 318.1C506.5 419.9 421.6 502.7 319.9 502.7zM421.1 364.5C415.6 361.7 388.3 348.3 383.2 346.5C378.1 344.6 374.4 343.7 370.7 349.3C367 354.9 356.4 367.3 353.1 371.1C349.9 374.8 346.6 375.3 341.1 372.5C308.5 356.2 287.1 343.4 265.6 306.5C259.9 296.7 271.3 297.4 281.9 276.2C283.7 272.5 282.8 269.3 281.4 266.5C280 263.7 268.9 236.4 264.3 225.3C259.8 214.5 255.2 216 251.8 215.8C248.6 215.6 244.9 215.6 241.2 215.6C237.5 215.6 231.5 217 226.4 222.5C221.3 228.1 207 241.5 207 268.8C207 296.1 226.9 322.5 229.6 326.2C232.4 329.9 268.7 385.9 324.4 410C359.6 425.2 373.4 426.5 391 423.9C401.7 422.3 423.8 410.5 428.4 397.5C433 384.5 433 373.4 431.6 371.1C430.3 368.6 426.6 367.2 421.1 364.5z" />
                  </svg>
                  <span>WhatsApp</span>
                </a>
              </li>
              <li>
                <a className="social-tiktok" href="#tiktok" aria-label="Tiktok" title="Lamora on Tiktok">
                  <svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 640 640">
                    <path d="M544.5 273.9C500.5 274 457.5 260.3 421.7 234.7L421.7 413.4C421.7 446.5 411.6 478.8 392.7 506C373.8 533.2 347.1 554 316.1 565.6C285.1 577.2 251.3 579.1 219.2 570.9C187.1 562.7 158.3 545 136.5 520.1C114.7 495.2 101.2 464.1 97.5 431.2C93.8 398.3 100.4 365.1 116.1 336C131.8 306.9 156.1 283.3 185.7 268.3C215.3 253.3 248.6 247.8 281.4 252.3L281.4 342.2C266.4 337.5 250.3 337.6 235.4 342.6C220.5 347.6 207.5 357.2 198.4 369.9C189.3 382.6 184.4 398 184.5 413.8C184.6 429.6 189.7 444.8 199 457.5C208.3 470.2 221.4 479.6 236.4 484.4C251.4 489.2 267.5 489.2 282.4 484.3C297.3 479.4 310.4 469.9 319.6 457.2C328.8 444.5 333.8 429.1 333.8 413.4L333.8 64L421.8 64C421.7 71.4 422.4 78.9 423.7 86.2C426.8 102.5 433.1 118.1 442.4 131.9C451.7 145.7 463.7 157.5 477.6 166.5C497.5 179.6 520.8 186.6 544.6 186.6L544.6 274z" />
                  </svg>
                  <span>Tiktok</span>
                </a>
              </li>
            </ul>
          </div>
        </div>
      </section>

      <SectionDivider />

      {/* Main 3-Column Footer */}
      <section className="wpbingo-footer-section overflow-hidden">
        <div className="section-container" style={{ maxWidth: '1470px' }}>
          <div className="section-content">
            {/* Business Contact */}
            <div className="footer-col-contact">
              <h3 className="footer-block-title">{SITE_CONFIG.contact.title}</h3>
              <div className="footer-contact-line">{SITE_CONFIG.contact.address}</div>
              <div className="footer-contact-line">{SITE_CONFIG.contact.phone}</div>
              <div className="footer-contact-line footer-contact-line--spaced">
                {SITE_CONFIG.contact.email}
              </div>
              <Link
                className="footer-direction-link"
                href={SITE_CONFIG.contact.directionHref}
              >
                {SITE_CONFIG.contact.directionLabel}
              </Link>
            </div>

            {/* Subscribe Newsletter */}
            <div className="footer-col-newsletter">
              <h3 className="footer-block-title">{SITE_CONFIG.newsletter.title}</h3>
              <p className="footer-newsletter-desc">
                {SITE_CONFIG.newsletter.description}
              </p>
              <form className="newsletter-form" onSubmit={handleSubscribe}>
                <div className="newsletter-form__wrap">
                  <input
                    className="newsletter-form__input"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder={SITE_CONFIG.newsletter.placeholder}
                    required
                  />
                  <button className="newsletter-form__submit" type="submit">
                    <span>{SITE_CONFIG.newsletter.submitLabel}</span>
                  </button>
                </div>
              </form>
            </div>

            {/* Information & About Us */}
            <div className="footer-col-links">
              <div className="footer-links-inner">
                <div className="footer-links-col-info">
                  <h3 className="footer-block-title">Infomation</h3>
                  <ul className="bwp-list_link">
                    {FOOTER_INFORMATION_LINKS.map((item) => (
                      <li key={item.label}>
                        <Link href={item.href}>{item.label}</Link>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="footer-links-col-about">
                  <h3 className="footer-block-title">About Us</h3>
                  <ul className="bwp-list_link">
                    {FOOTER_ABOUT_LINKS.map((item) => (
                      <li key={item.label}>
                        <Link href={item.href}>{item.label}</Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <SectionDivider />

      {/* Bottom Copyright Bar */}
      <section className="footer-bottom-bar">
        <div className="section-container" style={{ maxWidth: '1470px' }}>
          <div className="footer-bottom-bar__row">
            <div className="footer-bottom-bar__copy">
              © 2026 <Link href="/">Lamora</Link>. All rights reserved.
            </div>
            <div className="footer-bottom-bar__payment">
              <img
                src={SITE_CONFIG.paymentImage}
                alt="Accepted payment methods"
                width={258}
                height={24}
                loading="lazy"
                decoding="async"
              />
            </div>
          </div>
        </div>
      </section>
    </footer>
  );
}
