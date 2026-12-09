'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { JOURNAL_SECTION } from '@/data/sections';

const CATEGORIES = [
  ['Bridal Jewelry', 'bridal-jewelry'], ['Diamonds', 'news'], ['Earrings', 'earrings'],
  ['Pearls', 'pearls'], ['Storage Tips', 'storage-tips'], ['Uncategorized', 'uncategorized'],
] as const;
const TAGS = ['Camping Fitness', 'Food', 'Life Style', 'Mimimal', 'Survival Tips', 'Travel Stories'];

export default function BlogArchive({ handle = 'uncategorized' }: { handle?: string }) {
  const [query, setQuery] = useState('');
  const articles = useMemo(() => handle === 'uncategorized' ? JOURNAL_SECTION.articles.filter((article) =>
    article.title.toLowerCase().includes(query.toLowerCase()) || article.paragraphs.join(' ').toLowerCase().includes(query.toLowerCase())
  ) : [], [query, handle]);
  const title = handle === 'uncategorized' ? 'Blogs' : (CATEGORIES.find((item) => item[1] === handle)?.[0] || 'Blogs');

  return <>
    <section className="blog-category-banner"><h1>{title}</h1><nav aria-label="Blog categories">{CATEGORIES.map(([label, slug]) => <Link href={`/blogs/${slug}`} key={slug} className={handle === slug ? 'active' : ''}>{label}</Link>)}</nav></section>
    <div className="blog-reference-layout">
      <aside className="blog-reference-sidebar">
        <section><h2>Search</h2><form onSubmit={(event) => event.preventDefault()} className="blog-search"><input type="search" placeholder="Search…" aria-label="Search articles" value={query} onChange={(event) => setQuery(event.target.value)} /><button type="submit" aria-label="Search">⌕</button></form></section>
        <section><h2>Categories</h2><ul>{CATEGORIES.map(([label, slug]) => <li key={slug}><Link href={`/blogs/${slug}`}>{label}</Link></li>)}</ul></section>
        <section><h2>Related Articles</h2><ul>{JOURNAL_SECTION.articles.map((article) => <li key={article.slug}><Link href={`/blogs/uncategorized/${article.slug}`}>{article.title}</Link><small>{article.date}</small></li>)}</ul></section>
        <section><h2>Articles Tags</h2><ul className="blog-tag-list">{TAGS.map((tag) => <li key={tag}><button type="button" onClick={() => setQuery(tag)}>{tag}</button></li>)}</ul></section>
      </aside>
      <main className="blog-reference-list">{articles.length ? articles.map((article) => <article className="blog-reference-card" key={article.slug}><Link href={`/blogs/uncategorized/${article.slug}`} className="blog-reference-card-image"><img src={article.image} alt={article.alt} width={1440} height={800} loading="lazy" /></Link><div className="blog-reference-card-body"><span>{article.date} · <Link href="/blogs/uncategorized">Uncategorized</Link></span><h2><Link href={`/blogs/uncategorized/${article.slug}`}>{article.title}</Link></h2><p>{article.paragraphs[0]}</p><Link href={`/blogs/uncategorized/${article.slug}`} className="btn-lamora-outline">Read More</Link></div></article>) : <p>{handle === 'uncategorized' ? 'No articles match your search.' : 'No published articles in this category yet.'}</p>}</main>
    </div>
  </>;
}
