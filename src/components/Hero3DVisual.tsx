import { useState } from 'react';
import { motion } from 'framer-motion';
import { Activity, Cpu, Globe, Radio } from 'lucide-react';

const NODES = [
  { id: 'uav', label: 'UAV-DRL', sub: 'DA-IICT MEC', x: '12%', y: '18%', delay: 0 },
  { id: 'helios', label: 'HELIOS LOB', sub: 'Low-Latency', x: '72%', y: '14%', delay: 0.4 },
  { id: 'atmos', label: 'AtmosGuard', sub: 'SHAP + LSTM', x: '68%', y: '74%', delay: 0.8 },
  { id: 'viridian', label: 'Viridian AI', sub: 'MODIS / NDVI', x: '8%', y: '72%', delay: 1.2 },
];

export function Hero3DVisual() {
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -ny * 16, ry: nx * 16 });
  };

  return (
    <div
      onMouseMove={handleMove}
      onMouseLeave={() => setTilt({ rx: 0, ry: 0 })}
      className="relative flex h-[380px] w-full items-center justify-center sm:h-[430px]"
    >
      {/* Ambient radial glow */}
      <div className="pointer-events-none absolute h-72 w-72 rounded-full bg-emerald-500/15 blur-3xl dark:bg-emerald-500/20" />
      <div className="pointer-events-none absolute -right-6 top-10 h-44 w-44 rounded-full bg-cyan-500/10 blur-3xl" />

      {/* 3D Interactive Stage */}
      <motion.div
        animate={{ rotateX: tilt.rx, rotateY: tilt.ry }}
        transition={{ type: 'spring', stiffness: 160, damping: 20 }}
        style={{ transformStyle: 'preserve-3d', perspective: 1200 }}
        className="glass-panel clip-chamfer relative flex h-full w-full items-center justify-center overflow-hidden rounded-3xl border border-zinc-200/80 p-6 shadow-2xl dark:border-zinc-800/90"
      >
        {/* Subtle inner grid */}
        <div className="bg-grid-pattern pointer-events-none absolute inset-0 opacity-70" />

        {/* HUD Header Bar */}
        <div className="absolute left-5 right-5 top-4 flex items-center justify-between font-mono text-[11px] text-zinc-500 dark:text-zinc-400">
          <span className="flex items-center gap-1.5">
            <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-500" />
            SYS.CORE // ANUJ_SHARMA
          </span>
          <span className="rounded border border-emerald-500/30 bg-emerald-500/10 px-2 py-0.5 text-emerald-600 dark:text-emerald-400">
            60FPS TELEMETRY
          </span>
        </div>

        {/* 3D Orbital Rings & Core */}
        <div
          className="relative flex h-56 w-56 items-center justify-center sm:h-64 sm:w-64"
          style={{ transformStyle: 'preserve-3d' }}
        >
          {/* Outer Equatorial Ring */}
          <div className="animate-orbit-slow absolute inset-0 rounded-full border border-emerald-500/35 shadow-[0_0_30px_rgba(16,185,129,0.15)]" />

          {/* Secondary Tilted Ring */}
          <div className="animate-orbit-reverse absolute inset-3 rounded-full border border-dashed border-cyan-400/40" />

          {/* Static Meridian Ring */}
          <div
            className="absolute inset-6 rounded-full border border-zinc-400/25 dark:border-zinc-600/30"
            style={{ transform: 'rotateY(45deg) rotateX(20deg)' }}
          />

          {/* Glowing Central Core */}
          <div
            className="glass-panel relative flex h-24 w-24 flex-col items-center justify-center rounded-2xl border border-emerald-500/40 shadow-lg shadow-emerald-500/20"
            style={{ transform: 'translateZ(35px)' }}
          >
            <Cpu className="h-7 w-7 text-emerald-500" />
            <span className="mt-1 font-mono text-[10px] font-semibold tracking-wider text-zinc-800 dark:text-zinc-200">
              AI + SYS
            </span>
          </div>
        </div>

        {/* Floating Glassmorphic System Nodes */}
        {NODES.map((node) => (
          <motion.div
            key={node.id}
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: node.delay * 0.25, duration: 0.5 }}
            style={{ left: node.x, top: node.y, transform: 'translateZ(50px)' }}
            className="animate-float-y glass-panel clip-chamfer-sm absolute hidden border border-zinc-300/70 px-3 py-2 shadow-lg sm:block dark:border-zinc-700/70"
          >
            <div className="flex items-center gap-2">
              {node.id === 'uav' && <Radio className="h-3.5 w-3.5 text-emerald-500" />}
              {node.id === 'helios' && <Activity className="h-3.5 w-3.5 text-cyan-400" />}
              {node.id === 'atmos' && <Globe className="h-3.5 w-3.5 text-amber-400" />}
              {node.id === 'viridian' && <Cpu className="h-3.5 w-3.5 text-emerald-400" />}
              <div>
                <div className="font-mono text-[11px] font-semibold text-zinc-900 dark:text-zinc-100">
                  {node.label}
                </div>
                <div className="font-mono text-[10px] text-zinc-500 dark:text-zinc-400">
                  {node.sub}
                </div>
              </div>
            </div>
          </motion.div>
        ))}

        {/* HUD Footer Bar */}
        <div className="absolute bottom-4 left-5 right-5 flex items-center justify-between font-mono text-[10px] text-zinc-500 dark:text-zinc-400">
          <span>BIT MESRA &apos;28 · DA-IICT</span>
          <span>SIH &apos;25 RUNNER-UP</span>
        </div>
      </motion.div>
    </div>
  );
}
