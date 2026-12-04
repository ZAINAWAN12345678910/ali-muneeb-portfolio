import { useRef, useState, type FormEvent } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { CornerDownLeft, Terminal } from 'lucide-react';
import { EXPERIENCE_DATA, PROFILE } from '../data/portfolioData';
import { SectionHeader } from './SectionHeader';

type CommandKey =
  | 'help'
  | 'about'
  | 'skills'
  | 'tools'
  | 'experience'
  | 'contact';

interface TerminalEntry {
  id: string;
  command: string;
  title: string;
  lines: string[];
  tone?: 'cyan' | 'blue' | 'emerald' | 'amber';
}

const PRESET_COMMANDS: CommandKey[] = [
  'help',
  'about',
  'skills',
  'tools',
  'experience',
  'contact',
];

function evaluateCommand(rawInput: string): TerminalEntry | null {
  const cmd = rawInput.trim().toLowerCase();
  const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;

  switch (cmd) {
    case 'help':
      return {
        id,
        command: cmd,
        title: 'Available Commands',
        tone: 'cyan',
        lines: [
          'about       — View Ali Muneeb Awan’s professional summary',
          'skills      — List core SEO competencies',
          'tools       — List SEO platforms used in daily workflows',
          'experience  — View verified career timeline',
          'contact     — View LinkedIn connection details',
          'clear       — Clear terminal output history',
        ],
      };
    case 'about':
      return {
        id,
        command: cmd,
        title: `${PROFILE.fullName} — ${PROFILE.professionalTitle}`,
        tone: 'blue',
        lines: [
          `Company: ${PROFILE.company} (${PROFILE.locationFull})`,
          `Experience: ${PROFILE.experienceSince}`,
          PROFILE.summary,
        ],
      };
    case 'skills':
      return {
        id,
        command: cmd,
        title: 'Core SEO Skills',
        tone: 'emerald',
        lines: [
          'Link Building, Keyword Research, Google Analytics.',
          'Focus: Valuable backlinks, organic search growth, and industry relationships.',
        ],
      };
    case 'tools':
      return {
        id,
        command: cmd,
        title: 'SEO Tools',
        tone: 'cyan',
        lines: [
          'Ahrefs, Moz, SEMrush (plus Google Analytics for organic traffic insights).',
        ],
      };
    case 'experience':
      return {
        id,
        command: cmd,
        title: 'Verified Experience',
        tone: 'blue',
        lines: EXPERIENCE_DATA.map(
          (exp) =>
            `• ${exp.role} at ${exp.company} (${exp.duration}) — ${exp.location}`
        ),
      };
    case 'contact':
      return {
        id,
        command: cmd,
        title: 'Connect with Ali Muneeb Awan',
        tone: 'emerald',
        lines: [
          `LinkedIn: ${PROFILE.linkedinUrl}`,
          `Location: ${PROFILE.locationFull}`,
          'Use the Contact section below or connect directly via LinkedIn.',
        ],
      };
    default:
      return {
        id,
        command: cmd || '(empty)',
        title: 'Unknown Command',
        tone: 'amber',
        lines: [
          `Command "${rawInput.trim()}" is not recognized.`,
          'Type "help" or click one of the preset commands below.',
        ],
      };
  }
}

const TONE_CLASSES: Record<NonNullable<TerminalEntry['tone']>, string> = {
  cyan: 'text-cyan-300',
  blue: 'text-blue-300',
  emerald: 'text-emerald-300',
  amber: 'text-amber-300',
};

export function InteractiveTerminal() {
  const [input, setInput] = useState('');
  const [history, setHistory] = useState<TerminalEntry[]>(() => {
    const initial = evaluateCommand('about');
    return initial ? [initial] : [];
  });
  const outputRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const runCommand = (rawCmd: string) => {
    const normalized = rawCmd.trim().toLowerCase();
    if (!normalized) return;

    if (normalized === 'clear') {
      setHistory([]);
      setInput('');
      return;
    }

    const result = evaluateCommand(normalized);
    if (result) {
      setHistory((prev) => [...prev, result]);
      setInput('');
      window.setTimeout(() => {
        outputRef.current?.scrollTo({
          top: outputRef.current.scrollHeight,
          behavior: prefersReducedMotion ? 'auto' : 'smooth',
        });
      }, 40);
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    runCommand(input);
  };

  return (
    <section id="terminal" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          index="07"
          eyebrow="Interactive Profile CLI"
          title="Explore Ali's SEO Profile"
          subtitle="Run a command below or select a preset pill to inspect Ali's verified SEO focus, tools, and experience."
          icon={<Terminal className="h-3.5 w-3.5" />}
        />

        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45 }}
          className="mt-10 overflow-hidden rounded-3xl border border-slate-800 bg-[#070B14] shadow-2xl shadow-slate-950/90"
        >
          {/* Terminal Title Bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800/90 bg-[#0D1322] px-5 py-3.5">
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-1.5" aria-hidden="true">
                <span className="h-3 w-3 rounded-full bg-rose-500/80" />
                <span className="h-3 w-3 rounded-full bg-amber-400/80" />
                <span className="h-3 w-3 rounded-full bg-emerald-400/80" />
              </div>
              <span className="font-mono text-xs text-slate-300">
                ali@seo-profile:~$
              </span>
            </div>

            <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/25 bg-emerald-400/10 px-2.5 py-0.5 font-mono text-[10px] text-emerald-300 uppercase">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
              Interactive
            </span>
          </div>

          {/* Output History */}
          <div
            ref={outputRef}
            aria-live="polite"
            className="max-h-[340px] min-h-[240px] space-y-5 overflow-y-auto p-5 font-mono text-xs sm:p-6 sm:text-sm"
          >
            {history.length === 0 ? (
              <p className="text-slate-500">
                Terminal cleared. Type <span className="text-cyan-300">help</span> or click a preset command below.
              </p>
            ) : (
              history.map((entry) => (
                <div key={entry.id} className="space-y-1.5">
                  <div className="flex items-center gap-2 text-slate-400">
                    <span className="text-cyan-400">$</span>
                    <span className="text-slate-100">{entry.command}</span>
                  </div>
                  <div className="border-l-2 border-slate-800 pl-4">
                    <p
                      className={`font-semibold ${
                        TONE_CLASSES[entry.tone ?? 'cyan']
                      }`}
                    >
                      {entry.title}
                    </p>
                    <div className="mt-1 space-y-1 text-slate-300">
                      {entry.lines.map((line, i) => (
                        <p key={`${entry.id}-line-${i}`} className="leading-relaxed">
                          {line}
                        </p>
                      ))}
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Preset Command Buttons */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-800/80 bg-[#0A0F1B] px-5 py-3">
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-mono text-[10px] tracking-wider text-slate-500 uppercase">
                Presets:
              </span>
              {PRESET_COMMANDS.map((cmd) => (
                <button
                  key={cmd}
                  type="button"
                  onClick={() => runCommand(cmd)}
                  className="cursor-pointer rounded-lg border border-slate-700/80 bg-slate-900 px-2.5 py-1 font-mono text-xs text-slate-200 transition-colors hover:border-cyan-400/50 hover:text-cyan-300 focus-visible:ring-2 focus-visible:ring-cyan-400 focus-visible:outline-none"
                >
                  {cmd}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() => runCommand('clear')}
              className="cursor-pointer rounded-lg border border-slate-800 bg-slate-950 px-2.5 py-1 font-mono text-xs text-slate-400 transition-colors hover:border-slate-700 hover:text-slate-200 focus-visible:ring-2 focus-visible:ring-cyan-400 focus-visible:outline-none"
            >
              clear
            </button>
          </div>

          {/* Interactive Prompt Footer */}
          <form
            onSubmit={handleSubmit}
            className="flex items-center gap-3 border-t border-slate-800/90 bg-[#060911] px-5 py-3.5"
          >
            <span className="font-mono text-sm font-bold text-cyan-400">&gt;</span>
            <label htmlFor="terminal-command-input" className="sr-only">
              Type a terminal command
            </label>
            <input
              id="terminal-command-input"
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Type a command (help, about, skills, tools, experience, contact)..."
              className="w-full bg-transparent font-mono text-xs text-slate-100 placeholder:text-slate-500 focus:outline-none sm:text-sm"
            />
            <span
              aria-hidden="true"
              className={`h-4 w-2 bg-cyan-400 ${
                prefersReducedMotion ? '' : 'animate-pulse'
              }`}
            />
            <button
              type="submit"
              aria-label="Run terminal command"
              className="inline-flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-full bg-cyan-500/20 text-cyan-300 transition-colors hover:bg-cyan-500/35 focus-visible:ring-2 focus-visible:ring-cyan-400 focus-visible:outline-none"
            >
              <CornerDownLeft className="h-4 w-4" />
            </button>
          </form>
        </motion.div>
      </div>
    </section>
  );
}
