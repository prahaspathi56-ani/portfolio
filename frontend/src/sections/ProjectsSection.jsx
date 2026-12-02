import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, CheckCircle2, ExternalLink, Github, Layers, X } from 'lucide-react';
import content from '../data/portfolioContent.json';
import { siteConfig } from '../data/siteConfig';
import { SectionHeader, SectionReveal } from '../animations/Reveal';
import { ProjectVisualPreview } from '../components/ProjectVisualPreview';

export function ProjectsSection() {
  const { projects } = content;
  const [selectedProject, setSelectedProject] = useState(null);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setSelectedProject(null);
    };
    if (selectedProject) {
      document.addEventListener('keydown', onKeyDown);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [selectedProject]);

  return (
    <section id="projects" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="PROJECT SHOWCASE"
          title={projects.heading}
          subtitle={projects.subtitle}
        />

        <div className="space-y-10">
          {projects.items.map((project, idx) => {
            const links = siteConfig.projects[project.id] || {};
            const hasGithub = Boolean(links.githubUrl);
            const hasDemo = Boolean(links.liveDemoUrl);

            return (
              <SectionReveal key={project.id} delay={idx * 0.1}>
                <article
                  onClick={() => setSelectedProject(project)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setSelectedProject(project);
                    }
                  }}
                  aria-label={`Inspect ${project.title} project details`}
                  className="group relative cursor-pointer overflow-hidden rounded-3xl p-[1px] transition-all duration-300 bg-gradient-to-br from-white/10 via-white/5 to-white/10 hover:from-[#655BFF]/80 hover:via-[#A78BFA]/60 hover:to-[#00D9FF]/80"
                >
                  <div className="grid grid-cols-1 gap-8 rounded-[23px] bg-[var(--bg-secondary)] p-6 sm:p-8 lg:grid-cols-12 lg:items-center lg:p-10">
                    {/* Visual Preview */}
                    <div className="lg:col-span-6 overflow-hidden rounded-2xl">
                      <div className="transition-transform duration-500 ease-out group-hover:scale-[1.03]">
                        <ProjectVisualPreview type={project.previewType} />
                      </div>
                    </div>

                    {/* Details */}
                    <div className="lg:col-span-6 flex flex-col justify-between">
                      <div>
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="font-mono-code text-xs tracking-[0.2em] text-[#00D9FF]">
                            PROJECT {project.index} // {project.year}
                          </span>
                          <span className="rounded-full border border-[#655BFF]/35 bg-[#655BFF]/10 px-3 py-1 font-mono-code text-[10px] tracking-[0.14em] text-[#A78BFA]">
                            {project.category}
                          </span>
                        </div>

                        <h3 className="mt-4 font-display text-3xl sm:text-4xl font-bold text-[var(--text-primary)]">
                          {project.title}
                        </h3>

                        <p className="mt-4 text-sm sm:text-base leading-relaxed text-[var(--text-secondary)]">
                          {project.description}
                        </p>

                        {/* Key features preview */}
                        <div className="mt-5 grid grid-cols-1 gap-2 sm:grid-cols-2">
                          {project.features.slice(0, 4).map((feat) => (
                            <div
                              key={feat}
                              className="flex items-center gap-2 text-xs sm:text-sm text-[var(--text-secondary)]"
                            >
                              <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#00D9FF]" />
                              <span>{feat}</span>
                            </div>
                          ))}
                        </div>

                        {/* Animated Tech Badges */}
                        <div className="mt-6 flex flex-wrap gap-2">
                          {project.technologies.map((tech) => (
                            <span
                              key={tech}
                              className="rounded-lg border border-[var(--border-subtle)] bg-white/[0.03] px-3 py-1 font-mono-code text-[11px] text-[var(--text-primary)] transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:border-[#655BFF]/45"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>

                      {/* Footer action row */}
                      <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[var(--border-subtle)] pt-5">
                        <span className="inline-flex items-center gap-2 font-mono-code text-xs font-semibold tracking-[0.14em] text-[#00D9FF] transition-transform duration-300 group-hover:translate-x-1">
                          <span>VIEW PROJECT DETAILS</span>
                          <ArrowUpRight className="h-4 w-4" />
                        </span>

                        <div
                          className="flex items-center gap-2.5"
                          onClick={(e) => e.stopPropagation()}
                        >
                          {hasGithub && (
                            <a
                              href={links.githubUrl}
                              target="_blank"
                              rel="noreferrer"
                              className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] px-3 py-1.5 font-mono-code text-[11px] text-[var(--text-primary)] hover:border-[#655BFF]"
                            >
                              <Github className="h-3.5 w-3.5" />
                              GitHub
                            </a>
                          )}
                          {hasDemo && (
                            <a
                              href={links.liveDemoUrl}
                              target="_blank"
                              rel="noreferrer"
                              className="inline-flex items-center gap-1.5 rounded-lg bg-[#655BFF] px-3 py-1.5 font-mono-code text-[11px] text-white hover:bg-[#5246FA]"
                            >
                              <ExternalLink className="h-3.5 w-3.5" />
                              Live Demo
                            </a>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                </article>
              </SectionReveal>
            );
          })}
        </div>
      </div>

      {/* Full-Screen Project Details Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-project-title"
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 sm:p-6 backdrop-blur-md"
            onClick={() => setSelectedProject(null)}
          >
            <motion.div
              initial={{ opacity: 0, y: 24, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.96 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-3xl border border-[#655BFF]/40 bg-[#0D1323] p-6 sm:p-10 text-[#F8FAFC] shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close project details modal"
                className="absolute right-5 top-5 flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-[#F8FAFC] transition-colors hover:border-[#00D9FF] hover:text-[#00D9FF]"
              >
                <X className="h-5 w-5" />
              </button>

              <div className="pr-12">
                <span className="font-mono-code text-xs tracking-[0.2em] text-[#00D9FF]">
                  PROJECT {selectedProject.index} // {selectedProject.year}
                </span>
                <h3
                  id="modal-project-title"
                  className="mt-2 font-display text-3xl sm:text-4xl font-bold text-gradient-universe"
                >
                  {selectedProject.title}
                </h3>
                <p className="mt-1 font-mono-code text-xs tracking-[0.14em] text-[#A78BFA]">
                  {selectedProject.category}
                </p>
              </div>

              <div className="mt-6">
                <ProjectVisualPreview type={selectedProject.previewType} />
              </div>

              <p className="mt-6 text-base leading-relaxed text-[#94A3B8]">
                {selectedProject.description}
              </p>

              <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
                <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-5">
                  <div className="mb-3 flex items-center gap-2 font-mono-code text-xs tracking-[0.16em] text-[#00D9FF]">
                    <Layers className="h-4 w-4" />
                    <span>IMPLEMENTED CAPABILITIES</span>
                  </div>
                  <ul className="space-y-2.5">
                    {selectedProject.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2.5 text-sm text-[#F8FAFC]">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#00D9FF]" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-5">
                  <span className="block font-mono-code text-xs tracking-[0.16em] text-[#A78BFA]">
                    TECHNOLOGY STACK
                  </span>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {selectedProject.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-lg border border-[#655BFF]/30 bg-[#655BFF]/10 px-3 py-1.5 font-mono-code text-xs text-[#F8FAFC]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Real configured links only */}
                  {(() => {
                    const links = siteConfig.projects[selectedProject.id] || {};
                    const hasAny = Boolean(links.githubUrl || links.liveDemoUrl);
                    return (
                      <div className="mt-6 border-t border-white/10 pt-4">
                        {hasAny ? (
                          <div className="flex flex-wrap gap-3">
                            {links.githubUrl && (
                              <a
                                href={links.githubUrl}
                                target="_blank"
                                rel="noreferrer"
                                className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-4 py-2 font-mono-code text-xs text-white hover:border-[#00D9FF]"
                              >
                                <Github className="h-4 w-4" />
                                View Repository
                              </a>
                            )}
                            {links.liveDemoUrl && (
                              <a
                                href={links.liveDemoUrl}
                                target="_blank"
                                rel="noreferrer"
                                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#655BFF] to-[#00D9FF] px-4 py-2 font-mono-code text-xs font-semibold text-white"
                              >
                                <ExternalLink className="h-4 w-4" />
                                Launch Live Demo
                              </a>
                            )}
                          </div>
                        ) : (
                          <p className="font-mono-code text-xs text-[#94A3B8]">
                            Repository &amp; live deployment links can be configured in{' '}
                            <code className="text-[#00D9FF]">src/data/siteConfig.js</code>.
                          </p>
                        )}
                      </div>
                    );
                  })()}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
