import { useState } from 'react';
import { BarChart3, Brain, Cloud, Code2, Globe } from 'lucide-react';
import content from '../data/portfolioContent.json';
import { SectionHeader, SectionReveal } from '../animations/Reveal';

const CATEGORY_ICONS = {
  programming: Code2,
  'data-analytics': BarChart3,
  'ai-ml': Brain,
  'web-dev': Globe,
  'cloud-tools': Cloud,
};

export function ExpertiseSection() {
  const { expertise } = content;
  const [selectedCategory, setSelectedCategory] = useState('all');

  const visibleCategories =
    selectedCategory === 'all'
      ? expertise.categories
      : expertise.categories.filter((c) => c.id === selectedCategory);

  return (
    <section id="expertise" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="TECHNICAL EXPERTISE"
          title={expertise.heading}
          subtitle="An interactive technology ecosystem spanning data analytics, AI engineering, and full-stack software development."
        />

        {/* Category Filter Tabs */}
        <SectionReveal className="mb-10 flex flex-wrap gap-2.5">
          <button
            type="button"
            onClick={() => setSelectedCategory('all')}
            className={`rounded-full px-4 py-2 font-mono-code text-xs tracking-[0.14em] transition-all ${
              selectedCategory === 'all'
                ? 'bg-[#655BFF] text-white shadow-[0_8px_24px_-6px_rgba(101,91,255,0.65)]'
                : 'border border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
            }`}
          >
            ALL ECOSYSTEM
          </button>
          {expertise.categories.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setSelectedCategory(cat.id)}
              className={`rounded-full px-4 py-2 font-mono-code text-xs tracking-[0.14em] transition-all ${
                selectedCategory === cat.id
                  ? 'bg-[#655BFF] text-white shadow-[0_8px_24px_-6px_rgba(101,91,255,0.65)]'
                  : 'border border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              }`}
            >
              {cat.title}
            </button>
          ))}
        </SectionReveal>

        {/* Technology Universe Grid with subtle connector SVG */}
        <div className="relative grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {visibleCategories.map((cat, idx) => {
            const Icon = CATEGORY_ICONS[cat.id] || Code2;
            return (
              <SectionReveal key={cat.id} delay={idx * 0.06}>
                <div className="group relative flex h-full flex-col justify-between overflow-hidden rounded-2xl p-6 sm:p-7 glass-panel glass-panel-hover">
                  {/* Subtle animated corner node */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-12 -top-12 h-32 w-32 rounded-full opacity-15 blur-2xl transition-opacity group-hover:opacity-35"
                    style={{ backgroundColor: cat.accent }}
                  />

                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <div
                          className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10"
                          style={{ backgroundColor: `${cat.accent}1A`, color: cat.accent }}
                        >
                          <Icon className="h-5 w-5" />
                        </div>
                        <h3 className="font-mono-code text-xs font-semibold tracking-[0.16em] text-[var(--text-primary)]">
                          {cat.title}
                        </h3>
                      </div>
                      <span className="font-mono-code text-[11px] text-[var(--text-secondary)]">
                        {cat.skills.length} TOOLS
                      </span>
                    </div>

                    {/* Interactive skill cards with subtle connecting line */}
                    <div className="relative mt-6 space-y-2.5 pl-4 before:absolute before:left-1 before:top-3 before:bottom-3 before:w-px before:bg-gradient-to-b before:from-transparent before:via-[#655BFF]/50 before:to-transparent">
                      {cat.skills.map((skill) => (
                        <div
                          key={skill.name}
                          className="group/item relative flex items-center justify-between rounded-xl border border-[var(--border-subtle)] bg-white/[0.02] px-4 py-2.5 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#00D9FF]/45 hover:bg-[#655BFF]/10"
                        >
                          <span
                            aria-hidden="true"
                            className="absolute -left-[15px] h-1.5 w-1.5 rounded-full bg-[#00D9FF]/60 transition-transform group-hover/item:scale-150 group-hover/item:bg-[#00D9FF]"
                          />
                          <span className="font-display text-sm font-medium text-[var(--text-primary)]">
                            {skill.name}
                          </span>
                          <span className="rounded-md border border-[var(--border-subtle)] px-2 py-0.5 font-mono-code text-[10px] text-[var(--text-secondary)]">
                            {skill.tag}
                          </span>
                        </div>
                      ))}
                    </div>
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
