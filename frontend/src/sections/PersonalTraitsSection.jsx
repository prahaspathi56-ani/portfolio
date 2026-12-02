import { Compass } from 'lucide-react';
import content from '../data/portfolioContent.json';
import { SectionHeader, SectionReveal } from '../animations/Reveal';

export function PersonalTraitsSection() {
  const { aboutTraits } = content;

  return (
    <section aria-label="Personal Mindset" className="relative py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader eyebrow="MINDSET" title={aboutTraits.heading} />

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {aboutTraits.items.map((item, idx) => (
            <SectionReveal key={idx} delay={idx * 0.05}>
              <div className="flex h-full flex-col justify-between rounded-2xl p-5 glass-panel glass-panel-hover">
                <div className="flex items-center justify-between">
                  <span className="font-mono-code text-xs text-[#00D9FF]">0{idx + 1}</span>
                  <Compass className="h-4 w-4 text-[#A78BFA]" />
                </div>
                <p className="mt-5 text-sm font-medium leading-relaxed text-[var(--text-primary)]">
                  {item}
                </p>
              </div>
            </SectionReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
