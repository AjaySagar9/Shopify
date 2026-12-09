import React from 'react';
import Link from 'next/link';

const questions = [
  ['When do I receive my order?', 'When placing your order, the expected shipping date is shown on the product and at checkout. The same delivery estimate is included in the order confirmation.'],
  ['I now see a longer delivery time for part of my order. How can I cancel it?', 'If the delivery estimate changes, contact our customer service to cancel an item before it ships. Once an order has shipped, it can no longer be cancelled.'],
  ['When will I receive the invoice for my order?', 'After payment, you can request an invoice from customer service. If customer accounts are enabled for your store, invoices can also be found with your order history.'],
];

const groups = ['The order', 'Shipment', 'The order', 'Returns, exchanges and complaints'];

export default function FaqsPage() {
  return <>
    <div className="page-breadcrumb-banner"><h1>Faqs</h1><div className="breadcrumb-links"><Link href="/">Home</Link><span>/</span><span>Faqs</span></div></div>
    <div className="editorial-container faq-reference-content">{groups.map((group, groupIndex) => <section key={`${group}-${groupIndex}`}><h2>{String(groupIndex + 1).padStart(2, '0')}. {group}</h2>{questions.map(([question, answer]) => <details className="faq-item" key={`${groupIndex}-${question}`}><summary>{question}<span>+</span></summary><p>{answer}</p></details>)}</section>)}</div>
  </>;
}
