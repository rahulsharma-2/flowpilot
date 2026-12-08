import type { Metadata } from 'next';
import Link from 'next/link';
import { Brand } from '@/components/brand';
import { ThemeToggle } from '@/components/theme-toggle';
import { EXTRA_FAQS, FAQS } from '@/lib/content';

export const metadata: Metadata = {
  title: 'Frequently asked questions',
  alternates: { canonical: '/faq' },
};

export default function FaqPage() {
  return (
    <>
      <header className="container privacy-nav">
        <Brand />
        <ThemeToggle />
      </header>
      <main id="main" className="container faq-page">
        <p className="eyebrow">THE DETAILS, MADE SIMPLE</p>
        <h1>
          Frequently asked <span>questions.</span>
        </h1>
        <p>Everything you might want to know before we get started.</p>
        <div className="faqs">
          {[...FAQS, ...EXTRA_FAQS].map((faq) => (
            <details key={faq.question}>
              <summary>
                {faq.question}
                <span aria-hidden="true">+</span>
              </summary>
              <p>{faq.answer}</p>
            </details>
          ))}
        </div>
        <p>
          Still have a question?{' '}
          <Link className="text-link" href="/#contact">
            Let’s talk ↗
          </Link>
        </p>
        <Link className="text-link" href="/">
          ← Back to FlowPilot
        </Link>
      </main>
    </>
  );
}
