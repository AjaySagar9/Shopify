import Link from 'next/link';

export default function TermsPage() {
  return <><div className="page-breadcrumb-banner"><h1>Terms and Conditions</h1><div className="breadcrumb-links"><Link href="/">Home</Link><span>/</span><span>Terms</span></div></div><article className="editorial-container editorial-prose"><h2>Orders and availability</h2><p>Product availability, pricing, delivery charges, and estimated delivery dates are confirmed at checkout. An order is accepted when the store confirms it.</p><h2>Returns</h2><p>Return requests must follow the store’s published return policy and applicable consumer protections.</p><h2>Contact</h2><p>For questions about an order, contact our team through the <Link href="/pages/contact">contact page</Link>.</p></article></>;
}
