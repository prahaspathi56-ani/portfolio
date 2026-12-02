import { ArrowUp, Github, Linkedin, Mail } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';

const FOOTER_NAV = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Expertise', href: '#expertise' },
  { label: 'Projects', href: '#projects' },
  { label: 'Journey', href: '#journey' },
  { label: 'Achievements', href: '#achievements' },
  { label: 'Contact', href: '#contact' },
];

export function FooterSection() {
  const year = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative border-t border-[var(--border-subtle)] bg-[var(--bg-secondary)]/60 py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-10 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <span className="font-mono-code text-xs tracking-[0.22em] text-[#00D9FF]">
              {siteConfig.brand.universeTitle}
            </span>
            <h2 className="mt-3 font-display text-3xl sm:text-5xl font-bold tracking-tight text-gradient-universe">
              THANK YOU FOR EXPLORING MY WORLD.
            </h2>
            <p className="mt-4 text-sm text-[var(--text-secondary)]">
              Designed &amp; Developed by Prahaspathi V S.
            </p>
          </div>

          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Back to top"
            className="group inline-flex w-fit items-center gap-2 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-5 py-3 font-mono-code text-xs tracking-[0.14em] text-[var(--text-primary)] transition-all hover:-translate-y-1 hover:border-[#00D9FF] hover:text-[#00D9FF]"
          >
            <span>BACK TO TOP</span>
            <ArrowUp className="h-4 w-4 transition-transform group-hover:-translate-y-0.5" />
          </button>
        </div>

        <div className="mt-12 flex flex-col justify-between gap-6 border-t border-[var(--border-subtle)] pt-8 md:flex-row md:items-center">
          <nav aria-label="Footer Navigation" className="flex flex-wrap gap-x-6 gap-y-2">
            {FOOTER_NAV.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="font-mono-code text-xs text-[var(--text-secondary)] transition-colors hover:text-[#00D9FF]"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex flex-wrap items-center gap-4">
            <a
              href={`mailto:${siteConfig.social.email}`}
              className="inline-flex items-center gap-2 font-mono-code text-xs text-[var(--text-secondary)] hover:text-[#00D9FF]"
            >
              <Mail className="h-3.5 w-3.5" />
              <span>{siteConfig.social.email}</span>
            </a>

            <div className="flex items-center gap-2">
              <a
                href={siteConfig.social.githubUrl}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
                className="flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--border-subtle)] text-[var(--text-secondary)] hover:border-[#655BFF] hover:text-[var(--text-primary)]"
              >
                <Github className="h-3.5 w-3.5" />
              </a>
              <a
                href={siteConfig.social.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                className="flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--border-subtle)] text-[var(--text-secondary)] hover:border-[#00D9FF] hover:text-[#00D9FF]"
              >
                <Linkedin className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>

        <p className="mt-6 font-mono-code text-[11px] text-[var(--text-secondary)]">
          © {year} Prahaspathi V S. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
