import { useEffect, useState } from 'react';

export function CustomCursor({ disabled = false }) {
  const [pos, setPos] = useState({ x: -200, y: -200 });
  const [visible, setVisible] = useState(false);
  const [interactive, setInteractive] = useState(false);
  const [isTouch, setIsTouch] = useState(true);

  useEffect(() => {
    if (disabled || typeof window === 'undefined') return;
    const coarse = window.matchMedia('(pointer: coarse)').matches;
    if (coarse) {
      setIsTouch(true);
      return;
    }
    setIsTouch(false);

    const onMove = (e) => {
      setPos({ x: e.clientX, y: e.clientY });
      setVisible(true);
      const target = e.target;
      const isClickable =
        target instanceof Element &&
        Boolean(target.closest('a, button, input, textarea, [role="button"]'));
      setInteractive(isClickable);
    };

    const onLeave = () => setVisible(false);

    window.addEventListener('mousemove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);
    return () => {
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseleave', onLeave);
    };
  }, [disabled]);

  if (disabled || isTouch || !visible) return null;

  return (
    <>
      {/* Subtle mouse-following ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-10 transition-opacity duration-300"
        style={{
          background: `radial-gradient(460px circle at ${pos.x}px ${pos.y}px, rgba(101, 91, 255, 0.11), rgba(0, 217, 255, 0.04) 40%, transparent 72%)`,
        }}
      />
      {/* Precision cursor ring */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed z-50 -translate-x-1/2 -translate-y-1/2 rounded-full border transition-transform duration-150 ease-out"
        style={{
          left: pos.x,
          top: pos.y,
          width: interactive ? 38 : 24,
          height: interactive ? 38 : 24,
          borderColor: interactive ? '#00D9FF' : 'rgba(167, 139, 250, 0.55)',
          backgroundColor: interactive ? 'rgba(0, 217, 255, 0.08)' : 'transparent',
        }}
      />
      {/* Core dot */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed z-50 h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#00D9FF]"
        style={{ left: pos.x, top: pos.y }}
      />
    </>
  );
}
