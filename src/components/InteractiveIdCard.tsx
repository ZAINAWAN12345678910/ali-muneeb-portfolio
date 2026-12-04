import { useState, type MouseEvent } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  BarChart3,
  Building2,
  Link2,
  MapPin,
  RotateCw,
  Search,
  Sparkles,
} from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

export function InteractiveIdCard() {
  const [isFlipped, setIsFlipped] = useState(false);
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0 });
  const prefersReducedMotion = useReducedMotion();

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (prefersReducedMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    const rotateY = (x - 0.5) * 14;
    const rotateX = (0.5 - y) * 14;
    setTilt({ rotateX, rotateY });
  };

  const handleMouseLeave = () => {
    setTilt({ rotateX: 0, rotateY: 0 });
  };

  const toggleFlip = () => setIsFlipped((prev) => !prev);

  return (
    <div className="relative mx-auto w-full max-w-[390px]">
      {/* Lanyard Strap & Clasp */}
      <div aria-hidden="true" className="relative z-10 flex flex-col items-center">
        <div className="h-9 w-7 rounded-t-sm border-x border-slate-700/80 bg-gradient-to-b from-slate-800 to-slate-900 shadow-inner">
          <div className="mx-auto h-full w-1.5 bg-gradient-to-b from-blue-500/70 via-cyan-400/70 to-emerald-400/70" />
        </div>
        <div className="-mt-1 flex h-6 w-12 items-center justify-center rounded-md border border-slate-600/80 bg-gradient-to-b from-slate-700 to-slate-900 shadow-md">
          <div className="h-2 w-6 rounded-full bg-slate-950/90 ring-1 ring-slate-600/50" />
        </div>
      </div>

      {/* Interactive 3D Card Container */}
      <div
        className="perspective-1200 -mt-2"
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
      >
        <motion.div
          animate={
            prefersReducedMotion
              ? { rotateY: isFlipped ? 180 : 0 }
              : {
                  rotateX: tilt.rotateX,
                  rotateY: (isFlipped ? 180 : 0) + tilt.rotateY,
                }
          }
          transition={{
            type: 'spring',
            stiffness: 220,
            damping: 22,
          }}
          className="preserve-3d relative min-h-[505px] w-full cursor-pointer"
          onClick={toggleFlip}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              toggleFlip();
            }
          }}
          role="button"
          tabIndex={0}
          aria-pressed={isFlipped}
          aria-label="Interactive professional identity card for Ali Muneeb Awan. Press Enter or click to flip."
        >
          {/* FRONT FACE */}
          <div className="backface-hidden glass-panel absolute inset-0 flex flex-col justify-between overflow-hidden rounded-3xl p-5">
            {/* Decorative top sheen */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-24 -right-24 h-52 w-52 rounded-full bg-cyan-400/12 blur-3xl"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-cyan-400/60 to-transparent"
            />

            {/* Header strip */}
            <div className="flex items-center justify-between border-b border-slate-800/80 pb-3.5">
              <div className="flex items-center gap-2.5">
                <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-cyan-400/30 bg-cyan-400/10 font-mono text-xs font-bold text-cyan-300">
                  {PROFILE.initials}
                </span>
                <div>
                  <p className="font-mono text-[10px] tracking-[0.18em] text-cyan-300 uppercase">
                    SEO Professional
                  </p>
                  <p className="text-xs font-medium text-slate-400">
                    Digital Identity Card
                  </p>
                </div>
              </div>

              <span className="inline-flex items-center gap-1 rounded-full border border-slate-700/80 bg-slate-900/90 px-2.5 py-1 font-mono text-[10px] text-slate-300">
                <RotateCw className="h-3 w-3 text-cyan-400" />
                Flip
              </span>
            </div>

            {/* Profile image & title */}
            <div className="mt-4 flex items-center gap-4">
              <div className="relative h-28 w-22 shrink-0 overflow-hidden rounded-2xl border border-cyan-400/35 bg-slate-100 shadow-lg shadow-slate-950/60">
                <img
                  src="/ali-muneeb-awan.jpg"
                  alt="Ali Muneeb Awan — Search Engine Optimization Executive"
                  className="h-full w-full object-cover object-top"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-8 bg-gradient-to-t from-slate-950/65 to-transparent"
                />
              </div>

              <div className="min-w-0">
                <h2 className="font-display text-lg font-bold tracking-tight text-white">
                  {PROFILE.fullName}
                </h2>
                <p className="mt-0.5 text-xs font-medium text-cyan-300">
                  {PROFILE.professionalTitle}
                </p>
                <div className="mt-2.5 flex flex-col gap-1 text-xs text-slate-400">
                  <span className="inline-flex items-center gap-1.5 truncate">
                    <Building2 className="h-3.5 w-3.5 shrink-0 text-blue-400" />
                    <span className="truncate">{PROFILE.company}</span>
                  </span>
                  <span className="inline-flex items-center gap-1.5 truncate">
                    <MapPin className="h-3.5 w-3.5 shrink-0 text-emerald-400" />
                    <span className="truncate">{PROFILE.locationShort}</span>
                  </span>
                </div>
              </div>
            </div>

            {/* Core Skills */}
            <div className="mt-4 rounded-2xl border border-slate-800/90 bg-slate-950/60 p-3.5">
              <div className="mb-2 flex items-center justify-between">
                <span className="font-mono text-[10px] tracking-wider text-slate-400 uppercase">
                  Core Skills
                </span>
                <span className="h-1.5 w-1.5 rounded-full bg-cyan-400" />
              </div>
              <div className="flex flex-wrap gap-1.5">
                {PROFILE.topSkills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-lg border border-blue-500/25 bg-blue-500/10 px-2.5 py-1 text-xs font-medium text-blue-200"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            {/* SEO Tools */}
            <div className="mt-3 rounded-2xl border border-slate-800/90 bg-slate-950/60 p-3.5">
              <div className="mb-2 flex items-center justify-between">
                <span className="font-mono text-[10px] tracking-wider text-slate-400 uppercase">
                  SEO Tools
                </span>
                <Sparkles className="h-3 w-3 text-emerald-400" />
              </div>
              <div className="grid grid-cols-3 gap-2">
                {PROFILE.seoTools.map((tool) => (
                  <div
                    key={tool}
                    className="rounded-lg border border-slate-800 bg-slate-900/90 py-1.5 text-center font-mono text-xs font-medium text-slate-200"
                  >
                    {tool}
                  </div>
                ))}
              </div>
            </div>

            {/* Footer telemetry */}
            <div className="mt-4 flex items-center justify-between border-t border-slate-800/80 pt-3">
              <div className="flex items-end gap-1" aria-hidden="true">
                <span className="h-2 w-1 rounded-full bg-blue-500/60" />
                <span className="h-3.5 w-1 rounded-full bg-cyan-400/75" />
                <span className="h-5 w-1 rounded-full bg-emerald-400/85" />
                <span className="h-3 w-1 rounded-full bg-cyan-400/60" />
              </div>
              <span className="font-mono text-[11px] text-slate-400">
                Click card to view profile specs →
              </span>
            </div>
          </div>

          {/* BACK FACE */}
          <div
            className="backface-hidden glass-panel absolute inset-0 flex flex-col justify-between overflow-hidden rounded-3xl p-5"
            style={{ transform: 'rotateY(180deg)' }}
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-24 -left-24 h-56 w-56 rounded-full bg-blue-500/12 blur-3xl"
            />

            {/* Top bar */}
            <div className="flex items-center justify-between rounded-xl border border-slate-800 bg-slate-950/90 px-3.5 py-2.5">
              <span className="font-mono text-[10px] tracking-[0.16em] text-cyan-300 uppercase">
                SEO Profile Overview
              </span>
              <span className="inline-flex items-center gap-1 font-mono text-[10px] text-slate-300">
                <RotateCw className="h-3 w-3 text-cyan-400" />
                Front
              </span>
            </div>

            {/* Decorative hardware chip + focus */}
            <div className="mt-4 flex items-center justify-between">
              <div
                aria-hidden="true"
                className="flex h-10 w-14 items-center justify-center rounded-lg border border-cyan-400/30 bg-gradient-to-br from-slate-800 to-slate-900"
              >
                <div className="grid grid-cols-3 gap-1 opacity-75">
                  <span className="h-2 w-2 rounded-[2px] border border-cyan-300/60" />
                  <span className="h-2 w-2 rounded-[2px] border border-cyan-300/60" />
                  <span className="h-2 w-2 rounded-[2px] border border-cyan-300/60" />
                </div>
              </div>
              <div className="text-right">
                <p className="font-mono text-[10px] tracking-wider text-slate-400 uppercase">
                  Active Since
                </p>
                <p className="font-mono text-xs font-semibold text-emerald-300">
                  {PROFILE.experienceSince}
                </p>
              </div>
            </div>

            {/* Core Focus List */}
            <div className="mt-4 space-y-2.5">
              <p className="font-mono text-[10px] tracking-wider text-slate-400 uppercase">
                Core SEO Pillars
              </p>

              <div className="flex items-start gap-3 rounded-xl border border-slate-800/90 bg-slate-950/60 p-3">
                <Link2 className="mt-0.5 h-4 w-4 shrink-0 text-cyan-400" />
                <div>
                  <p className="text-xs font-semibold text-white">Link Building</p>
                  <p className="text-[11px] text-slate-400">
                    Valuable backlinks &amp; industry relationships
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 rounded-xl border border-slate-800/90 bg-slate-950/60 p-3">
                <Search className="mt-0.5 h-4 w-4 shrink-0 text-blue-400" />
                <div>
                  <p className="text-xs font-semibold text-white">Keyword Research</p>
                  <p className="text-[11px] text-slate-400">
                    Relevant search terms for organic growth
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 rounded-xl border border-slate-800/90 bg-slate-950/60 p-3">
                <BarChart3 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                <div>
                  <p className="text-xs font-semibold text-white">Google Analytics</p>
                  <p className="text-[11px] text-slate-400">
                    Performance insight &amp; data-driven SEO
                  </p>
                </div>
              </div>
            </div>

            {/* Footer quote */}
            <div className="mt-4 rounded-xl border border-slate-800/90 bg-slate-950/80 px-3.5 py-2.5 text-center">
              <p className="text-[11px] leading-relaxed text-slate-300">
                {PROFILE.company} · {PROFILE.locationShort}
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
