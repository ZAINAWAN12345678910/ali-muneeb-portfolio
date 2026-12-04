import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { Briefcase, Calendar, MapPin } from 'lucide-react';
import { EXPERIENCE_DATA } from '../data/portfolioData';
import { SectionHeader } from './SectionHeader';

export function ExperienceTimeline() {
  const containerRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 75%', 'end 65%'],
  });

  const lineScaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section id="experience" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          index="05"
          eyebrow="Career Timeline"
          title="Professional Experience"
          subtitle="Verified roles spanning search engine optimization execution and academic instruction."
          icon={<Briefcase className="h-3.5 w-3.5" />}
        />

        <div ref={containerRef} className="relative mt-14 max-w-4xl">
          {/* Static background spine */}
          <div
            aria-hidden="true"
            className="absolute top-2 bottom-2 left-5 w-[2px] bg-slate-800/90 sm:left-7"
          />

          {/* Animated progress spine */}
          <motion.div
            aria-hidden="true"
            style={{
              scaleY: prefersReducedMotion ? 1 : lineScaleY,
              transformOrigin: 'top',
            }}
            className="absolute top-2 bottom-2 left-5 w-[2px] bg-gradient-to-b from-cyan-400 via-blue-500 to-emerald-400 sm:left-7"
          />

          <div className="space-y-8">
            {EXPERIENCE_DATA.map((item, idx) => (
              <motion.article
                key={item.id}
                initial={prefersReducedMotion ? false : { opacity: 0, x: -16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.45, delay: idx * 0.1 }}
                className="relative pl-14 sm:pl-20"
              >
                {/* Timeline node */}
                <div
                  aria-hidden="true"
                  className={`absolute top-6 left-2.5 flex h-6 w-6 items-center justify-center rounded-full border-2 sm:left-4.5 ${
                    item.current
                      ? 'border-cyan-400 bg-[#07090F] shadow-[0_0_16px_rgba(34,211,238,0.45)]'
                      : 'border-blue-400/70 bg-[#07090F]'
                  }`}
                >
                  <span
                    className={`h-2 w-2 rounded-full ${
                      item.current ? 'bg-cyan-400' : 'bg-blue-400'
                    }`}
                  />
                </div>

                <div className="glass-panel glass-panel-hover rounded-3xl p-6 sm:p-8">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <div className="flex flex-wrap items-center gap-2.5">
                        <h3 className="font-display text-xl font-bold text-white sm:text-2xl">
                          {item.company}
                        </h3>
                        {item.current && (
                          <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/30 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[11px] font-medium text-emerald-300">
                            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                            Current Role
                          </span>
                        )}
                      </div>
                      <p className="mt-1 text-base font-semibold text-cyan-300">
                        {item.role}
                      </p>
                    </div>

                    <span className="inline-flex items-center gap-1.5 rounded-xl border border-slate-800 bg-slate-900/90 px-3 py-1.5 font-mono text-xs text-slate-300">
                      <Calendar className="h-3.5 w-3.5 text-cyan-400" />
                      {item.duration}
                    </span>
                  </div>

                  <p className="mt-3 inline-flex items-center gap-1.5 text-xs text-slate-400 sm:text-sm">
                    <MapPin className="h-3.5 w-3.5 text-emerald-400" />
                    {item.location}
                  </p>

                  <p className="mt-4 text-sm leading-relaxed text-slate-300 sm:text-base">
                    {item.description}
                  </p>

                  <div className="mt-5 flex flex-wrap gap-2 border-t border-slate-800/80 pt-4">
                    {item.highlights.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-lg border border-slate-800 bg-slate-950/70 px-2.5 py-1 font-mono text-[11px] text-slate-300"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
