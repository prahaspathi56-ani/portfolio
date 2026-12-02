import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

export function PageLoader({ reducedMotion = false }) {
  const [visible, setVisible] = useState(!reducedMotion);

  useEffect(() => {
    if (reducedMotion) {
      setVisible(false);
      return;
    }
    const timer = setTimeout(() => setVisible(false), 680);
    return () => clearTimeout(timer);
  }, [reducedMotion]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] } }}
          aria-hidden="true"
          className="fixed inset-0 z-[70] flex flex-col items-center justify-center bg-[#080B14] px-6"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.35 }}
            className="flex flex-col items-center gap-4"
          >
            <div className="relative flex h-14 w-14 items-center justify-center rounded-2xl border border-[#655BFF]/40 bg-[#101727]">
              <span className="font-display text-lg font-bold tracking-wider text-gradient-accent">
                PVS
              </span>
              <span className="absolute -right-1 -top-1 h-2.5 w-2.5 rounded-full bg-[#00D9FF] shadow-[0_0_12px_#00D9FF]" />
            </div>
            <p className="font-mono-code text-xs tracking-[0.28em] text-[#94A3B8] uppercase">
              PRAHASPATHI.VS // DIGITAL UNIVERSE
            </p>
            <div className="h-0.5 w-44 overflow-hidden rounded-full bg-white/10">
              <motion.div
                initial={{ x: '-100%' }}
                animate={{ x: '0%' }}
                transition={{ duration: 0.55, ease: 'easeOut' }}
                className="h-full w-full bg-gradient-to-r from-[#655BFF] via-[#A78BFA] to-[#00D9FF]"
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
