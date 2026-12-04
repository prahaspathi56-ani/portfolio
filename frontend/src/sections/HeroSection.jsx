import { Suspense, lazy, useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowDown, ArrowUpRight, Command, Copy, Download, Github, Linkedin, Mail } from 'lucide-react';
import content from '../data/portfolioContent.json';
import { siteConfig } from '../data/siteConfig';
import { MagneticButton } from '../animations/Reveal';

const HeroNeuralCanvas = lazy(() =>
  import('../components/HeroNeuralCanvas').then((m) => ({ default: m.HeroNeuralCanvas }))
);

export function HeroSection({ reducedMotion, onOpenCommand, onNotify }) {
  const { hero } = content;
  const [roleIdx, setRoleIdx] = useState(0);

  useEffect(() => {
    if (reducedMotion) return;
    const id = setInterval(() => {
      setRoleIdx((prev) => (prev + 1) % hero.roles.length);
    }, 2800);
    return () => clearInterval(id);
  }, [hero.roles.length, reducedMotion]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(siteConfig.social.email);
      onNotify?.('Email copied: ' + siteConfig.social.email);
    } catch {
      onNotify?.(siteConfig.social.email);
    }
  };

  return (
    <section
      id="home"
      className="relative flex min-h-screen flex-col justify-between overflow-hidden pt-24 pb-8 sm:pt-28"
    >
      {/* Subtle ambient background gradients */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -top-32 -left-24 h-96 w-96 rounded-full bg-[#655BFF]/20 blur-[120px]" />
        <div className="absolute top-1/3 -right-24 h-96 w-96 rounded-full bg-[#00D9FF]/15 blur-[130px]" />
      </div>

      <div className="mx-auto grid w-full max-w-7xl flex-1 grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-8 lg:px-8">
        {/* Left column: Identity */}
        <div className="lg:col-span-7 flex flex-col items-start">
          <div className="mb-5 flex flex-wrap items-center gap-2.5">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2.5 rounded-full border border-[#655BFF]/35 bg-[#655BFF]/10 px-4 py-1.5"
            >
              <span className="h-2 w-2 rounded-full bg-[var(--accent-secondary)] shadow-[0_0_8px_#00D9FF]" />
              <span className="font-mono-code text-xs tracking-[0.22em] text-[var(--accent-secondary)]">
                {hero.intro}
              </span>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.05 }}
              className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-1.5"
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
              </span>
              <span className="font-mono-code text-[11px] tracking-[0.14em] text-emerald-600 dark:text-emerald-300">
                OPEN TO AI &amp; DATA ROLES
              </span>
            </motion.div>
          </div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.08 }}
            className="font-display text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight leading-[1.02] text-gradient-universe"
          >
            {hero.name}
          </motion.h1>

          {/* Animated Professional Identity */}
          <div className="mt-4 h-9 sm:h-10 overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.div
                key={hero.roles[roleIdx]}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -14 }}
                transition={{ duration: 0.35 }}
                className="flex items-center gap-2.5 font-mono-code text-sm sm:text-base font-medium tracking-[0.16em] text-[var(--accent-highlight)]"
              >
                <span className="text-[var(--accent-secondary)]">&gt;</span>
                <span>{hero.roles[roleIdx]}</span>
              </motion.div>
            </AnimatePresence>
          </div>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.16 }}
            className="mt-4 font-display text-lg sm:text-2xl font-semibold text-[var(--text-primary)]"
          >
            {hero.tagline}
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.22 }}
            className="mt-4 max-w-xl text-sm sm:text-base leading-relaxed text-[var(--text-secondary)]"
          >
            {hero.description}
          </motion.p>

          {/* Primary CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.28 }}
            className="mt-8 flex flex-wrap items-center gap-3.5"
          >
            <MagneticButton
              as="a"
              href="#projects"
              className="group inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#655BFF] to-[#00D9FF] px-6 py-3.5 font-mono-code text-xs font-semibold tracking-[0.14em] text-white shadow-[0_12px_32px_-10px_rgba(101,91,255,0.65)] transition-shadow hover:shadow-[0_14px_38px_-8px_rgba(0,217,255,0.55)]"
            >
              <span>EXPLORE MY WORK</span>
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </MagneticButton>

            <MagneticButton
              as="a"
              href={siteConfig.brand.resumePath}
              download="Prahaspathi_VS_Resume.pdf"
              className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-6 py-3.5 font-mono-code text-xs font-semibold tracking-[0.14em] text-[var(--text-primary)] backdrop-blur-md transition-colors hover:border-[#00D9FF]/60 hover:text-[#00D9FF]"
            >
              <Download className="h-4 w-4" />
              <span>DOWNLOAD MY RESUME</span>
            </MagneticButton>

            <button
              type="button"
              onClick={onOpenCommand}
              className="hidden md:inline-flex items-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-white/[0.02] px-4 py-3.5 font-mono-code text-xs text-[var(--text-secondary)] transition-colors hover:border-[#655BFF]/60 hover:text-[var(--text-primary)]"
              title="Quick Command Palette"
            >
              <Command className="h-3.5 w-3.5 text-[#A78BFA]" />
              <span>Ctrl+K</span>
            </button>
          </motion.div>

          {/* Social Links + Copy Email */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.36 }}
            className="mt-8 flex flex-wrap items-center gap-3.5"
          >
            <span className="font-mono-code text-[11px] tracking-[0.2em] text-[var(--text-secondary)]">
              CONNECT
            </span>
            <div className="h-px w-8 bg-[var(--border-subtle)]" />
            <div className="flex items-center gap-2.5">
              <a
                href={siteConfig.social.githubUrl}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub Profile"
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--text-secondary)] transition-colors hover:border-[#655BFF] hover:text-[var(--text-primary)]"
              >
                <Github className="h-4 w-4" />
              </a>
              <a
                href={siteConfig.social.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn Profile"
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--text-secondary)] transition-colors hover:border-[#00D9FF] hover:text-[#00D9FF]"
              >
                <Linkedin className="h-4 w-4" />
              </a>
              <a
                href={`mailto:${siteConfig.social.email}`}
                aria-label="Send Email"
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--text-secondary)] transition-colors hover:border-[#A78BFA] hover:text-[#A78BFA]"
              >
                <Mail className="h-4 w-4" />
              </a>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3 py-2 font-mono-code text-[11px] text-[var(--text-secondary)] transition-colors hover:border-[#00D9FF]/60 hover:text-[var(--text-primary)]"
              >
                <Copy className="h-3.5 w-3.5 text-[#00D9FF]" />
                <span>Copy Email</span>
              </button>
            </div>
          </motion.div>
        </div>

        {/* Right column: 3D Digital Environment */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.85, delay: 0.15 }}
          className="lg:col-span-5"
        >
          <Suspense
            fallback={
              <div className="flex h-[380px] sm:h-[450px] lg:h-[530px] items-center justify-center">
                <div className="h-44 w-44 rounded-full border border-[#655BFF]/30 animate-pulse" />
              </div>
            }
          >
            <HeroNeuralCanvas reducedMotion={reducedMotion} />
          </Suspense>
        </motion.div>
      </div>

      {/* Bottom scroll prompt */}
      <div className="mx-auto mt-6 flex justify-center">
        <a
          href="#intro"
          className="group inline-flex items-center gap-2 font-mono-code text-[11px] tracking-[0.24em] text-[var(--text-secondary)] transition-colors hover:text-[#00D9FF]"
        >
          <span>{hero.scrollHint}</span>
          <ArrowDown className="h-3.5 w-3.5 animate-bounce text-[#00D9FF]" />
        </a>
      </div>
    </section>
  );
}
