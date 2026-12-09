import React from 'react';
import Link from 'next/link';

export default function NotFoundPage() {
  return (
    <div className="editorial-container" style={{ textAlign: 'center', padding: '100px 15px' }}>
      <h1 style={{ fontSize: 64, lineHeight: '72px', marginBottom: 15 }}>404</h1>
      <p style={{ marginBottom: 30 }}>
        Oops! The page you are looking for could not be found.
      </p>
      <Link href="/" className="btn-lamora-dark">
        Back to Home
      </Link>
    </div>
  );
}
