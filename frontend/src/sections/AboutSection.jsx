import { Calendar, GraduationCap, MapPin, Sparkles } from 'lucide-react';
import content from '../data/portfolioContent.json';
import { siteConfig } from '../data/siteConfig';
import { SectionHeader, SectionReveal } from '../animations/Reveal';

export function AboutSection() {
  const { about } = content;
  const hasPhoto = Boolean(siteConfig.brand.profilePhotoUrl);

  return (
    <section id="about" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader eyebrow="ABOUT ME" title={about.heading} />

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Editorial Story + Education Card */}
          <div className="lg:col-span-6 flex flex-col gap-6">
            <SectionReveal className="glass-panel rounded-2xl p-7 sm:p-8">
              <div className="mb-6 flex items-center gap-4">
                {hasPhoto ? (
                  <img
                    src={siteConfig.brand.profilePhotoUrl}
                    alt="Prahaspathi V S"
                    className="h-16 w-16 rounded-2xl object-cover border border-[#655BFF]/40"
                  />
                ) : (
                  <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border border-[#655BFF]/40 bg-gradient-to-br from-[#655BFF]/25 to-[#00D9FF]/15 font-display text-xl font-bold text-[#F8FAFC]">
                    PVS
                  </div>
                )}
                <div>
                  <h3 className="font-display text-lg font-semibold text-[var(--text-primary)]">
                    Prahaspathi V S
                  </h3>
                  <p className="font-mono-code text-xs text-[#00D9FF]">
                    B.Tech AI &amp; Data Science • KIT, Coimbatore
                  </p>
                </div>
              </div>

              <div className="space-y-4 text-sm sm:text-base leading-relaxed text-[var(--text-secondary)]">
                {about.paragraphs.map((text, idx) => (
                  <p key={idx}>{text}</p>
                ))}
              </div>
            </SectionReveal>

            {/* Education Card */}
            <SectionReveal delay={0.1} className="glass-panel glass-panel-hover rounded-2xl p-7 sm:p-8 border-[#655BFF]/25">
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#655BFF]/15 text-[#A78BFA]">
                    <GraduationCap className="h-5 w-5" />
                  </div>
                  <div>
                    <span className="font-mono-code text-[11px] tracking-[0.18em] uppercase text-[#00D9FF]">
                      EDUCATION
                    </span>
                    <h3 className="font-display text-lg font-bold text-[var(--text-primary)]">
                      {about.education.institution}
                    </h3>
                  </div>
                </div>
                <span className="shrink-0 rounded-full border border-[#00D9FF]/35 bg-[#00D9FF]/10 px-3 py-1 font-mono-code text-xs text-[#00D9FF]">
                  {about.education.period}
                </span>
              </div>

              <p className="mt-4 text-sm sm:text-base font-medium text-[var(--text-primary)]">
                {about.education.degree}
              </p>

              <div className="mt-5 flex flex-wrap gap-4 border-t border-[var(--border-subtle)] pt-4 text-xs sm:text-sm text-[var(--text-secondary)]">
                <span className="inline-flex items-center gap-1.5">
                  <Sparkles className="h-4 w-4 text-[#A78BFA]" />
                  Current CGPA: <strong className="text-[var(--text-primary)]">{about.education.cgpa}</strong>
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="h-4 w-4 text-[#00D9FF]" />
                  {about.education.location}
                </span>
              </div>
            </SectionReveal>
          </div>

          {/* Animated Academic Timeline */}
          <div className="lg:col-span-6">
            <SectionReveal delay={0.12} className="glass-panel rounded-2xl p-7 sm:p-8 h-full">
              <div className="mb-6 flex items-center justify-between">
                <span className="font-mono-code text-xs tracking-[0.2em] uppercase text-[#A78BFA]">
                  ACADEMIC TIMELINE
                </span>
                <Calendar className="h-4 w-4 text-[#00D9FF]" />
              </div>

              <div className="relative space-y-7 pl-6 before:absolute before:left-[7px] before:top-2 before:bottom-2 before:w-px before:bg-gradient-to-b before:from-[#655BFF] before:via-[#A78BFA] before:to-[#00D9FF]">
                {about.academicTimeline.map((item, idx) => (
                  <div key={item.year} className="relative group">
                    <span
                      aria-hidden="true"
                      className="absolute -left-[22px] top-1.5 h-3 w-3 rounded-full border-2 border-[#080B14] bg-[#00D9FF] shadow-[0_0_12px_#00D9FF] transition-transform group-hover:scale-125"
                    />
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span className="rounded-md bg-[#655BFF]/15 px-2.5 py-0.5 font-mono-code text-xs font-semibold text-[#A78BFA]">
                        {item.year}
                      </span>
                      <span className="font-mono-code text-[11px] uppercase tracking-[0.14em] text-[#00D9FF]">
                        {item.phase}
                      </span>
                    </div>
                    <h4 className="mt-2 font-display text-base font-semibold text-[var(--text-primary)]">
                      {item.title}
                    </h4>
                    <p className="mt-1 text-sm leading-relaxed text-[var(--text-secondary)]">
                      {item.detail}
                    </p>
                    {idx === about.academicTimeline.length - 1 && (
                      <span className="mt-2 inline-block font-mono-code text-[10px] tracking-[0.16em] text-[#94A3B8]">
                        CONTINUOUS EVOLUTION →
                      </span>
                    )}
                  </div>
                ))}
              </div>
            </SectionReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
