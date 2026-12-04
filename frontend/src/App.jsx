import { useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useTheme } from './hooks/useTheme';
import { useReducedMotion } from './hooks/useReducedMotion';
import { useLenisScroll } from './hooks/useLenisScroll';
import { ScrollProgress } from './components/ScrollProgress';
import { PageLoader } from './components/PageLoader';
import { CustomCursor } from './components/CustomCursor';
import { Navbar } from './components/Navbar';
import { CommandPalette } from './components/CommandPalette';
import { ToastBanner } from './components/ToastBanner';
import { HeroSection } from './sections/HeroSection';
import { IntroSection } from './sections/IntroSection';
import { AboutSection } from './sections/AboutSection';
import { CountersSection } from './sections/CountersSection';
import { ExpertiseSection } from './sections/ExpertiseSection';
import { ExperienceSection } from './sections/ExperienceSection';
import { ProjectsSection } from './sections/ProjectsSection';
import { CompetitiveProgrammingSection } from './sections/CompetitiveProgrammingSection';
import { AchievementsSection } from './sections/AchievementsSection';
import { DigitalLabSection } from './sections/DigitalLabSection';
import { PersonalTraitsSection } from './sections/PersonalTraitsSection';
import { ContactSection } from './sections/ContactSection';
import { FooterSection } from './sections/FooterSection';

gsap.registerPlugin(ScrollTrigger);

export function App() {
  const { theme, toggleTheme } = useTheme();
  const reducedMotion = useReducedMotion();
  const appRef = useRef(null);
  const [commandOpen, setCommandOpen] = useState(false);
  const [toastMsg, setToastMsg] = useState('');
  const toastTimerRef = useRef(null);

  const notify = useCallback((msg) => {
    setToastMsg(msg);
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    toastTimerRef.current = setTimeout(() => setToastMsg(''), 2800);
  }, []);

  useLenisScroll(reducedMotion);

  // Global Cmd+K / Ctrl+K shortcut for Command Palette
  useEffect(() => {
    const onKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setCommandOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    if (reducedMotion || !appRef.current) return;
    const ctx = gsap.context(() => {
      gsap.to('.cosmic-orb-parallax', {
        yPercent: 18,
        ease: 'none',
        scrollTrigger: {
          trigger: appRef.current,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 0.6,
        },
      });
    }, appRef);
    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <div ref={appRef} className="relative min-h-screen bg-cosmic-grid">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[80] focus:rounded-xl focus:bg-[#00D9FF] focus:px-4 focus:py-2 focus:font-mono-code focus:text-xs focus:font-bold focus:text-[#080B14]"
      >
        Skip to content
      </a>

      <PageLoader reducedMotion={reducedMotion} />
      <ScrollProgress />
      <CustomCursor disabled={reducedMotion} />

      <CommandPalette
        open={commandOpen}
        onClose={() => setCommandOpen(false)}
        theme={theme}
        toggleTheme={toggleTheme}
        onNotify={notify}
      />
      <ToastBanner message={toastMsg} />

      {/* Subtle ambient background glows with GSAP scroll parallax */}
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-20 overflow-hidden">
        <div className="cosmic-orb-parallax absolute top-[20%] left-[6%] h-[420px] w-[420px] rounded-full bg-[#655BFF]/10 blur-[140px]" />
        <div className="cosmic-orb-parallax absolute bottom-[12%] right-[8%] h-[420px] w-[420px] rounded-full bg-[#00D9FF]/8 blur-[150px]" />
      </div>

      <Navbar
        theme={theme}
        toggleTheme={toggleTheme}
        onOpenCommand={() => setCommandOpen(true)}
      />

      <main id="main-content">
        <HeroSection
          reducedMotion={reducedMotion}
          onOpenCommand={() => setCommandOpen(true)}
          onNotify={notify}
        />
        <IntroSection />
        <AboutSection />
        <CountersSection />
        <ExpertiseSection />
        <ExperienceSection />
        <ProjectsSection />
        <CompetitiveProgrammingSection onNotify={notify} />
        <AchievementsSection />
        <DigitalLabSection />
        <PersonalTraitsSection />
        <ContactSection />
      </main>

      <FooterSection />
    </div>
  );
}

export default App;
