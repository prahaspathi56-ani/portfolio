import { useState } from 'react';
import { BrainCircuit, Code2, Database } from 'lucide-react';
import content from '../data/portfolioContent.json';
import { SectionHeader, SectionReveal } from '../animations/Reveal';

const PILLAR_ICONS = [Database, BrainCircuit, Code2];

export function IntroSection() {
  const { introSection } = content;
  const [activeIdx, setActiveIdx] = useState(0);

  return (
    <section id="intro" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="CORE PHILOSOPHY"
          title={introSection.headline}
          subtitle={introSection.support}
        />

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {introSection.pillars.map((pillar, idx) => {
            const Icon = PILLAR_ICONS[idx] || Database;
            const isSelected = activeIdx === idx;
            return (
              <SectionReveal key={pillar.number} delay={idx * 0.08}>
                <button
                  type="button"
                  onMouseEnter={() => setActiveIdx(idx)}
                  onClick={() => setActiveIdx(idx)}
                  className={`group relative flex h-full w-full flex-col justify-between rounded-2xl p-7 text-left glass-panel glass-panel-hover ${
                    isSelected ? 'border-[#655BFF]/60 shadow-[0_20px_50px_-24px_rgba(101,91,255,0.4)]' : ''
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="font-mono-code text-xs tracking-[0.2em] text-[#00D9FF]">
                        {pillar.number}
                      </span>
                      <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#655BFF]/30 bg-[#655BFF]/10 text-[#A78BFA] transition-transform duration-300 group-hover:scale-110">
                        <Icon className="h-5 w-5" />
                      </div>
                    </div>

                    <h3 className="mt-6 font-display text-xl font-bold tracking-tight text-[var(--text-primary)]">
                      {pillar.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                      {pillar.description}
                    </p>
                  </div>

                  <div className="mt-7 flex flex-wrap gap-2">
                    {pillar.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-lg border border-[var(--border-subtle)] bg-white/[0.03] px-2.5 py-1 font-mono-code text-[11px] text-[var(--text-secondary)]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </button>
              </SectionReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
