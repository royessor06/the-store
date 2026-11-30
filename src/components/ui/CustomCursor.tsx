import { useEffect, useState } from 'react';

interface CustomCursorProps {
  isHoveringProduct: boolean;
  enabled: boolean;
}

/**
 * Curseur personnalisé raffiné actif uniquement sur ordinateur (pointeur fin)
 * et désactivé si prefers-reduced-motion est activé.
 */
export function CustomCursor({ isHoveringProduct, enabled }: CustomCursorProps) {
  const [pos, setPos] = useState({ x: -100, y: -100 });
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!enabled) return;

    const isFinePointer = window.matchMedia('(pointer: fine)').matches;
    if (!isFinePointer) return;

    document.body.classList.add('custom-cursor-active');

    const onMove = (e: MouseEvent) => {
      setPos({ x: e.clientX, y: e.clientY });
      if (!visible) setVisible(true);
    };

    const onLeave = () => setVisible(false);

    window.addEventListener('mousemove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);

    return () => {
      document.body.classList.remove('custom-cursor-active');
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseleave', onLeave);
    };
  }, [enabled, visible]);

  if (!enabled || !visible) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-[60] hidden md:block"
      style={{
        transform: `translate3d(${pos.x}px, ${pos.y}px, 0)`,
      }}
    >
      <div
        className={`-translate-x-1/2 -translate-y-1/2 rounded-full border transition-all duration-150 ${
          isHoveringProduct
            ? 'h-11 w-11 border-[#C8A96A] bg-[#C8A96A]/20'
            : 'h-6 w-6 border-[#14110F]/70 bg-[#F3EBDD]/20'
        }`}
      />
      <div className="absolute left-0 top-0 h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#C8A96A]" />
    </div>
  );
}
