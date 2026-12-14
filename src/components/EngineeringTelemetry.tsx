import { useState } from 'react';
import { motion } from 'framer-motion';
import { Activity, BarChart3, Cpu, Layers } from 'lucide-react';
import { TiltGlassCard } from './TiltGlassCard';

const SHAP_FEATURES = [
  { name: 'GFS/GEFS Ensemble Spread', value: 88, color: 'bg-emerald-500' },
  { name: 'ERA5 500hPa Wind Shear', value: 74, color: 'bg-cyan-500' },
  { name: 'MODIS Cloud Optical Depth', value: 61, color: 'bg-emerald-400' },
  { name: 'CAPE Convective Anomaly', value: 52, color: 'bg-amber-400' },
];

const ORDER_BOOK_LEVELS = [
  { price: '24,812.50', bid: 78, ask: 22 },
  { price: '24,812.00', bid: 64, ask: 36 },
  { price: '24,811.50', bid: 91, ask: 18 },
  { price: '24,811.00', bid: 45, ask: 55 },
];

export function EngineeringTelemetry() {
  const [activeModel, setActiveModel] = useState<'drl' | 'baseline'>('drl');

  return (
    <section className="mx-auto max-w-6xl border-t border-zinc-200/80 px-4 py-16 sm:px-6 dark:border-zinc-800/80">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
            <BarChart3 className="h-4 w-4" />
            Live System Telemetry & Benchmarks
          </div>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-zinc-950 sm:text-3xl dark:text-zinc-50">
            Visualized Architecture & Model Signals
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-zinc-600 dark:text-zinc-400">
            Interactive engineering views representing the core mechanics behind my Deep RL,
            explainable weather-AI, and quantitative matching-engine systems.
          </p>
        </div>
      </div>

      <div className="mt-8 grid gap-5 lg:grid-cols-3">
        {/* 1. UAV-MEC Deep RL Convergence Curve */}
        <TiltGlassCard chamfer className="p-6">
          <div className="flex items-center justify-between">
            <span className="flex items-center gap-2 font-mono text-xs font-semibold text-emerald-600 dark:text-emerald-400">
              <Cpu className="h-4 w-4" />
              UAV-MEC DRL Policy
            </span>
            <div className="flex rounded-lg border border-zinc-200 bg-zinc-100 p-0.5 font-mono text-[10px] dark:border-zinc-800 dark:bg-zinc-950">
              <button
                type="button"
                onClick={() => setActiveModel('drl')}
                className={`rounded-md px-2 py-0.5 transition-colors ${
                  activeModel === 'drl'
                    ? 'bg-emerald-500 text-zinc-950 font-semibold'
                    : 'text-zinc-500'
                }`}
              >
                DRL
              </button>
              <button
                type="button"
                onClick={() => setActiveModel('baseline')}
                className={`rounded-md px-2 py-0.5 transition-colors ${
                  activeModel === 'baseline'
                    ? 'bg-zinc-800 text-zinc-100 font-semibold'
                    : 'text-zinc-500'
                }`}
              >
                Heuristic
              </button>
            </div>
          </div>

          <h3 className="mt-3 text-base font-bold text-zinc-950 dark:text-zinc-50">
            Trajectory & Offloading Convergence
          </h3>
          <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400">
            Reward vs. Episode (DBSCAN + TSP initialization)
          </p>

          <div className="mt-4 h-36 w-full rounded-xl border border-zinc-200/70 bg-zinc-950/90 p-3 dark:border-zinc-800">
            <svg viewBox="0 0 260 100" className="h-full w-full overflow-visible">
              <defs>
                <linearGradient id="drlFill" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#10b981" stopOpacity="0.35" />
                  <stop offset="100%" stopColor="#10b981" stopOpacity="0" />
                </linearGradient>
              </defs>
              {/* Grid lines */}
              <line x1="0" y1="25" x2="260" y2="25" stroke="rgba(255,255,255,0.06)" />
              <line x1="0" y1="50" x2="260" y2="50" stroke="rgba(255,255,255,0.06)" />
              <line x1="0" y1="75" x2="260" y2="75" stroke="rgba(255,255,255,0.06)" />

              {/* Baseline curve */}
              <motion.path
                d="M 0 85 Q 60 72, 120 62 T 260 52"
                fill="none"
                stroke="#71717a"
                strokeWidth="2"
                strokeDasharray="4 4"
                animate={{ opacity: activeModel === 'baseline' ? 1 : 0.45 }}
              />

              {/* DRL Area & Line */}
              <path
                d="M 0 90 C 40 82, 70 48, 120 32 C 165 18, 210 14, 260 10 L 260 100 L 0 100 Z"
                fill="url(#drlFill)"
                opacity={activeModel === 'drl' ? 1 : 0.2}
              />
              <motion.path
                d="M 0 90 C 40 82, 70 48, 120 32 C 165 18, 210 14, 260 10"
                fill="none"
                stroke="#10b981"
                strokeWidth="2.5"
                initial={{ pathLength: 0 }}
                whileInView={{ pathLength: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1.4, ease: 'easeOut' }}
                animate={{ opacity: activeModel === 'drl' ? 1 : 0.35 }}
              />
            </svg>
          </div>

          <div className="mt-3 flex items-center justify-between font-mono text-[11px] text-zinc-500">
            <span>Latency-Energy Trade-off</span>
            <span className="text-emerald-500">Adaptive Policy</span>
          </div>
        </TiltGlassCard>

        {/* 2. AtmosGuard SHAP Driver Attribution */}
        <TiltGlassCard chamfer className="p-6">
          <div className="flex items-center justify-between">
            <span className="flex items-center gap-2 font-mono text-xs font-semibold text-cyan-600 dark:text-cyan-400">
              <Layers className="h-4 w-4" />
              AtmosGuard SHAP
            </span>
            <span className="rounded border border-amber-500/30 bg-amber-500/10 px-2 py-0.5 font-mono text-[10px] text-amber-600 dark:text-amber-400">
              Explainable ML
            </span>
          </div>

          <h3 className="mt-3 text-base font-bold text-zinc-950 dark:text-zinc-50">
            Forecast-Bust Risk Drivers
          </h3>
          <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400">
            XGBoost + RF + LSTM feature attribution
          </p>

          <div className="mt-4 space-y-3">
            {SHAP_FEATURES.map((feat, i) => (
              <div key={feat.name}>
                <div className="mb-1 flex justify-between font-mono text-[11px]">
                  <span className="truncate text-zinc-700 dark:text-zinc-300">{feat.name}</span>
                  <span className="text-zinc-500">0.{feat.value}</span>
                </div>
                <div className="h-2 w-full overflow-hidden rounded-full bg-zinc-200 dark:bg-zinc-800">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${feat.value}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.9, delay: i * 0.12, ease: 'easeOut' }}
                    className={`h-full rounded-full ${feat.color}`}
                  />
                </div>
              </div>
            ))}
          </div>
        </TiltGlassCard>

        {/* 3. HELIOS Limit Order Book Depth */}
        <TiltGlassCard chamfer className="p-6">
          <div className="flex items-center justify-between">
            <span className="flex items-center gap-2 font-mono text-xs font-semibold text-emerald-600 dark:text-emerald-400">
              <Activity className="h-4 w-4" />
              HELIOS Engine
            </span>
            <span className="rounded border border-emerald-500/30 bg-emerald-500/10 px-2 py-0.5 font-mono text-[10px] text-emerald-600 dark:text-emerald-400">
              LOB + Matching
            </span>
          </div>

          <h3 className="mt-3 text-base font-bold text-zinc-950 dark:text-zinc-50">
            Limit Order Book Depth
          </h3>
          <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400">
            Deterministic bid/ask queue simulation
          </p>

          <div className="mt-4 space-y-2.5 rounded-xl border border-zinc-200/70 bg-zinc-950/90 p-3 dark:border-zinc-800">
            {ORDER_BOOK_LEVELS.map((lvl, i) => (
              <div key={lvl.price} className="grid grid-cols-12 items-center gap-2 font-mono text-[11px]">
                <div className="col-span-4 flex justify-end">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${lvl.bid}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, delay: i * 0.1 }}
                    className="h-3 rounded-l bg-emerald-500/75"
                  />
                </div>
                <div className="col-span-4 text-center text-zinc-300">{lvl.price}</div>
                <div className="col-span-4 flex justify-start">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${lvl.ask}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, delay: i * 0.1 }}
                    className="h-3 rounded-r bg-rose-500/75"
                  />
                </div>
              </div>
            ))}
          </div>

          <div className="mt-3 flex items-center justify-between font-mono text-[11px] text-zinc-500">
            <span className="text-emerald-500">Bid Depth</span>
            <span>SRS / SDS Spec</span>
            <span className="text-rose-400">Ask Depth</span>
          </div>
        </TiltGlassCard>
      </div>
    </section>
  );
}
