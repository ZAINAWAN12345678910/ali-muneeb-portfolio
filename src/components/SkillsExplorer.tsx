import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  Activity,
  BarChart3,
  ChevronDown,
  Compass,
  Grid,
  Link2,
  Radar,
  Search,
  Sparkles,
} from 'lucide-react';
import {
  SKILL_CATEGORIES,
  SKILLS_DATA,
  type SkillCategory,
  type SkillItem,
} from '../data/portfolioData';
import { SectionHeader } from './SectionHeader';

const SKILL_ICONS: Record<string, typeof Link2> = {
  'link-building': Link2,
  'keyword-research': Search,
  'google-analytics': BarChart3,
  ahrefs: Radar,
  moz: Compass,
  semrush: Activity,
};

const COLOR_MAP: Record<
  SkillItem['accentColor'],
  { border: string; badge: string; symbol: string }
> = {
  cyan: {
    border: 'border-cyan-400/45 bg-cyan-400/5',
    badge: 'text-cyan-300 bg-cyan-400/10 border-cyan-400/25',
    symbol: 'text-cyan-300',
  },
  blue: {
    border: 'border-blue-400/45 bg-blue-500/5',
    badge: 'text-blue-300 bg-blue-500/10 border-blue-400/25',
    symbol: 'text-blue-300',
  },
  emerald: {
    border: 'border-emerald-400/45 bg-emerald-500/5',
    badge: 'text-emerald-300 bg-emerald-500/10 border-emerald-400/25',
    symbol: 'text-emerald-300',
  },
};

export function SkillsExplorer() {
  const [selectedCategory, setSelectedCategory] =
    useState<SkillCategory>('All Skills');
  const [expandedId, setExpandedId] = useState<string>('link-building');
  const prefersReducedMotion = useReducedMotion();

  const filteredSkills =
    selectedCategory === 'All Skills'
      ? SKILLS_DATA
      : SKILLS_DATA.filter((skill) => skill.category === selectedCategory);

  const activeSkill =
    filteredSkills.find((item) => item.id === expandedId) ?? filteredSkills[0];

  const handleToggle = (id: string) => {
    setExpandedId((prev) => (prev === id ? '' : id));
  };

  return (
    <section id="skills" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeader
            index="03"
            eyebrow="SEO Elements Explorer"
            title="Interactive SEO Skills Explorer"
            subtitle="Filter core SEO competencies and research platforms, or select any element tile to expand its workflow details."
            icon={<Grid className="h-3.5 w-3.5" />}
          />

          {/* Category Filter Pills */}
          <div
            role="tablist"
            aria-label="Filter skills by category"
            className="inline-flex flex-wrap gap-1.5 rounded-2xl border border-slate-800 bg-slate-900/80 p-1.5 backdrop-blur-md"
          >
            {SKILL_CATEGORIES.map((category) => {
              const isActive = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => {
                    setSelectedCategory(category);
                    const nextList =
                      category === 'All Skills'
                        ? SKILLS_DATA
                        : SKILLS_DATA.filter((s) => s.category === category);
                    if (nextList.length > 0) {
                      setExpandedId(nextList[0].id);
                    }
                  }}
                  className={`cursor-pointer rounded-xl px-3.5 py-2 text-xs font-semibold transition-all focus-visible:ring-2 focus-visible:ring-cyan-400 focus-visible:outline-none sm:text-sm ${
                    isActive
                      ? 'bg-gradient-to-r from-blue-600 to-cyan-500 text-white shadow-sm shadow-cyan-500/20'
                      : 'text-slate-400 hover:bg-slate-800/70 hover:text-slate-100'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Category Legend */}
        <div className="mt-8 flex flex-wrap items-center gap-5 border-b border-slate-800/80 pb-5 font-mono text-xs text-slate-400">
          <span className="inline-flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full border border-cyan-400 bg-cyan-400/25" />
            SEO
          </span>
          <span className="inline-flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full border border-emerald-400 bg-emerald-400/25" />
            Analytics
          </span>
          <span className="inline-flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full border border-blue-400 bg-blue-400/25" />
            SEO Tools
          </span>
        </div>

        {/* Interactive Periodic-Style Skill Cards */}
        <motion.div
          layout={!prefersReducedMotion}
          className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {filteredSkills.map((skill) => {
              const Icon = SKILL_ICONS[skill.id] ?? Sparkles;
              const palette = COLOR_MAP[skill.accentColor];
              const isExpanded = expandedId === skill.id;

              return (
                <motion.div
                  key={skill.id}
                  layout={!prefersReducedMotion}
                  initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={prefersReducedMotion ? undefined : { opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.25 }}
                  whileHover={prefersReducedMotion ? undefined : { y: -4 }}
                  className={`glass-panel overflow-hidden rounded-2xl transition-colors ${
                    isExpanded ? palette.border : 'hover:border-slate-700'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => handleToggle(skill.id)}
                    aria-expanded={isExpanded}
                    className="w-full cursor-pointer p-5 text-left focus-visible:ring-2 focus-visible:ring-cyan-400 focus-visible:outline-none"
                  >
                    {/* Periodic header row */}
                    <div className="flex items-start justify-between">
                      <span className="font-mono text-xs text-slate-500">
                        {skill.indexNumber}
                      </span>
                      <span
                        className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 font-mono text-[10px] uppercase ${palette.badge}`}
                      >
                        {skill.category}
                      </span>
                    </div>

                    {/* Symbol & Icon row */}
                    <div className="mt-3 flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div
                          className={`flex h-11 w-11 items-center justify-center rounded-xl border ${palette.badge}`}
                        >
                          <Icon className="h-5 w-5" />
                        </div>
                        <div>
                          <span
                            className={`font-mono text-xs font-bold tracking-widest ${palette.symbol}`}
                          >
                            {skill.symbol}
                          </span>
                          <h3 className="font-display text-lg font-bold text-white">
                            {skill.name}
                          </h3>
                        </div>
                      </div>

                      <ChevronDown
                        className={`h-4 w-4 text-slate-400 transition-transform duration-200 ${
                          isExpanded ? 'rotate-180 text-cyan-300' : ''
                        }`}
                      />
                    </div>

                    <p className="mt-3 text-sm leading-relaxed text-slate-300">
                      {skill.shortExplanation}
                    </p>
                  </button>

                  {/* Expandable Details */}
                  <AnimatePresence initial={false}>
                    {isExpanded && (
                      <motion.div
                        initial={
                          prefersReducedMotion ? false : { height: 0, opacity: 0 }
                        }
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={
                          prefersReducedMotion
                            ? undefined
                            : { height: 0, opacity: 0 }
                        }
                        transition={{ duration: 0.22 }}
                        className="overflow-hidden border-t border-slate-800/80 bg-slate-950/60"
                      >
                        <div className="space-y-2 px-5 py-4">
                          <p className="font-mono text-[10px] tracking-wider text-cyan-300 uppercase">
                            Workflow Details
                          </p>
                          {skill.expandedDetails.map((detail) => (
                            <p
                              key={detail}
                              className="text-xs leading-relaxed text-slate-300"
                            >
                              • {detail}
                            </p>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>

        {/* Live Inspector Strip (Reference-inspired, no unverified proficiency levels) */}
        {activeSkill && (
          <div className="glass-panel mt-6 flex flex-col gap-3 rounded-2xl p-5 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-3">
              <span className="rounded-lg border border-cyan-400/30 bg-cyan-400/10 px-2.5 py-1 font-mono text-xs font-bold text-cyan-300">
                #{activeSkill.indexNumber} · {activeSkill.symbol}
              </span>
              <div>
                <p className="text-sm font-semibold text-white">
                  {activeSkill.name}
                </p>
                <p className="text-xs text-slate-400">
                  {activeSkill.shortExplanation}
                </p>
              </div>
            </div>
            <span className="shrink-0 rounded-full border border-slate-700 bg-slate-900 px-3 py-1 font-mono text-[11px] text-slate-300">
              Category: {activeSkill.category}
            </span>
          </div>
        )}
      </div>
    </section>
  );
}
