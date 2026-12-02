import content from '../data/portfolioContent.json';
import { CountUpValue, SectionReveal } from '../animations/Reveal';

export function CountersSection() {
  return (
    <section aria-label="Verified Resume Statistics" className="relative py-14 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionReveal className="glass-panel rounded-3xl p-6 sm:p-10 border-[#655BFF]/25">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-2">
            <span className="font-mono-code text-xs tracking-[0.22em] uppercase text-[#00D9FF]">
              CODING METRICS AT A GLANCE
            </span>
            <span className="font-mono-code text-[11px] text-[var(--text-secondary)]">
              Verified Resume Figures
            </span>
          </div>

          <div className="grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-5">
            {content.counters.map((item, idx) => (
              <div
                key={item.id}
                className={`flex flex-col justify-between rounded-2xl border border-[var(--border-subtle)] bg-white/[0.02] p-5 transition-colors hover:border-[#655BFF]/50 ${
                  idx === content.counters.length - 1 ? 'col-span-2 sm:col-span-1' : ''
                }`}
              >
                <div className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-gradient-accent">
                  <CountUpValue target={item.value} suffix={item.suffix} />
                </div>
                <div className="mt-3">
                  <p className="text-xs sm:text-sm font-medium text-[var(--text-primary)] leading-snug">
                    {item.label}
                  </p>
                  <span className="mt-1 inline-block font-mono-code text-[10px] tracking-[0.16em] uppercase text-[var(--text-secondary)]">
                    {item.platform}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </SectionReveal>
      </div>
    </section>
  );
}
