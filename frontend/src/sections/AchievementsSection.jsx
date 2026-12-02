import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Award, BadgeCheck, ExternalLink, FileBadge2, Medal, Sparkles, X } from 'lucide-react';
import content from '../data/portfolioContent.json';
import { siteConfig } from '../data/siteConfig';
import { SectionHeader, SectionReveal } from '../animations/Reveal';

export function AchievementsSection() {
  const { achievements, certifications } = content;
  const [activeCert, setActiveCert] = useState(null);

  return (
    <section id="achievements" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Milestones */}
        <SectionHeader
          eyebrow="MILESTONES"
          title="ACHIEVEMENTS & HACKATHONS."
          subtitle="Hackathon builds, algorithmic endurance, and competitive milestones."
        />

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {achievements.map((item, idx) => (
            <SectionReveal key={item.number} delay={idx * 0.08}>
              <div className="group relative flex h-full flex-col justify-between overflow-hidden rounded-3xl p-7 glass-panel glass-panel-hover">
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute right-4 top-2 font-display text-7xl font-bold text-slate-900/[0.05] dark:text-white/[0.04] transition-colors group-hover:text-[#655BFF]/15"
                >
                  {item.number}
                </span>

                <div>
                  <div className="flex items-center justify-between">
                    <span className="rounded-lg bg-[#655BFF]/15 px-2.5 py-1 font-mono-code text-[11px] font-semibold text-[#A78BFA]">
                      ACHIEVEMENT {item.number}
                    </span>
                    <Medal className="h-5 w-5 text-[#00D9FF]" />
                  </div>
                  <h3 className="mt-5 font-display text-xl font-bold text-[var(--text-primary)]">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                    {item.description}
                  </p>
                </div>

                <div className="mt-6 flex items-center gap-2 border-t border-[var(--border-subtle)] pt-4 font-mono-code text-[11px] text-[#00D9FF]">
                  <Sparkles className="h-3.5 w-3.5" />
                  <span>{item.tag}</span>
                </div>
              </div>
            </SectionReveal>
          ))}
        </div>

        {/* Certifications */}
        <div className="mt-24">
          <SectionHeader
            eyebrow="CERTIFICATIONS"
            title={certifications.heading}
            subtitle="Structured credentials in Artificial Intelligence, Google Cloud Data Analytics, and AWS Cloud Computing."
          />

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {certifications.items.map((cert, idx) => {
              const cfg = siteConfig.certifications[cert.id] || {};
              const hasUrl = Boolean(cfg.certificateUrl);
              const hasImage = Boolean(cfg.certificateImage);

              return (
                <SectionReveal key={cert.id} delay={idx * 0.08}>
                  <div className="flex h-full flex-col justify-between rounded-3xl p-6 sm:p-7 glass-panel glass-panel-hover">
                    <div>
                      {/* Certificate preview or clean placeholder */}
                      <div className="relative mb-5 flex h-36 items-center justify-center overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-gradient-to-br from-[#101727] via-[#0B1020] to-[#171E35]">
                        {hasImage ? (
                          <img
                            src={cfg.certificateImage}
                            alt={`${cert.issuer} - ${cert.title}`}
                            className="h-full w-full object-cover"
                          />
                        ) : (
                          <div className="flex flex-col items-center gap-2 px-4 text-center">
                            <FileBadge2 className="h-8 w-8 text-[#00D9FF]/80" />
                            <span className="font-mono-code text-[10px] tracking-[0.18em] uppercase text-[#94A3B8]">
                              {cert.issuer} Credential Preview
                            </span>
                          </div>
                        )}
                        <span className="absolute right-3 top-3 rounded-md border border-[#00D9FF]/30 bg-[#080B14]/80 px-2.5 py-0.5 font-mono-code text-[11px] text-[#00D9FF]">
                          {cert.year}
                        </span>
                      </div>

                      <div className="flex items-center gap-2 font-mono-code text-xs text-[#A78BFA]">
                        <BadgeCheck className="h-4 w-4 text-[#00D9FF]" />
                        <span>{cert.issuer}</span>
                      </div>

                      <h3 className="mt-2 font-display text-lg font-bold text-[var(--text-primary)]">
                        {cert.title}
                      </h3>
                    </div>

                    <div className="mt-6 border-t border-[var(--border-subtle)] pt-4">
                      {hasUrl ? (
                        <a
                          href={cfg.certificateUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-2 font-mono-code text-xs font-semibold text-[#00D9FF] hover:underline"
                        >
                          <span>View Certificate</span>
                          <ExternalLink className="h-3.5 w-3.5" />
                        </a>
                      ) : (
                        <button
                          type="button"
                          onClick={() => setActiveCert(cert)}
                          className="inline-flex items-center gap-2 font-mono-code text-xs font-semibold text-[#00D9FF] hover:underline"
                        >
                          <Award className="h-3.5 w-3.5" />
                          <span>View Certificate</span>
                        </button>
                      )}
                    </div>
                  </div>
                </SectionReveal>
              );
            })}
          </div>
        </div>
      </div>

      {/* Certificate Placeholder Modal when real URL/image is not yet configured */}
      <AnimatePresence>
        {activeCert && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            role="dialog"
            aria-modal="true"
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
            onClick={() => setActiveCert(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-lg rounded-3xl border border-[#655BFF]/40 bg-[#0D1323] p-7 text-[#F8FAFC] shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setActiveCert(null)}
                aria-label="Close certificate preview"
                className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-[#F8FAFC] hover:border-[#00D9FF]"
              >
                <X className="h-4 w-4" />
              </button>

              <span className="font-mono-code text-xs tracking-[0.2em] text-[#00D9FF]">
                {activeCert.issuer} • {activeCert.year}
              </span>
              <h3 className="mt-2 font-display text-2xl font-bold">{activeCert.title}</h3>

              <div className="mt-6 flex flex-col items-center justify-center rounded-2xl border border-dashed border-white/20 bg-white/[0.02] p-8 text-center">
                <FileBadge2 className="h-12 w-12 text-[#A78BFA]" />
                <p className="mt-3 text-sm text-[#F8FAFC]">
                  Verified Credential Record (Resume Grounded)
                </p>
                <p className="mt-2 text-xs leading-relaxed text-[#94A3B8]">
                  Add the verification URL or certificate image path for{' '}
                  <code className="text-[#00D9FF]">{activeCert.id}</code> inside{' '}
                  <code className="text-[#00D9FF]">src/data/siteConfig.js</code> to link directly to the certificate file.
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
