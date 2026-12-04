import { useRef, useState } from 'react';

/**
 * Cursor-tracking radial spotlight surface inspired by Linear / Vercel UI craftsmanship.
 */
export function SpotlightCard({
  children,
  className = '',
  spotlightColor = 'rgba(0, 217, 255, 0.14)',
  borderGlowColor = 'rgba(101, 91, 255, 0.45)',
  as: Component = 'div',
  ...props
}) {
  const cardRef = useRef(null);
  const [coords, setCoords] = useState({ x: 0, y: 0, active: false });

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    setCoords({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      active: true,
    });
  };

  const handleMouseLeave = () => {
    setCoords((prev) => ({ ...prev, active: false }));
  };

  return (
    <Component
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`group relative overflow-hidden glass-panel transition-all duration-300 ${className}`}
      style={{
        borderColor: coords.active ? borderGlowColor : undefined,
      }}
      {...props}
    >
      {/* Radial cursor spotlight overlay */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-px transition-opacity duration-300"
        style={{
          opacity: coords.active ? 1 : 0,
          background: `radial-gradient(360px circle at ${coords.x}px ${coords.y}px, ${spotlightColor}, transparent 65%)`,
        }}
      />
      <div className="relative z-10 h-full">{children}</div>
    </Component>
  );
}
