import { useMemo, useState } from 'react';
import { BarChart3, Brain, Cloud, Code2, Globe, Sparkles } from 'lucide-react';
import content from '../data/portfolioContent.json';
import { SectionHeader, SectionReveal } from '../animations/Reveal';
import { SpotlightCard } from '../components/SpotlightCard';

const CATEGORY_ICONS = {
  programming: Code2,
  'data-analytics': BarChart3,
  'ai-ml': Brain,
  'web-dev': Globe,
  'cloud-tools': Cloud,
};

// Cross-stack relationship mapping so hovering a tool reveals how Prahaspathi connects his ecosystem
const SKILL_CONNECTIONS = {
  Python: ['Pandas', 'NumPy', 'Flask', 'Machine Learning', 'Deep Learning', 'NLP', 'Generative AI'],
  Java: ['SQL', 'MySQL', 'Git'],
  JavaScript: ['React.js', 'MERN Stack', 'GitHub'],
  SQL: ['MySQL', 'Power BI', 'Python'],
  MySQL: ['SQL', 'Flask', 'MERN Stack'],
  'Power BI': ['MS Excel', 'SQL', 'Pandas'],
  'MS Excel': ['Power BI', 'Pandas', 'Python'],
  Pandas: ['Python', 'NumPy', 'Power BI', 'MS Excel', 'Machine Learning'],
  NumPy: ['Python', 'Pandas', 'Machine Learning', 'Deep Learning'],
  'Generative AI': ['Python', 'NLP', 'Deep Learning', 'Flask'],
  'Machine Learning': ['Python', 'Pandas', 'NumPy', 'Deep Learning'],
  'Deep Learning': ['Python', 'NumPy', 'Machine Learning', 'NLP'],
  NLP: ['Python', 'Flask', 'Generative AI', 'Deep Learning'],
  'React.js': ['JavaScript', 'MERN Stack', 'GitHub'],
  'MERN Stack': ['JavaScript', 'React.js', 'AWS'],
  Flask: ['Python', 'NLP', 'MySQL', 'AWS'],
  AWS: ['Flask', 'MERN Stack', 'Git', 'GitHub'],
  Git: ['GitHub', 'AWS', 'Python', 'React.js'],
  GitHub: ['Git', 'React.js', 'Python'],
};

export function ExpertiseSection() {
  const { expertise } = content;
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [hoveredSkill, setHoveredSkill] = useState(null);

  const allSkills = useMemo(
    () => expertise.categories.flatMap((c) => c.skills.map((s) => s.name)),
    [expertise.categories]
  );

  const visibleCategories =
    selectedCategory === 'all'
      ? expertise.categories
      : expertise.categories.filter((c) => c.id === selectedCategory);

  const relatedSkills = hoveredSkill ? SKILL_CONNECTIONS[hoveredSkill] || [] : [];

  return (
    <section id="expertise" className="relative py-24 sm:py-32">
      <div className="section-divider mx-auto mb-20 max-w-7xl opacity-60" />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="TECHNICAL EXPERTISE"
          title={expertise.heading}
          subtitle="An interactive technology ecosystem—hover any skill node to trace how tools connect across data, AI, and full-stack pipelines."
        />

        {/* Infinite Tech Marquee Ribbon */}
        <div className="mb-10 overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] py-3 backdrop-blur-md">
          <div className="animate-marquee items-center gap-6 px-4">
            {[...allSkills, ...allSkills].map((skill, idx) => (
              <span
                key={`${skill}-${idx}`}
                className="inline-flex shrink-0 items-center gap-2 font-mono-code text-xs tracking-[0.14em] text-[var(--text-secondary)]"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-[#00D9FF]" />
                <span className="text-[var(--text-primary)]">{skill}</span>
              </span>
            ))}
          </div>
        </div>

        {/* Category Filter Tabs + Connection Telemetry */}
        <SectionReveal className="mb-10 flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
          <div className="flex flex-wrap gap-2">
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
          </div>

          <div className="flex min-h-[36px] items-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3.5 py-1.5 font-mono-code text-[11px] text-[var(--text-secondary)]">
            <Sparkles className="h-3.5 w-3.5 shrink-0 text-[#00D9FF]" />
            {hoveredSkill ? (
              <span>
                <strong className="text-[var(--text-primary)]">{hoveredSkill}</strong> connects with{' '}
                <span className="text-[#00D9FF]">{relatedSkills.slice(0, 4).join(', ')}</span>
              </span>
            ) : (
              <span>Hover any skill card to trace stack connections</span>
            )}
          </div>
        </SectionReveal>

        {/* Technology Universe Grid */}
        <div className="relative grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {visibleCategories.map((cat, idx) => {
            const Icon = CATEGORY_ICONS[cat.id] || Code2;
            return (
              <SectionReveal key={cat.id} delay={idx * 0.06}>
                <SpotlightCard
                  spotlightColor={`${cat.accent}24`}
                  className="flex h-full flex-col justify-between rounded-2xl p-6 sm:p-7"
                >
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

                    <div className="relative mt-6 space-y-2.5 pl-4 before:absolute before:left-1 before:top-3 before:bottom-3 before:w-px before:bg-gradient-to-b before:from-transparent before:via-[#655BFF]/50 before:to-transparent">
                      {cat.skills.map((skill) => {
                        const isSelf = hoveredSkill === skill.name;
                        const isRelated = relatedSkills.includes(skill.name);
                        const isDimmed = hoveredSkill && !isSelf && !isRelated;
                        return (
                          <div
                            key={skill.name}
                            onMouseEnter={() => setHoveredSkill(skill.name)}
                            onMouseLeave={() => setHoveredSkill(null)}
                            className={`group/item relative flex items-center justify-between rounded-xl border px-4 py-2.5 transition-all duration-200 ${
                              isSelf
                                ? 'border-[#00D9FF] bg-[#655BFF]/20 -translate-y-0.5 shadow-[0_6px_20px_-8px_rgba(0,217,255,0.5)]'
                                : isRelated
                                ? 'border-[#A78BFA]/70 bg-[#655BFF]/12'
                                : 'border-[var(--border-subtle)] bg-white/[0.02] hover:-translate-y-0.5 hover:border-[#00D9FF]/45 hover:bg-[#655BFF]/10'
                            } ${isDimmed ? 'opacity-45' : 'opacity-100'}`}
                          >
                            <span
                              aria-hidden="true"
                              className={`absolute -left-[15px] h-1.5 w-1.5 rounded-full transition-transform ${
                                isSelf || isRelated
                                  ? 'scale-150 bg-[#00D9FF]'
                                  : 'bg-[#00D9FF]/60 group-hover/item:scale-150 group-hover/item:bg-[#00D9FF]'
                              }`}
                            />
                            <span className="font-display text-sm font-medium text-[var(--text-primary)]">
                              {skill.name}
                            </span>
                            <span className="rounded-md border border-[var(--border-subtle)] px-2 py-0.5 font-mono-code text-[10px] text-[var(--text-secondary)]">
                              {skill.tag}
                            </span>
                          </div>
                        );
                      })}
                    </div>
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
