import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';

export function ToastBanner({ message }) {
  return (
    <AnimatePresence>
      {message && (
        <motion.div
          initial={{ opacity: 0, y: 20, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 16, scale: 0.96 }}
          role="status"
          aria-live="polite"
          className="fixed bottom-6 right-6 z-[80] flex items-center gap-2.5 rounded-2xl border border-[#00D9FF]/45 bg-[#0D1323]/95 px-4 py-3 font-mono-code text-xs text-[#F8FAFC] shadow-[0_14px_40px_-10px_rgba(0,217,255,0.4)] backdrop-blur-md"
        >
          <CheckCircle2 className="h-4 w-4 text-[#00D9FF]" />
          <span>{message}</span>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
