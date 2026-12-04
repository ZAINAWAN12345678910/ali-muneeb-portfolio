import { ArrowUp } from 'lucide-react';
import { NAV_ITEMS, PROFILE } from '../data/portfolioData';
import { LinkedInIcon } from './Icons';

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-slate-800/80 bg-[#05070D] py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-8 md:grid-cols-12 md:items-start">
          <div className="md:col-span-5">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-cyan-400/30 bg-cyan-400/10 font-mono text-xs font-bold text-cyan-300">
                {PROFILE.initials}
              </span>
              <div>
                <p className="font-display text-base font-bold text-white">
                  {PROFILE.fullName}
                </p>
                <p className="text-xs text-slate-400">
                  {PROFILE.professionalTitle} · {PROFILE.company}
                </p>
              </div>
            </div>
            <p className="mt-4 max-w-sm text-xs leading-relaxed text-slate-400">
              Specializing in link building, keyword research, Google Analytics, and organic search growth in {PROFILE.locationFull}.
            </p>
          </div>

          <div className="md:col-span-4">
            <p className="font-mono text-[11px] tracking-wider text-slate-500 uppercase">
              Navigation
            </p>
            <ul className="mt-3 grid grid-cols-2 gap-2">
              {NAV_ITEMS.map((item) => (
                <li key={item.id}>
                  <a
                    href={item.href}
                    className="text-xs text-slate-400 transition-colors hover:text-cyan-300"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col items-start gap-3 md:col-span-3 md:items-end">
            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-800 bg-slate-900 px-4 py-2 text-xs font-medium text-slate-200 transition-colors hover:border-cyan-400/40 hover:text-cyan-300"
            >
              <LinkedInIcon className="h-3.5 w-3.5 text-cyan-400" />
              <span>LinkedIn Profile</span>
            </a>

            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Back to top"
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-slate-800 bg-slate-900/70 px-3.5 py-2 font-mono text-xs text-slate-300 transition-colors hover:border-cyan-400/40 hover:text-white"
            >
              <span>Back to Top</span>
              <ArrowUp className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-slate-800/80 pt-6 text-xs text-slate-500 sm:flex-row">
          <p>
            &copy; {new Date().getFullYear()} {PROFILE.fullName}. All rights reserved.
          </p>
          <p className="font-mono text-[11px]">
            {PROFILE.locationFull}
          </p>
        </div>
      </div>
    </footer>
  );
}
