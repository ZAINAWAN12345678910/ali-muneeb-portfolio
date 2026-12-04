import { motion, useReducedMotion } from 'framer-motion';
import { Wrench } from 'lucide-react';
import { TOOLS_DATA, type ToolItem } from '../data/portfolioData';
import { SectionHeader } from './SectionHeader';

function ToolLogoMark({ id }: { id: ToolItem['id'] }) {
  switch (id) {
    case 'tool-ahrefs':
      return (
        <svg viewBox="0 0 40 40" className="h-8 w-8" aria-hidden="true">
          <rect width="40" height="40" rx="10" fill="#1D4ED8" fillOpacity="0.18" />
          <path
            d="M12 29L20 11L28 29M15.2 22.5H24.8"
            stroke="#60A5FA"
            strokeWidth="2.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'tool-moz':
      return (
        <svg viewBox="0 0 40 40" className="h-8 w-8" aria-hidden="true">
          <rect width="40" height="40" rx="10" fill="#06B6D4" fillOpacity="0.16" />
          <path
            d="M10 28V12L20 22L30 12V28"
            stroke="#22D3EE"
            strokeWidth="2.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'tool-semrush':
      return (
        <svg viewBox="0 0 40 40" className="h-8 w-8" aria-hidden="true">
          <rect width="40" height="40" rx="10" fill="#10B981" fillOpacity="0.16" />
          <circle cx="20" cy="20" r="8.5" stroke="#34D399" strokeWidth="2.2" />
          <path
            d="M14.5 22.5C17 17.5 23 16 27 14"
            stroke="#34D399"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
        </svg>
      );
    case 'tool-google-analytics':
    default:
      return (
        <svg viewBox="0 0 40 40" className="h-8 w-8" aria-hidden="true">
          <rect width="40" height="40" rx="10" fill="#6366F1" fillOpacity="0.18" />
          <rect x="11" y="23" width="4.5" height="7" rx="2" fill="#818CF8" />
          <rect x="18" y="17" width="4.5" height="13" rx="2" fill="#60A5FA" />
          <rect x="25" y="10" width="4.5" height="20" rx="2" fill="#22D3EE" />
        </svg>
      );
  }
}

export function ToolsSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="tools"
      className="relative border-y border-slate-800/60 bg-[#05070D]/80 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          index="04"
          eyebrow="SEO Software Stack"
          title="SEO Tools Showcase"
          subtitle="Core industry platforms used for backlink discovery, keyword research, competitive analysis, and organic traffic measurement."
          icon={<Wrench className="h-3.5 w-3.5" />}
        />

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {TOOLS_DATA.map((tool, index) => (
            <motion.article
              key={tool.id}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, delay: index * 0.06 }}
              whileHover={prefersReducedMotion ? undefined : { y: -5 }}
              className="glass-panel glass-panel-hover flex flex-col justify-between rounded-2xl p-6"
            >
              <div>
                <div className="flex items-center justify-between">
                  <ToolLogoMark id={tool.id} />
                  <span className="rounded-full border border-slate-800 bg-slate-900/90 px-2.5 py-1 font-mono text-[10px] text-slate-400">
                    {tool.workflowRole}
                  </span>
                </div>

                <h3 className="font-display mt-5 text-lg font-bold text-white">
                  {tool.name}
                </h3>
                <p className="mt-1 font-mono text-[11px] text-cyan-300">
                  {tool.category}
                </p>

                <p className="mt-3 text-sm leading-relaxed text-slate-400">
                  {tool.explanation}
                </p>
              </div>

              <div className="mt-5 border-t border-slate-800/80 pt-3 font-mono text-[11px] text-slate-500">
                Daily SEO Workflow Platform
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
