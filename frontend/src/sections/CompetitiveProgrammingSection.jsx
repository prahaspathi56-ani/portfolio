import { Award, Code, ExternalLink, Terminal, Trophy } from 'lucide-react';
import content from '../data/portfolioContent.json';
import { siteConfig } from '../data/siteConfig';
import { CountUpValue, SectionHeader, SectionReveal } from '../animations/Reveal';

function renderNumericOrText(val) {
  const match = /^(\d+)(\+?)$/.exec(String(val).trim());
  if (!match) return val;
  return <CountUpValue target={Number(match[1])} suffix={match[2]} />;
}

export function CompetitiveProgrammingSection() {
  const { competitiveProgramming } = content;

  const platformUrls = {
    leetcode: siteConfig.social.leetcodeUrl,
    codechef: siteConfig.social.codechefUrl,
    'codechef-dsa': siteConfig.social.codechefUrl,
  };

  const platformIcons = {
    leetcode: Code,
    codechef: Trophy,
    'codechef-dsa': Terminal,
  };

  return (
    <section id="coding" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="COMPETITIVE PROGRAMMING"
          title={competitiveProgramming.heading}
          subtitle={competitiveProgramming.subheading}
        />

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          {competitiveProgramming.platforms.map((plat, idx) => {
            const Icon = platformIcons[plat.id] || Award;
            const url = platformUrls[plat.id];
            return (
              <SectionReveal key={plat.id} delay={idx * 0.08}>
                <div className="flex h-full flex-col justify-between rounded-3xl p-6 sm:p-8 glass-panel glass-panel-hover">
                  <div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div
                          className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10"
                          style={{ backgroundColor: `${plat.accent}1A`, color: plat.accent }}
                        >
                          <Icon className="h-5 w-5" />
                        </div>
                        <div>
                          <h3 className="font-display text-lg font-bold text-[var(--text-primary)]">
                            {plat.name}
                          </h3>
                          <p className="font-mono-code text-xs text-[var(--text-secondary)]">
                            @{plat.username}
                          </p>
                        </div>
                      </div>

                      {url && (
                        <a
                          href={url}
                          target="_blank"
                          rel="noreferrer"
                          aria-label={`Open ${plat.name} profile`}
                          className="flex h-9 w-9 items-center justify-center rounded-xl border border-[var(--border-subtle)] text-[var(--text-secondary)] transition-colors hover:border-[#00D9FF] hover:text-[#00D9FF]"
                        >
                          <ExternalLink className="h-4 w-4" />
                        </a>
                      )}
                    </div>

                    <div className="mt-7 space-y-4">
                      {plat.metrics.map((metric) => (
                        <div
                          key={metric.label}
                          className="flex items-center justify-between rounded-2xl border border-[var(--border-subtle)] bg-white/[0.02] px-4 py-3.5"
                        >
                          <span className="text-xs sm:text-sm text-[var(--text-secondary)]">
                            {metric.label}
                          </span>
                          <span
                            className="font-display text-xl sm:text-2xl font-bold"
                            style={{ color: plat.accent }}
                          >
                            {renderNumericOrText(metric.value)}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Actual progress bar visualization grounded directly in actual contest/problem counts */}
                  <div className="mt-6 border-t border-[var(--border-subtle)] pt-4">
                    {plat.id === 'leetcode' && (
                      <div>
                        <div className="mb-1.5 flex justify-between font-mono-code text-[11px] text-[var(--text-secondary)]">
                          <span>Rating Milestone (vs 2000 target)</span>
                          <span className="text-[#FFA116]">1520</span>
                        </div>
                        <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                          <div className="h-full rounded-full bg-[#FFA116]" style={{ width: '76%' }} />
                        </div>
                      </div>
                    )}
                    {plat.id === 'codechef' && (
                      <div>
                        <div className="mb-1.5 flex justify-between font-mono-code text-[11px] text-[var(--text-secondary)]">
                          <span>Contest Consistency</span>
                          <span className="text-[#00D9FF]">51 Contests</span>
                        </div>
                        <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                          <div className="h-full rounded-full bg-[#00D9FF]" style={{ width: '85%' }} />
                        </div>
                      </div>
                    )}
                    {plat.id === 'codechef-dsa' && (
                      <div>
                        <div className="mb-1.5 flex justify-between font-mono-code text-[11px] text-[var(--text-secondary)]">
                          <span>DSA Track Progress</span>
                          <span className="text-[#A78BFA]">1197 Peak</span>
                        </div>
                        <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                          <div className="h-full rounded-full bg-[#A78BFA]" style={{ width: '72%' }} />
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </SectionReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
