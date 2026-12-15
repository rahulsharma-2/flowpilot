import type { Metadata } from 'next';
import Link from 'next/link';
import { Brand } from '@/components/brand';
import { ThemeToggle } from '@/components/theme-toggle';

export const metadata: Metadata = {
  title: 'Careers',
  description:
    'Build thoughtful digital experiences and systems with FlowPilot.',
  alternates: { canonical: '/careers' },
};

export default function CareersPage() {
  return (
    <>
      <header className="container privacy-nav">
        <Brand />
        <ThemeToggle />
      </header>
      <main id="main" className="container privacy-page">
        <p className="eyebrow">CAREERS AT FLOWPILOT</p>
        <h1>Build what comes next.</h1>
        <p>
          We’re building a world-class agency for businesses ready to grow —
          combining thoughtful design, useful technology and a human approach.
        </p>
        <h2>Good work, built together.</h2>
        <p>
          We value curiosity, clear communication and people who care about the
          details. Whether your craft is design, development, automation or
          something in between, we believe the best ideas get better when we
          share them.
        </p>
        <h2>Let’s start a conversation.</h2>
        <p>
          Interested in working with us? Tell us a little about yourself, your
          work and what you’d love to build. Reach out at{' '}
          <a href="mailto:careers@flowpilotautomation.in">
            careers@flowpilotautomation.in
          </a>
          .
        </p>
        <p>
          <Link href="/">← Back to FlowPilot</Link>
        </p>
      </main>
    </>
  );
}
