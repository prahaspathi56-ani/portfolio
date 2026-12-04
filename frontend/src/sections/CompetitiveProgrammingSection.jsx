import { Award, Code, Copy, ExternalLink, Terminal, Trophy } from 'lucide-react';
import content from '../data/portfolioContent.json';
import { siteConfig } from '../data/siteConfig';
import { CountUpValue, SectionHeader, SectionReveal } from '../animations/Reveal';
import { SpotlightCard } from '../components/SpotlightCard';

function renderNumericOrText(val) {
  const match = /^(\d+)(\+?)$/.exec(String(val).trim());
  if (!match) return val;
  return <CountUpValue target={Number(match[1])} suffix={match[2]} />;
}

function RadialGauge({ pct, color, label, value }) {
  const r = 28;
  const circ = 2 * Math.PI * r;
  const dashOffset = circ - (pct / 100) * circ;
  return (
    <div className="flex items-center gap-4">
      <div className="relative flex h-16 w-16 shrink-0 items-center justify-center">
        <svg className="h-16 w-16 -rotate-90" viewBox="0 0 68 68" aria-hidden="true">
          <circle
            cx="34"
            cy="34"
            r={r}
            fill="none"
            stroke="rgba(148,163,184,0.16)"
            strokeWidth="5"
          />
          <circle
            cx="34"
            cy="34"
            r={r}
            fill="none"
            stroke={color}
            strokeWidth="5"
            strokeLinecap="round"
            strokeDasharray={circ}
            strokeDashoffset={dashOffset}
          />
        </svg>
        <span className="absolute font-mono-code text-[11px] font-bold text-[var(--text-primary)]">
          {pct}%
        </span>
      </div>
      <div>
        <p className="font-mono-code text-[11px] text-[var(--text-secondary)]">{label}</p>
        <p className="font-display text-sm font-semibold" style={{ color }}>
          {value}
        </p>
      </div>
    </div>
  );
}

export function CompetitiveProgrammingSection({ onNotify }) {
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

  const handleCopyUser = async (username) => {
    try {
      await navigator.clipboard.writeText(username);
      onNotify?.(`Copied handle: ${username}`);
    } catch {
      onNotify?.(username);
    }
  };

  return (
    <section id="coding" className="relative py-24 sm:py-32">
      <div className="section-divider mx-auto mb-20 max-w-7xl opacity-60" />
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
                <SpotlightCard
                  spotlightColor={`${plat.accent}22`}
                  className="flex h-full flex-col justify-between rounded-3xl p-6 sm:p-8"
                >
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
                          <button
                            type="button"
                            onClick={() => handleCopyUser(plat.username)}
                            className="inline-flex items-center gap-1 font-mono-code text-xs text-[var(--text-secondary)] hover:text-[#00D9FF]"
                            title="Copy username"
                          >
                            <span>@{plat.username}</span>
                            <Copy className="h-3 w-3 opacity-70" />
                          </button>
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

                    <div className="mt-7 space-y-3.5">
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

                  {/* Radial gauge grounded directly in actual ratings & contest counts */}
                  <div className="mt-6 border-t border-[var(--border-subtle)] pt-5">
                    {plat.id === 'leetcode' && (
                      <RadialGauge
                        pct={76}
                        color="#FFA116"
                        label="Rating Progress (1520 / 2000 Goal)"
                        value="Top 94.79% Global"
                      />
                    )}
                    {plat.id === 'codechef' && (
                      <RadialGauge
                        pct={85}
                        color="#00D9FF"
                        label="Contest Endurance (51 / 60 Milestone)"
                        value="350+ Problems Solved"
                      />
                    )}
                    {plat.id === 'codechef-dsa' && (
                      <RadialGauge
                        pct={72}
                        color="#A78BFA"
                        label="DSA Track Momentum"
                        value="8 Contests • 1197 Peak"
                      />
                    )}
                  </div>
                </SpotlightCard>
              </SectionReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
