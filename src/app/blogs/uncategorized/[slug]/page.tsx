import React from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { JOURNAL_SECTION } from '@/data/sections';

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = JOURNAL_SECTION.articles.find((a) => a.slug === slug);
  if (!article) notFound();

  return (
    <>
      <div className="page-breadcrumb-banner">
        <h1>{article.title}</h1>
        <div className="breadcrumb-links">
          <Link href="/">Home</Link>
          <span>/</span>
          <Link href="/blogs/uncategorized">Journal</Link>
          <span>/</span>
          <span>{article.date}</span>
        </div>
      </div>

      <article className="editorial-container">
        <img
          src={article.image}
          alt={article.alt} width={1440} height={800} loading="eager"
          fetchPriority="high"
          decoding="async"
          style={{ width: '100%', aspectRatio: '16/9', objectFit: 'cover', marginBottom: 35 }}
        />
        <div className="editorial-prose">
          {article.paragraphs.map((p, idx) => (
            <p key={idx}>{p}</p>
          ))}
        </div>
        <div style={{ marginTop: 40, borderTop: '1px solid #ededed', paddingTop: 24 }}>
          <Link href="/blogs/uncategorized" className="btn-lamora-outline">
            Back to Journal
          </Link>
        </div>
      </article>
    </>
  );
}
