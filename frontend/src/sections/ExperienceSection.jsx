import { Briefcase, CheckCircle2, MapPin } from 'lucide-react';
import content from '../data/portfolioContent.json';
import { SectionHeader, SectionReveal } from '../animations/Reveal';

export function ExperienceSection() {
  const { experience } = content;

  return (
    <section id="journey" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="EXPERIENCE"
          title={experience.heading}
          subtitle="Applying analytical rigor and engineering practices in real-world environments."
        />

        <div className="relative pl-6 sm:pl-10 before:absolute before:left-[11px] sm:before:left-[15px] before:top-3 before:bottom-3 before:w-0.5 before:bg-gradient-to-b before:from-[#655BFF] before:via-[#A78BFA] before:to-[#00D9FF]/30">
          {experience.items.map((item) => (
            <SectionReveal key={`${item.company}-${item.duration}`} className="relative">
              {/* Glowing timeline node */}
              <div
                aria-hidden="true"
                className="absolute -left-[23px] sm:-left-[35px] top-6 flex h-6 w-6 items-center justify-center rounded-full border border-[#00D9FF] bg-[#080B14] shadow-[0_0_16px_rgba(0,217,255,0.55)]"
              >
                <span className="h-2 w-2 rounded-full bg-[#00D9FF]" />
              </div>

              <div className="glass-panel glass-panel-hover rounded-3xl p-7 sm:p-10">
                <div className="flex flex-col justify-between gap-4 border-b border-[var(--border-subtle)] pb-6 md:flex-row md:items-center">
                  <div>
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-[#655BFF]/40 bg-[#655BFF]/15 px-3 py-1 font-mono-code text-[11px] tracking-[0.14em] text-[#A78BFA]">
                        <Briefcase className="h-3.5 w-3.5" />
                        {item.mode}
                      </span>
                      <span className="inline-flex items-center gap-1.5 font-mono-code text-xs text-[#00D9FF]">
                        <MapPin className="h-3.5 w-3.5" />
                        {item.location}
                      </span>
                    </div>

                    <h3 className="mt-4 font-display text-2xl sm:text-3xl font-bold text-[var(--text-primary)]">
                      {item.role}
                    </h3>
                    <p className="mt-1 font-mono-code text-sm tracking-[0.12em] text-[#00D9FF]">
                      {item.company}
                    </p>
                  </div>

                  <div className="self-start rounded-xl border border-[var(--border-subtle)] bg-white/[0.03] px-4 py-2 font-mono-code text-xs text-[var(--text-primary)] md:self-center">
                    {item.duration}
                  </div>
                </div>

                <div className="mt-6">
                  <p className="mb-4 font-mono-code text-xs tracking-[0.18em] uppercase text-[var(--text-secondary)]">
                    KEY RESPONSIBILITIES &amp; IMPACT
                  </p>
                  <ul className="grid grid-cols-1 gap-3.5 md:grid-cols-2">
                    {item.responsibilities.map((resp, rIdx) => (
                      <li
                        key={rIdx}
                        className="flex items-start gap-3 rounded-xl border border-[var(--border-subtle)] bg-white/[0.02] p-4 text-sm leading-relaxed text-[var(--text-secondary)]"
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#00D9FF]" />
                        <span>{resp}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </SectionReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
