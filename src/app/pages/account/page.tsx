import Link from 'next/link';

export default function AccountPage() {
  const configuredDomain = process.env.NEXT_PUBLIC_SHOPIFY_STORE_DOMAIN?.replace('https://', '').replace('http://', '');
  const domain = configuredDomain?.endsWith('/') ? configuredDomain.slice(0, -1) : configuredDomain;
  return <>
    <div className="page-breadcrumb-banner"><h1>My Account</h1><div className="breadcrumb-links"><Link href="/">Home</Link><span>/</span><span>Account</span></div></div>
    <div className="editorial-container account-page"><h2>Welcome to Lamora</h2>{domain ? <><p>Sign in to view your orders and manage your account.</p><a className="btn-lamora-dark" href={`https://${domain}/account`}>Sign in to your account</a></> : <><p>Customer accounts connect through your Shopify store. Add <code>NEXT_PUBLIC_SHOPIFY_STORE_DOMAIN</code> to enable sign in.</p><Link className="btn-lamora-dark" href="/collections/all">Continue shopping</Link></>}<div className="account-quick-links"><Link href="/cart">Order history</Link><Link href="/pages/wishlist">Wishlist</Link></div></div>
  </>;
}
