import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  Command,
  Copy,
  Download,
  ExternalLink,
  Github,
  Linkedin,
  Moon,
  Search,
  Sparkles,
  Sun,
  X,
} from 'lucide-react';
import { siteConfig } from '../data/siteConfig';

export function CommandPalette({ open, onClose, theme, toggleTheme, onNotify }) {
  const [query, setQuery] = useState('');

  useEffect(() => {
    if (!open) {
      setQuery('');
      return;
    }
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  const actions = useMemo(
    () => [
      {
        id: 'nav-hero',
        group: 'Navigation',
        label: 'Go to Hero / Home',
        keywords: 'home hero top',
        icon: ArrowRight,
        run: () => document.querySelector('#home')?.scrollIntoView({ behavior: 'smooth' }),
      },
      {
        id: 'nav-about',
        group: 'Navigation',
        label: 'Go to About & Education',
        keywords: 'about education kit cgpa timeline',
        icon: ArrowRight,
        run: () => document.querySelector('#about')?.scrollIntoView({ behavior: 'smooth' }),
      },
      {
        id: 'nav-expertise',
        group: 'Navigation',
        label: 'Go to Technical Expertise',
        keywords: 'skills tech stack python react flask ai ml',
        icon: ArrowRight,
        run: () => document.querySelector('#expertise')?.scrollIntoView({ behavior: 'smooth' }),
      },
      {
        id: 'nav-projects',
        group: 'Navigation',
        label: 'Go to Projects (DataPilot AI & Senti-AI)',
        keywords: 'projects datapilot senti ai showcase',
        icon: Sparkles,
        run: () => document.querySelector('#projects')?.scrollIntoView({ behavior: 'smooth' }),
      },
      {
        id: 'nav-lab',
        group: 'Navigation',
        label: 'Open Interactive Digital Lab',
        keywords: 'lab sentiment chart workflow demo',
        icon: Sparkles,
        run: () => document.querySelector('#lab')?.scrollIntoView({ behavior: 'smooth' }),
      },
      {
        id: 'nav-contact',
        group: 'Navigation',
        label: 'Go to Contact Section',
        keywords: 'contact email hire message',
        icon: ArrowRight,
        run: () => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' }),
      },
      {
        id: 'act-resume',
        group: 'Quick Actions',
        label: 'Download Resume PDF',
        keywords: 'resume cv pdf download',
        icon: Download,
        run: () => {
          const link = document.createElement('a');
          link.href = siteConfig.brand.resumePath;
          link.download = 'Prahaspathi_VS_Resume.pdf';
          link.click();
          onNotify?.('Downloading Prahaspathi_VS_Resume.pdf');
        },
      },
      {
        id: 'act-copy-email',
        group: 'Quick Actions',
        label: `Copy Email (${siteConfig.social.email})`,
        keywords: 'copy email mail gmail',
        icon: Copy,
        run: async () => {
          try {
            await navigator.clipboard.writeText(siteConfig.social.email);
            onNotify?.('Email copied to clipboard');
          } catch {
            onNotify?.(siteConfig.social.email);
          }
        },
      },
      {
        id: 'act-theme',
        group: 'Quick Actions',
        label: `Switch to ${theme === 'dark' ? 'Light' : 'Dark'} Theme`,
        keywords: 'theme dark light mode switch',
        icon: theme === 'dark' ? Sun : Moon,
        run: () => {
          toggleTheme();
          onNotify?.(`Switched to ${theme === 'dark' ? 'Light' : 'Dark'} theme`);
        },
      },
      {
        id: 'ext-github',
        group: 'Profiles',
        label: 'Open GitHub Profile',
        keywords: 'github code repos',
        icon: Github,
        run: () => window.open(siteConfig.social.githubUrl, '_blank', 'noopener,noreferrer'),
      },
      {
        id: 'ext-linkedin',
        group: 'Profiles',
        label: 'Open LinkedIn Profile',
        keywords: 'linkedin connect profile',
        icon: Linkedin,
        run: () => window.open(siteConfig.social.linkedinUrl, '_blank', 'noopener,noreferrer'),
      },
      {
        id: 'ext-leetcode',
        group: 'Profiles',
        label: 'Open LeetCode Profile',
        keywords: 'leetcode competitive programming',
        icon: ExternalLink,
        run: () => window.open(siteConfig.social.leetcodeUrl, '_blank', 'noopener,noreferrer'),
      },
      {
        id: 'ext-codechef',
        group: 'Profiles',
        label: 'Open CodeChef Profile',
        keywords: 'codechef competitive programming',
        icon: ExternalLink,
        run: () => window.open(siteConfig.social.codechefUrl, '_blank', 'noopener,noreferrer'),
      },
    ],
    [theme, toggleTheme, onNotify]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return actions;
    return actions.filter(
      (a) =>
        a.label.toLowerCase().includes(q) ||
        a.group.toLowerCase().includes(q) ||
        a.keywords.toLowerCase().includes(q)
    );
  }, [actions, query]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[75] flex items-start justify-center bg-black/70 px-4 pt-20 sm:pt-28 backdrop-blur-md"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label="Command Palette"
        >
          <motion.div
            initial={{ opacity: 0, y: -12, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.97 }}
            transition={{ duration: 0.18 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-xl overflow-hidden rounded-2xl border border-[#655BFF]/45 bg-[#0D1323]/95 text-[#F8FAFC] shadow-[0_30px_90px_-20px_rgba(0,0,0,0.85)]"
          >
            <div className="flex items-center gap-3 border-b border-white/10 px-4 py-3.5">
              <Search className="h-4 w-4 text-[#00D9FF]" />
              <input
                type="text"
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Jump to section, copy email, download resume, switch theme..."
                className="flex-1 bg-transparent text-sm text-[#F8FAFC] placeholder:text-[#94A3B8] focus:outline-none"
              />
              <button
                type="button"
                onClick={onClose}
                aria-label="Close command palette"
                className="rounded-lg border border-white/10 p-1 text-[#94A3B8] hover:text-white"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>

            <div className="max-h-80 overflow-y-auto p-2">
              {filtered.length === 0 ? (
                <p className="py-8 text-center font-mono-code text-xs text-[#94A3B8]">
                  No matching commands for &quot;{query}&quot;
                </p>
              ) : (
                filtered.map((item) => {
                  const Icon = item.icon;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => {
                        item.run();
                        onClose();
                      }}
                      className="flex w-full items-center justify-between rounded-xl px-3.5 py-2.5 text-left transition-colors hover:bg-[#655BFF]/20"
                    >
                      <div className="flex items-center gap-3">
                        <Icon className="h-4 w-4 text-[#00D9FF]" />
                        <span className="text-sm text-[#F8FAFC]">{item.label}</span>
                      </div>
                      <span className="rounded-md border border-white/10 px-2 py-0.5 font-mono-code text-[10px] text-[#94A3B8]">
                        {item.group}
                      </span>
                    </button>
                  );
                })
              )}
            </div>

            <div className="flex items-center justify-between border-t border-white/10 bg-white/[0.02] px-4 py-2 font-mono-code text-[10px] text-[#94A3B8]">
              <span className="inline-flex items-center gap-1.5">
                <Command className="h-3 w-3 text-[#A78BFA]" />
                Quick Navigation &amp; Actions
              </span>
              <span>ESC to close</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
