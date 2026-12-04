import { motion, useReducedMotion } from 'framer-motion';
import { FolderKanban, Globe, Image as ImageIcon, Info, Wrench } from 'lucide-react';
import { PROJECT_PLACEHOLDERS } from '../data/portfolioData';
import { SectionHeader } from './SectionHeader';

export function ProjectsSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="projects"
      className="relative border-y border-slate-800/60 bg-[#05070D]/80 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          index="06"
          eyebrow="Case Studies"
          title="SEO Projects & Case Studies"
          subtitle="Structured case-study slots prepared to showcase verified SEO engagements, strategies, and outcomes."
          icon={<FolderKanban className="h-3.5 w-3.5" />}
        />

        {/* Official Pending Notice Banner */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.4 }}
          className="mt-10 flex flex-col gap-3 rounded-2xl border border-cyan-400/25 bg-cyan-400/10 p-5 sm:flex-row sm:items-center sm:justify-between"
        >
          <div className="flex items-start gap-3">
            <Info className="mt-0.5 h-5 w-5 shrink-0 text-cyan-300" />
            <div>
              <p className="text-sm font-semibold text-white sm:text-base">
                SEO case studies and project details will be added soon.
              </p>
              <p className="mt-1 text-xs text-slate-300 sm:text-sm">
                Below are clearly labeled template placeholders demonstrating the fields supported for upcoming verified case studies.
              </p>
            </div>
          </div>
          <span className="shrink-0 self-start rounded-full border border-cyan-400/30 bg-[#07090F]/80 px-3 py-1 font-mono text-[11px] text-cyan-200 sm:self-center">
            Placeholder Templates
          </span>
        </motion.div>

        {/* Clearly Labeled Case Study Placeholder Cards */}
        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          {PROJECT_PLACEHOLDERS.map((project, idx) => (
            <motion.article
              key={project.id}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
              className="glass-panel overflow-hidden rounded-3xl border-dashed border-slate-700/90"
            >
              {/* Screenshot Placeholder Frame */}
              <div className="relative flex h-44 flex-col items-center justify-center border-b border-slate-800/80 bg-gradient-to-br from-slate-900 via-[#0B1120] to-slate-950 p-6">
                <div className="bg-seo-dots absolute inset-0 opacity-60" />
                <span className="absolute top-4 left-4 rounded-full border border-amber-400/30 bg-amber-400/10 px-3 py-1 font-mono text-[10px] tracking-wider text-amber-200 uppercase">
                  {project.slotLabel}
                </span>
                <div className="relative z-10 flex flex-col items-center text-center">
                  <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-slate-700 bg-slate-900/90 text-slate-400">
                    <ImageIcon className="h-5 w-5" />
                  </div>
                  <p className="mt-2.5 font-mono text-xs text-slate-400">
                    {project.screenshotLabel}
                  </p>
                </div>
              </div>

              {/* Structured Case Study Fields */}
              <div className="space-y-4 p-6 sm:p-7">
                <div>
                  <h3 className="font-display text-lg font-bold text-white sm:text-xl">
                    {project.title}
                  </h3>
                  <p className="mt-1.5 inline-flex items-center gap-1.5 font-mono text-xs text-slate-400">
                    <Globe className="h-3.5 w-3.5 text-cyan-400" />
                    <span>Website URL: {project.websiteUrl}</span>
                  </p>
                </div>

                <div className="grid gap-3 sm:grid-cols-2">
                  <div className="rounded-2xl border border-slate-800/90 bg-slate-950/60 p-3.5">
                    <p className="font-mono text-[10px] tracking-wider text-cyan-300 uppercase">
                      SEO Challenge
                    </p>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
                      {project.challenge}
                    </p>
                  </div>

                  <div className="rounded-2xl border border-slate-800/90 bg-slate-950/60 p-3.5">
                    <p className="font-mono text-[10px] tracking-wider text-blue-300 uppercase">
                      Strategy
                    </p>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
                      {project.strategy}
                    </p>
                  </div>
                </div>

                <div className="rounded-2xl border border-slate-800/90 bg-slate-950/60 p-3.5">
                  <p className="font-mono text-[10px] tracking-wider text-emerald-300 uppercase">
                    Results
                  </p>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
                    {project.results}
                  </p>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-800/80 pt-4">
                  <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-slate-400">
                    <Wrench className="h-3.5 w-3.5 text-cyan-400" />
                    Tools Supported:
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {project.toolsUsed.map((tool) => (
                      <span
                        key={tool}
                        className="rounded-lg border border-slate-800 bg-slate-900 px-2.5 py-1 font-mono text-[11px] text-slate-300"
                      >
                        {tool}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
