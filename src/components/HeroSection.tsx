import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  ArrowDown,
  ArrowRight,
  Building2,
  MapPin,
  Sparkles,
} from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { LinkedInIcon } from './Icons';
import { InteractiveIdCard } from './InteractiveIdCard';

const ROTATING_FOCUS = [
  'Link Building',
  'Keyword Research',
  'Google Analytics',
  'Organic Search Growth',
];

export function HeroSection() {
  const [focusIndex, setFocusIndex] = useState(0);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion) return;
    const timer = window.setInterval(() => {
      setFocusIndex((prev) => (prev + 1) % ROTATING_FOCUS.length);
    }, 2800);
    return () => window.clearInterval(timer);
  }, [prefersReducedMotion]);

  const fadeUp = (delay: number) =>
    prefersReducedMotion
      ? {}
      : {
          initial: { opacity: 0, y: 20 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.5, delay, ease: [0.22, 1, 0.36, 1] as const },
        };

  return (
    <section id="home" className="relative pt-28 pb-12 sm:pt-36 sm:pb-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Hero Copy */}
          <div className="min-w-0 lg:col-span-7">
            {/* Status & Label Row */}
            <motion.div {...fadeUp(0)} className="flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-2 rounded-full border border-cyan-400/30 bg-cyan-400/10 px-3.5 py-1.5 font-mono text-[11px] font-semibold tracking-[0.16em] text-cyan-300 uppercase">
                <Sparkles className="h-3.5 w-3.5" />
                {PROFILE.heroLabel}
              </span>

              {/* Neutral Role Status Component (does not claim unconfirmed availability) */}
              <span
                aria-label="Current role status"
                className="inline-flex items-center gap-2 rounded-full border border-slate-700/80 bg-slate-900/80 px-3.5 py-1.5 text-xs font-medium text-slate-300 backdrop-blur-sm"
              >
                <span className="relative flex h-2 w-2">
                  {!prefersReducedMotion && (
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                  )}
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
                </span>
                <span>{PROFILE.statusBadge}</span>
              </span>
            </motion.div>

            {/* Main Heading */}
            <motion.h1
              {...fadeUp(0.08)}
              className="font-display mt-6 text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl xl:text-[4rem] xl:leading-[1.08]"
            >
              {PROFILE.heroHeading}
            </motion.h1>

            {/* Professional Title & Animated Specialization Reveal */}
            <motion.div {...fadeUp(0.14)} className="mt-4 space-y-2">
              <p className="text-gradient-seo font-display text-xl font-bold sm:text-2xl lg:text-3xl">
                {PROFILE.professionalTitle}
              </p>

              <div className="flex items-center gap-2 font-mono text-xs text-slate-400 sm:text-sm">
                <span className="text-slate-500">Focus //</span>
                <div className="relative h-6 overflow-hidden">
                  <AnimatePresence mode="wait">
                    <motion.span
                      key={ROTATING_FOCUS[focusIndex]}
                      initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={prefersReducedMotion ? undefined : { opacity: 0, y: -12 }}
                      transition={{ duration: 0.28 }}
                      className="inline-block font-semibold text-cyan-300"
                    >
                      {ROTATING_FOCUS[focusIndex]}
                    </motion.span>
                  </AnimatePresence>
                </div>
              </div>
            </motion.div>

            {/* Hero Tagline */}
            <motion.blockquote
              {...fadeUp(0.2)}
              className="mt-6 border-l-2 border-cyan-400/60 pl-4 text-lg font-medium text-slate-200 sm:text-xl"
            >
              &ldquo;{PROFILE.heroTagline}&rdquo;
            </motion.blockquote>

            {/* Supporting Text */}
            <motion.p
              {...fadeUp(0.26)}
              className="mt-4 max-w-2xl text-base leading-relaxed text-slate-400 sm:text-lg"
            >
              {PROFILE.heroSupporting}
            </motion.p>

            {/* Primary & Secondary CTAs */}
            <motion.div
              {...fadeUp(0.32)}
              className="mt-8 flex flex-wrap items-center gap-4"
            >
              <a
                href="#expertise"
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 via-blue-500 to-cyan-500 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-blue-600/25 transition-all hover:-translate-y-0.5 hover:brightness-110 focus-visible:ring-2 focus-visible:ring-cyan-300 focus-visible:outline-none"
              >
                <span>Explore My Expertise</span>
                <ArrowRight className="h-4 w-4" />
              </a>

              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-700/90 bg-slate-900/75 px-6 py-3.5 text-sm font-semibold text-slate-100 backdrop-blur-sm transition-all hover:-translate-y-0.5 hover:border-cyan-400/50 hover:text-cyan-200 focus-visible:ring-2 focus-visible:ring-cyan-400 focus-visible:outline-none"
              >
                <span>Let's Connect</span>
                <ArrowRight className="h-4 w-4" />
              </a>
            </motion.div>

            {/* LinkedIn & Location Row */}
            <motion.div
              {...fadeUp(0.38)}
              className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-slate-800/80 pt-6 text-sm text-slate-400"
            >
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 font-medium text-slate-200 transition-colors hover:text-cyan-300 focus-visible:ring-2 focus-visible:ring-cyan-400 focus-visible:outline-none"
              >
                <LinkedInIcon className="h-4 w-4 text-cyan-400" />
                <span>LinkedIn Profile</span>
              </a>

              <span className="inline-flex items-center gap-1.5">
                <Building2 className="h-4 w-4 text-blue-400" />
                <span>{PROFILE.company}</span>
              </span>

              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-4 w-4 text-emerald-400" />
                <span>{PROFILE.locationFull}</span>
              </span>
            </motion.div>
          </div>

          {/* Right Column: Interactive 3D ID Card */}
          <motion.div
            {...fadeUp(0.2)}
            className="min-w-0 lg:col-span-5"
          >
            <InteractiveIdCard />
          </motion.div>
        </div>

        {/* Scroll Anchor */}
        <div className="mt-12 flex justify-center">
          <a
            href="#about"
            className="inline-flex flex-col items-center gap-1.5 font-mono text-[11px] tracking-widest text-slate-500 uppercase transition-colors hover:text-cyan-300"
          >
            <span>Scroll</span>
            <ArrowDown className="h-4 w-4" />
          </a>
        </div>
      </div>

      {/* Reference-Inspired Dark Contrast Snapshot Strip (Strictly Verified Facts) */}
      <div className="mt-10 border-y border-slate-800/70 bg-[#05070D]/90">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-6 px-4 py-7 sm:px-6 lg:grid-cols-4 lg:px-8">
          <div>
            <p className="font-mono text-[11px] tracking-wider text-slate-500 uppercase">
              Current Role
            </p>
            <p className="mt-1 text-sm font-semibold text-white sm:text-base">
              SEO Executive
            </p>
          </div>
          <div>
            <p className="font-mono text-[11px] tracking-wider text-slate-500 uppercase">
              Organization
            </p>
            <p className="mt-1 text-sm font-semibold text-cyan-300 sm:text-base">
              {PROFILE.company}
            </p>
          </div>
          <div>
            <p className="font-mono text-[11px] tracking-wider text-slate-500 uppercase">
              Experience Tenure
            </p>
            <p className="mt-1 text-sm font-semibold text-white sm:text-base">
              {PROFILE.experienceSince}
            </p>
          </div>
          <div>
            <p className="font-mono text-[11px] tracking-wider text-slate-500 uppercase">
              Core Toolkit
            </p>
            <p className="mt-1 text-sm font-semibold text-emerald-300 sm:text-base">
              Ahrefs · Moz · SEMrush · GA
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
