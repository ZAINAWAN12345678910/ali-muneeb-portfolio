import { motion, useReducedMotion } from 'framer-motion';
import {
  ArrowRight,
  Compass,
  Handshake,
  Link2,
  MapPin,
  Search,
  TrendingUp,
  UserCheck,
} from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { LinkedInIcon } from './Icons';
import { SectionHeader } from './SectionHeader';

const HIGHLIGHTS = [
  {
    icon: Link2,
    title: 'Valuable Backlinks',
    description:
      'Focused on quality link acquisition that strengthens authority and search visibility.',
    accent: 'text-cyan-400 bg-cyan-400/10 border-cyan-400/25',
  },
  {
    icon: Search,
    title: 'Keyword Strategy',
    description:
      'Uncovering relevant search terms that connect businesses with organic audiences.',
    accent: 'text-blue-400 bg-blue-400/10 border-blue-400/25',
  },
  {
    icon: TrendingUp,
    title: 'Organic Search Growth',
    description:
      'Helping clients strengthen rankings and organic traffic through data-backed work.',
    accent: 'text-emerald-400 bg-emerald-400/10 border-emerald-400/25',
  },
];

export function AboutSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section id="about" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          index="01"
          eyebrow="About Me"
          title={PROFILE.aboutHeading}
          subtitle="Combining off-page link strategy, keyword intelligence, and analytics to support lasting organic search visibility."
          icon={<UserCheck className="h-3.5 w-3.5" />}
        />

        <div className="mt-12 grid gap-8 lg:grid-cols-12 lg:items-start">
          {/* Left Column: Profile Frame + Code Identity Block */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45 }}
            className="glass-panel min-w-0 rounded-3xl p-6 lg:col-span-5"
          >
            <div className="flex items-center gap-4">
              <div className="relative h-28 w-24 shrink-0 overflow-hidden rounded-2xl border border-cyan-400/35 bg-slate-100 shadow-lg shadow-slate-950/50">
                <img
                  src="/ali-muneeb-awan.jpg"
                  alt="Ali Muneeb Awan portrait"
                  className="h-full w-full object-cover object-top"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-8 bg-gradient-to-t from-slate-950/60 to-transparent"
                />
              </div>
              <div>
                <h3 className="font-display text-xl font-bold text-white">
                  {PROFILE.fullName}
                </h3>
                <p className="mt-0.5 text-sm font-medium text-cyan-300">
                  {PROFILE.professionalTitle}
                </p>
                <p className="mt-1.5 inline-flex items-center gap-1.5 text-xs text-slate-400">
                  <MapPin className="h-3.5 w-3.5 text-emerald-400" />
                  {PROFILE.locationFull}
                </p>
              </div>
            </div>

            {/* Embedded Code-Style Profile Spec */}
            <div className="mt-6 overflow-hidden rounded-2xl border border-slate-800 bg-[#060911]">
              <div className="flex items-center justify-between border-b border-slate-800/80 bg-slate-900/70 px-4 py-2.5">
                <div className="flex items-center gap-1.5" aria-hidden="true">
                  <span className="h-2.5 w-2.5 rounded-full bg-rose-500/75" />
                  <span className="h-2.5 w-2.5 rounded-full bg-amber-400/75" />
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/75" />
                </div>
                <span className="font-mono text-[11px] text-slate-400">
                  seo-profile.ts
                </span>
              </div>
              <pre className="overflow-x-auto p-4 font-mono text-xs leading-6 text-slate-300">
                <code>
                  <span className="text-blue-400">const</span>{' '}
                  <span className="text-cyan-300">seoProfile</span> = {'{\n'}
                  {'  '}name: <span className="text-emerald-300">'{PROFILE.fullName}'</span>,{'\n'}
                  {'  '}role: <span className="text-emerald-300">'SEO Executive'</span>,{'\n'}
                  {'  '}company: <span className="text-emerald-300">'{PROFILE.company}'</span>,{'\n'}
                  {'  '}since: <span className="text-emerald-300">'September 2021'</span>,{'\n'}
                  {'  '}focus: [<span className="text-amber-300">'Link Building'</span>,{' '}
                  <span className="text-amber-300">'Keywords'</span>,{' '}
                  <span className="text-amber-300">'GA'</span>]{'\n'}
                  {'}'};
                </code>
              </pre>
            </div>

            {/* Two Mini Focus Tiles */}
            <div className="mt-5 grid grid-cols-2 gap-3">
              <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-3.5">
                <Handshake className="h-4 w-4 text-cyan-400" />
                <p className="mt-2 text-xs font-semibold text-white">
                  Industry Relationships
                </p>
                <p className="mt-0.5 text-[11px] text-slate-400">
                  Meaningful outreach &amp; collaboration
                </p>
              </div>
              <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-3.5">
                <Compass className="h-4 w-4 text-emerald-400" />
                <p className="mt-2 text-xs font-semibold text-white">
                  Continuous Learning
                </p>
                <p className="mt-0.5 text-[11px] text-slate-400">
                  Adapting to search evolution
                </p>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Narrative + Specialization Cards */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.08 }}
            className="min-w-0 lg:col-span-7"
          >
            <div className="glass-panel rounded-3xl p-6 sm:p-8">
              <p className="font-mono text-xs tracking-wider text-cyan-300 uppercase">
                Professional Introduction
              </p>

              <p className="mt-4 text-base leading-relaxed text-slate-200 sm:text-lg">
                {PROFILE.aboutIntro}
              </p>

              <p className="mt-4 text-sm leading-relaxed text-slate-400 sm:text-base">
                {PROFILE.summary}
              </p>

              {/* SEO Specialization Highlights Grid */}
              <div className="mt-8 grid gap-4 sm:grid-cols-3">
                {HIGHLIGHTS.map((item) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.title}
                      className="rounded-2xl border border-slate-800/90 bg-slate-950/60 p-4 transition-colors hover:border-cyan-400/35"
                    >
                      <div
                        className={`inline-flex h-9 w-9 items-center justify-center rounded-xl border ${item.accent}`}
                      >
                        <Icon className="h-4 w-4" />
                      </div>
                      <h3 className="mt-3 text-sm font-semibold text-white">
                        {item.title}
                      </h3>
                      <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
                        {item.description}
                      </p>
                    </div>
                  );
                })}
              </div>

              {/* Action links */}
              <div className="mt-8 flex flex-wrap items-center gap-4 border-t border-slate-800/80 pt-6">
                <a
                  href="#skills"
                  className="inline-flex items-center gap-2 rounded-xl border border-cyan-400/30 bg-cyan-400/10 px-4 py-2.5 text-sm font-semibold text-cyan-200 transition-colors hover:bg-cyan-400/20"
                >
                  <span>Explore SEO Skills</span>
                  <ArrowRight className="h-4 w-4" />
                </a>
                <a
                  href={PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-700/80 bg-slate-900/70 px-4 py-2.5 text-sm font-medium text-slate-200 transition-colors hover:border-cyan-400/40 hover:text-white"
                >
                  <LinkedInIcon className="h-4 w-4 text-cyan-400" />
                  <span>Connect on LinkedIn</span>
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
