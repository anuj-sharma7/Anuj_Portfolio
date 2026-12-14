import { ReactNode, useRef, useState } from 'react';

interface TiltGlassCardProps {
  children: ReactNode;
  className?: string;
  chamfer?: boolean;
}

export function TiltGlassCard({
  children,
  className = '',
  chamfer = false,
}: TiltGlassCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [transform, setTransform] = useState('perspective(1000px) rotateX(0deg) rotateY(0deg)');
  const [spotlight, setSpotlight] = useState({ x: 50, y: 50, opacity: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const px = (x / rect.width) * 100;
    const py = (y / rect.height) * 100;

    const rotateY = ((x - rect.width / 2) / rect.width) * 7;
    const rotateX = -((y - rect.height / 2) / rect.height) * 7;

    setTransform(
      `perspective(1000px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translateZ(4px)`
    );
    setSpotlight({ x: px, y: py, opacity: 1 });
  };

  const handleMouseLeave = () => {
    setTransform('perspective(1000px) rotateX(0deg) rotateY(0deg) translateZ(0px)');
    setSpotlight((prev) => ({ ...prev, opacity: 0 }));
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ transform, transformStyle: 'preserve-3d' }}
      className={`glass-panel relative overflow-hidden rounded-2xl border border-zinc-200/80 transition-[transform,border-color,box-shadow] duration-200 ease-out hover:border-emerald-500/45 hover:shadow-xl hover:shadow-emerald-500/5 dark:border-zinc-800/80 ${
        chamfer ? 'clip-chamfer' : ''
      } ${className}`}
    >
      {/* Cursor-following radial spotlight */}
      <div
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          opacity: spotlight.opacity,
          background: `radial-gradient(420px circle at ${spotlight.x}% ${spotlight.y}%, rgba(16, 185, 129, 0.14), transparent 60%)`,
        }}
      />

      {/* Subtle corner architectural reticles */}
      <span className="pointer-events-none absolute left-2.5 top-2.5 h-2 w-2 border-l border-t border-emerald-500/40" />
      <span className="pointer-events-none absolute bottom-2.5 right-2.5 h-2 w-2 border-b border-r border-emerald-500/40" />

      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
}
