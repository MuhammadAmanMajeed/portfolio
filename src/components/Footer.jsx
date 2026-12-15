import { ArrowUp } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';

export default function Footer() {
  const { profile } = PORTFOLIO_DATA;

  return (
    <footer
      className="border-t py-8"
      style={{
        backgroundColor: 'var(--bg-elevated)',
        borderColor: 'var(--border)',
      }}
    >
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 text-sm sm:flex-row sm:px-6">
        <p style={{ color: 'var(--text-muted)' }}>
          © {new Date().getFullYear()} {profile.name}. Built with React &amp; Tailwind CSS.
        </p>

        <a
          href="#top"
          className="inline-flex items-center gap-1.5 font-medium transition-opacity hover:opacity-80"
          style={{ color: 'var(--accent)' }}
        >
          <span>Back to top</span>
          <ArrowUp className="h-4 w-4" />
        </a>
      </div>
    </footer>
  );
}

