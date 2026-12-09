import React from 'react';
import Link from 'next/link';
import { JOURNAL_SECTION } from '@/data/sections';

export default function FromTheJournal() {
  return (
    <section className="wpbingo-section wpbingo-custom-section overflow-hidden journal-section">
      <div className="section-container" style={{ maxWidth: '1470px' }}>
        <h3 className="section-heading-45">{JOURNAL_SECTION.title}</h3>
        <div className="wpbingo-block wpbingo-widget--featured-blog">
          <div className="journal-grid">
            {JOURNAL_SECTION.articles.map((article) => (
              <div key={article.slug} className="featured-blog__post">
                <article className="article">
                  <div className="article__image">
                    <Link
                      className="article__featured-image-link"
                      href={`/blogs/uncategorized/${article.slug}`}
                    >
                      <div className="article__featured-image-wrapper">
                        <img
                          className="article__featured-image"
                          src={article.image}
                          alt={article.alt}
                          loading="lazy"
                          decoding="async"
                        />
                      </div>
                    </Link>
                  </div>
                  <div className="article__content">
                    <h2 className="article__heading">
                      <Link
                        className="article__heading-link"
                        href={`/blogs/uncategorized/${article.slug}`}
                      >
                        {article.title}
                      </Link>
                    </h2>
                    <div className="article__meta">
                      <span className="article__meta-date">
                        <time dateTime={article.isoDate} className="date">
                          {article.date}
                        </time>
                      </span>
                    </div>
                  </div>
                </article>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
