import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { BarChart3, CheckCircle2, Layers, Link2, Search } from 'lucide-react';
import { EXPERTISE_DATA, type ExpertiseItem } from '../data/portfolioData';
import { SectionHeader } from './SectionHeader';

const ICON_MAP: Record<ExpertiseItem['id'], typeof Link2> = {
  'expertise-link-building': Link2,
  'expertise-keyword-research': Search,
  'expertise-seo-analytics': BarChart3,
};

const ACCENT_STYLES: Record<
  ExpertiseItem['accent'],
  { bar: string; badge: string; check: string }
> = {
  cyan: {
    bar: 'from-cyan-400 to-blue-500',
    badge: 'border-cyan-400/30 bg-cyan-400/10 text-cyan-300',
    check: 'text-cyan-400',
  },
  blue: {
    bar: 'from-blue-500 to-indigo-400',
    badge: 'border-blue-400/30 bg-blue-500/10 text-blue-300',
    check: 'text-blue-400',
  },
  emerald: {
    bar: 'from-emerald-400 to-cyan-400',
    badge: 'border-emerald-400/30 bg-emerald-500/10 text-emerald-300',
    check: 'text-emerald-400',
  },
};

export function ExpertiseSection() {
  const [activeId, setActiveId] = useState<string>(EXPERTISE_DATA[0].id);
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="expertise"
      className="relative border-y border-slate-800/60 bg-[#05070D]/80 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          index="02"
          eyebrow="Core Capabilities"
          title="SEO Expertise"
          subtitle="Focused execution across off-page authority, search keyword discovery, and analytics-driven decision making."
          icon={<Layers className="h-3.5 w-3.5" />}
        />

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {EXPERTISE_DATA.map((item, idx) => {
            const Icon = ICON_MAP[item.id];
            const styles = ACCENT_STYLES[item.accent];
            const isSelected = activeId === item.id;

            return (
              <motion.article
                key={item.id}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: idx * 0.08 }}
                onMouseEnter={() => setActiveId(item.id)}
                onClick={() => setActiveId(item.id)}
                className={`glass-panel glass-panel-hover relative flex cursor-pointer flex-col justify-between overflow-hidden rounded-3xl p-6 sm:p-7 ${
                  isSelected ? 'border-cyan-400/35' : ''
                }`}
              >
                {/* Animated top accent bar inspired by reference pillar cards */}
                <div
                  aria-hidden="true"
                  className={`absolute top-0 left-0 h-1 bg-gradient-to-r transition-all duration-300 ${
                    styles.bar
                  } ${isSelected ? 'w-full' : 'w-16'}`}
                />

                <div>
                  <div className="flex items-center justify-between">
                    <span
                      className={`inline-flex h-11 w-11 items-center justify-center rounded-2xl border ${styles.badge}`}
                    >
                      <Icon className="h-5 w-5" />
                    </span>
                    <span className="font-mono text-xs font-semibold text-slate-500">
                      {item.number}
                    </span>
                  </div>

                  <h3 className="font-display mt-6 text-xl font-bold text-white">
                    {item.title}
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-slate-300">
                    {item.description}
                  </p>

                  <div className="mt-6 border-t border-slate-800/80 pt-5">
                    <p className="font-mono text-[10px] tracking-wider text-slate-500 uppercase">
                      Core Focus
                    </p>
                    <ul className="mt-3 space-y-2">
                      {item.focusAreas.map((focus) => (
                        <li
                          key={focus}
                          className="flex items-center gap-2 text-xs text-slate-300"
                        >
                          <CheckCircle2 className={`h-3.5 w-3.5 shrink-0 ${styles.check}`} />
                          <span>{focus}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="mt-6 flex flex-wrap gap-2 border-t border-slate-800/70 pt-4">
                  {item.tools.map((tool) => (
                    <span
                      key={tool}
                      className="rounded-lg border border-slate-800 bg-slate-900/90 px-2.5 py-1 font-mono text-[11px] text-slate-300"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
