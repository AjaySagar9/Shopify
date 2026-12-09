import { NextResponse } from 'next/server';

interface CheckoutLine {
  variantId: number;
  quantity: number;
}

export async function POST(request: Request) {
  const domain = process.env.SHOPIFY_STORE_DOMAIN?.replace(/^https?:\/\//, '').replace(/\/$/, '');
  const token = process.env.SHOPIFY_STOREFRONT_ACCESS_TOKEN;
  if (!domain || !token) {
    return NextResponse.json({ error: 'Shopify checkout is not connected. Add SHOPIFY_STORE_DOMAIN and SHOPIFY_STOREFRONT_ACCESS_TOKEN to the server environment.' }, { status: 503 });
  }

  let lines: CheckoutLine[];
  try {
    const body = await request.json();
    if (!Array.isArray(body.lines) || body.lines.length === 0) throw new Error('Add an item before checking out.');
    lines = body.lines.map((line: CheckoutLine) => ({ variantId: Number(line.variantId), quantity: Number(line.quantity) }));
    if (lines.some((line) => !Number.isSafeInteger(line.variantId) || line.variantId < 1 || !Number.isSafeInteger(line.quantity) || line.quantity < 1 || line.quantity > 99)) throw new Error('Cart contains an invalid item or quantity.');
  } catch (error) {
    return NextResponse.json({ error: error instanceof Error ? error.message : 'Invalid checkout request.' }, { status: 400 });
  }

  const query = `mutation CreateCart($input: CartInput!) { cartCreate(input: $input) { cart { checkoutUrl } userErrors { field message } } }`;
  const response = await fetch(`https://${domain}/api/2026-10/graphql.json`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'X-Shopify-Storefront-Access-Token': token },
    body: JSON.stringify({ query, variables: { input: { lines: lines.map((line) => ({ merchandiseId: `gid://shopify/ProductVariant/${line.variantId}`, quantity: line.quantity })) } } }),
    cache: 'no-store',
  });

  if (!response.ok) return NextResponse.json({ error: 'Shopify could not create a checkout. Please try again shortly.' }, { status: 502 });
  const result = await response.json();
  const cart = result?.data?.cartCreate?.cart;
  const userErrors = result?.data?.cartCreate?.userErrors || [];
  if (!cart?.checkoutUrl || userErrors.length) return NextResponse.json({ error: userErrors[0]?.message || 'Shopify did not return a checkout link.' }, { status: 422 });
  return NextResponse.json({ checkoutUrl: cart.checkoutUrl });
}
