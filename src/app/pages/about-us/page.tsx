import React from 'react';
import Link from 'next/link';
import NewsletterSignup from '@/components/NewsletterSignup';

const promises = [
  ['Free Shipping', 'You will love at great low prices'],
  ['14 Day Returns', 'Within 30 days for an exchange.'],
  ['Premium Support', 'Outstanding premium support'],
];

const quotes = [
  'In a time of global competition, Cartier stands out by creating not just jewelry, but lasting symbols of love and prestige.',
  'In an age of limitless fashion choices, Pandora has turned jewelry into a personal storytelling medium.',
  'In a world of fast-changing trends, Tiffany & Co. continues to embody timeless elegance and customer devotion.',
];

export default function AboutUsPage() {
  return (
    <>
      <div className="about-banner"><img src="/media/slider-1-2.jpg" alt="Lamora fine jewelry" width={1920} height={860} /><div><Link href="/">Home</Link><span> / </span><span>About Us</span></div></div>
      <section className="about-philosophy section-container"><span>OUR PHILOSOPHY</span><h1>You Set The Gold Bar.<br />We Simply Strive To Meet It.</h1><p>We don’t just believe in the gold standard, we live by it. What started out as designing jewelry turned into an industry rebellion. And let’s be real, it was necessary.</p></section>
      <section id="sustainability" className="about-story section-container"><div className="about-story-image"><img src="/media/hotspot-7.jpg" alt="Lamora collection" width={1920} height={860} loading="lazy" /></div><div><h2>Everything Has A Story To Tell</h2><p>The inspiration for Lamora’s designs has always been the art of sculpting an accessory from the highest quality materials and embellishments. Years of experience culminate in pieces designed for comfort, character, and everyday wear.</p><Link href="/collections/all" className="btn-lamora-outline">Discover the collection</Link></div></section>
      <section className="about-design section-container"><div><h2>Our Designs</h2><p>We’re a 21st century company, so we use technology everywhere, especially when it comes to design. We’re also direct-to-consumer, which lets us keep a direct line of communication with our community.</p></div><img src="/media/banner-31.jpg" alt="Lamora jewelry designs" width={420} height={520} loading="lazy" /></section>
      <section id="rewards" className="about-promises section-container">{promises.map(([title, description]) => <article key={title}><span aria-hidden="true">✧</span><h2>{title}</h2><p>{description}</p></article>)}</section>
      <section className="about-quotes section-container"><h2>As Seen In</h2><div className="about-quotes-grid">{quotes.map((quote, index) => <blockquote key={quote}><strong>{['Cartier', 'Pandora', 'Tiffany & Co.'][index]}</strong><p>“{quote}”</p></blockquote>)}</div><div className="about-brands"><span>Ippolita</span><span>Foundre</span><span>Baublebar</span></div></section>
      <section className="about-newsletter"><div><span>FIRST ORDER</span><h2>Don’t Miss a Beat</h2><p>Stay Up-to-Date with Our Newsletter!</p><NewsletterSignup /></div></section>
    </>
  );
}
