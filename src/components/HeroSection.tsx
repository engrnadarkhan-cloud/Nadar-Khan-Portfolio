import {
  ArrowUpRight,
  BookOpenCheck,
  Bot,
  Building2,
  Cpu,
  FileDown,
  GitBranch,
  Github,
  GraduationCap,
  Linkedin,
  Mail,
  Medal,
  Phone,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import { CREDENTIAL_HIGHLIGHTS, PROFILE_DATA } from '../data/portfolioData';
import { getNextTypewriterStep, type TypewriterState } from '../utils/typewriter';

interface HeroSectionProps {
  onOpenCv?: () => void;
}

const HERO_TYPEWRITER_TITLES = [
  'Civil Engineer & Construction Management Professional',
  'Gold Medalist (BS Civil) • MS CE&M (NUST)',
  'Q1 Elsevier Published Researcher',
  'GenAI & Engineering Automation App Developer',
] as const;

const DOMAIN_PILLARS = [
  {
    code: '01',
    title: 'Construction & Billing Execution',
    detail: 'KPPRA 2014, FIDIC, CPWD-26 Running Account Bills, Primavera P6',
    icon: Building2,
    tone: 'amber' as const,
  },
  {
    code: '02',
    title: 'System Dynamics Research',
    detail: 'Q1 Elsevier Published Author',
    icon: GitBranch,
    tone: 'amber' as const,
  },
  {
    code: '03',
    title: 'GenAI Workflow Automation',
    detail: 'RAG & Multimodal Vision Streamlit Apps',
    icon: Cpu,
    tone: 'cyan' as const,
  },
];

const HIGHLIGHT_VISUALS = {
  researcher: {
    icon: BookOpenCheck,
    badgeClass:
      'border-cyan-500/35 bg-cyan-50 text-cyan-700 dark:border-cyan-400/35 dark:bg-cyan-500/12 dark:text-cyan-300',
    cardClass: 'hover:border-cyan-500/40 dark:hover:border-cyan-400/35',
  },
  'gold-medal': {
    icon: Medal,
    badgeClass:
      'border-amber-500/45 bg-amber-50 text-amber-700 shadow-[0_0_14px_-4px_rgba(245,158,11,0.45)] dark:border-amber-400/40 dark:bg-amber-500/15 dark:text-amber-300',
    cardClass: 'hover:border-amber-500/45 dark:hover:border-amber-400/40',
  },
  'ms-cem': {
    icon: GraduationCap,
    badgeClass:
      'border-sky-500/35 bg-sky-50 text-sky-700 dark:border-sky-400/35 dark:bg-sky-500/12 dark:text-sky-300',
    cardClass: 'hover:border-sky-500/40 dark:hover:border-sky-400/35',
  },
  'genai-dev': {
    icon: Bot,
    badgeClass:
      'border-violet-500/35 bg-violet-50 text-violet-700 dark:border-violet-400/35 dark:bg-violet-500/12 dark:text-violet-300',
    cardClass: 'hover:border-violet-500/40 dark:hover:border-violet-400/35',
  },
} as const;

export function HeroSection({ onOpenCv: _onOpenCv }: HeroSectionProps) {
  const [typeState, setTypeState] = useState<TypewriterState>({
    phraseIndex: 0,
    charIndex: HERO_TYPEWRITER_TITLES[0].length,
    isDeleting: false,
  });
  const [cursorVisible, setCursorVisible] = useState(true);

  useEffect(() => {
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
      return;
    }

    const { nextState, delayMs } = getNextTypewriterStep(
      typeState,
      HERO_TYPEWRITER_TITLES,
    );

    const timeoutId = window.setTimeout(() => {
      setTypeState(nextState);
    }, delayMs);

    return () => {
      window.clearTimeout(timeoutId);
    };
  }, [typeState]);

  useEffect(() => {
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const intervalId = window.setInterval(() => {
      setCursorVisible((prev) => !prev);
    }, 520);
    return () => window.clearInterval(intervalId);
  }, []);

  const currentPhrase =
    HERO_TYPEWRITER_TITLES[typeState.phraseIndex % HERO_TYPEWRITER_TITLES.length];
  const typedText = currentPhrase.slice(0, typeState.charIndex);

  return (
    <section
      id="about"
      className="relative overflow-hidden border-b border-slate-200/80 py-14 sm:py-20 dark:border-slate-800/80"
    >
      {/* Subtle architectural CAD blueprint grid background */}
      <div
        aria-hidden="true"
        className="blueprint-grid pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_at_top,black_45%,transparent_90%)]"
      />

      {/* Faint CAD drafting crosshair markers */}
      <div
        aria-hidden="true"
        className="pointer-events-none mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 relative"
      >
        <span className="absolute -top-6 left-4 font-mono text-xs text-slate-400/50 dark:text-slate-600/70 sm:left-6 lg:left-8">
          +
        </span>
        <span className="absolute -top-6 right-4 font-mono text-xs text-slate-400/50 dark:text-slate-600/70 sm:right-6 lg:right-8">
          +
        </span>
      </div>

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-center lg:gap-10">
          <div className="lg:col-span-7">
            <div className="inline-flex max-w-full flex-wrap items-center gap-2 rounded-md border border-amber-500/50 bg-amber-50/90 px-3 py-1.5 font-mono text-xs font-medium text-amber-900 shadow-[0_0_18px_-4px_rgba(245,158,11,0.35)] dark:border-amber-400/45 dark:bg-amber-500/12 dark:text-amber-200 dark:shadow-[0_0_22px_-4px_rgba(251,191,36,0.28)]">
              <span>
                🏆 <strong className="font-semibold text-amber-950 dark:text-amber-100">Gold Medalist</strong> (BS Civil) &bull; MS CEM (NUST) &bull; PEC Registered Engineer
              </span>
            </div>

            <h1 className="mt-4 text-4xl font-bold tracking-tight sm:text-5xl [text-wrap:balance]">
              <span className="text-slate-900 dark:text-slate-50">Engineer </span>
              <span className="bg-gradient-to-r from-cyan-700 via-sky-600 to-amber-600 bg-clip-text text-transparent dark:from-cyan-400 dark:via-sky-300 dark:to-amber-400">
                Nadar Khan
              </span>
            </h1>

            <div className="mt-3 min-h-[3.25rem] sm:min-h-[2rem]">
              <p className="sr-only">
                {HERO_TYPEWRITER_TITLES.join(' | ')}
              </p>
              <p
                aria-hidden="true"
                className="font-mono text-sm font-medium tracking-wide text-cyan-700 dark:text-cyan-400 sm:text-[15px]"
              >
                <span>{typedText}</span>
                <span
                  className={`ml-0.5 inline-block font-semibold text-cyan-500 drop-shadow-[0_0_8px_rgba(6,182,212,0.85)] dark:text-amber-400 dark:drop-shadow-[0_0_8px_rgba(251,191,36,0.85)] ${
                    cursorVisible ? 'opacity-100' : 'opacity-0'
                  }`}
                >
                  |
                </span>
              </p>
            </div>

            <p className="mt-3 text-base leading-relaxed text-slate-600 dark:text-slate-300 sm:text-[17px]">
              {PROFILE_DATA.bio}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-2.5">
              <a
                href={`mailto:${PROFILE_DATA.email}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-10 items-center gap-1.5 rounded-lg bg-gradient-to-r from-amber-500 to-orange-500 px-3.5 py-2 text-[13px] font-semibold text-slate-950 shadow-sm shadow-amber-500/20 transition-all hover:from-amber-400 hover:to-orange-400 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                <span>Email</span>
                <ArrowUpRight className="h-3.5 w-3.5 opacity-85" aria-hidden="true" />
              </a>

              <a
                href={PROFILE_DATA.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Phone or WhatsApp ${PROFILE_DATA.phoneDisplay}`}
                className="inline-flex min-h-10 items-center gap-1.5 rounded-lg border border-emerald-500/40 bg-emerald-50/90 px-3 py-2 text-[13px] font-medium text-emerald-800 transition-colors hover:border-emerald-500/70 hover:bg-emerald-100 dark:border-emerald-500/35 dark:bg-emerald-500/12 dark:text-emerald-300 dark:hover:border-emerald-400/55 dark:hover:bg-emerald-500/20 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500"
              >
                <Phone className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
                <span className="font-mono text-xs tabular-nums">{PROFILE_DATA.phoneDisplay}</span>
                <ArrowUpRight className="h-3.5 w-3.5 opacity-75" aria-hidden="true" />
              </a>

              <a
                href={PROFILE_DATA.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-10 items-center gap-1.5 rounded-lg border border-sky-500/40 bg-sky-50/90 px-3 py-2 text-[13px] font-medium text-sky-800 transition-colors hover:border-sky-500/70 hover:bg-sky-100 dark:border-sky-500/35 dark:bg-sky-500/12 dark:text-sky-300 dark:hover:border-sky-400/55 dark:hover:bg-sky-500/20 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
              >
                <Linkedin className="h-3.5 w-3.5 text-sky-600 dark:text-sky-400" aria-hidden="true" />
                <span>LinkedIn</span>
                <ArrowUpRight className="h-3.5 w-3.5 opacity-75" aria-hidden="true" />
              </a>

              <a
                href={PROFILE_DATA.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-10 items-center gap-1.5 rounded-lg border border-violet-500/40 bg-violet-50/90 px-3 py-2 text-[13px] font-medium text-violet-800 transition-colors hover:border-violet-500/70 hover:bg-violet-100 dark:border-violet-500/35 dark:bg-violet-500/12 dark:text-violet-300 dark:hover:border-violet-400/55 dark:hover:bg-violet-500/20 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500"
              >
                <Github className="h-3.5 w-3.5 text-violet-600 dark:text-violet-400" aria-hidden="true" />
                <span>GitHub</span>
                <ArrowUpRight className="h-3.5 w-3.5 opacity-75" aria-hidden="true" />
              </a>

              <a
                href={PROFILE_DATA.cvUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-10 items-center gap-1.5 rounded-lg border border-cyan-500/45 bg-cyan-50/95 px-3 py-2 text-[13px] font-medium text-cyan-800 transition-colors hover:border-cyan-500/75 hover:bg-cyan-100 dark:border-cyan-400/40 dark:bg-cyan-500/15 dark:text-cyan-300 dark:hover:border-cyan-400/60 dark:hover:bg-cyan-500/25 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500"
              >
                <FileDown className="h-3.5 w-3.5 text-cyan-700 dark:text-cyan-300" aria-hidden="true" />
                <span>Download CV (PDF)</span>
                <ArrowUpRight className="h-3.5 w-3.5 opacity-80" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Circular Profile Portrait with Concentric Glow Rings & Active Blinking Indicator */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <div className="relative flex items-center justify-center">
              {/* Ambient subtle glow halo */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-4 rounded-full bg-gradient-to-tr from-cyan-500/20 via-amber-500/15 to-violet-500/20 blur-2xl dark:from-cyan-400/25 dark:via-amber-400/15 dark:to-violet-400/20"
              />

              {/* Outer concentric ring */}
              <div className="relative rounded-full border border-cyan-500/25 p-2.5 dark:border-cyan-400/25 sm:p-3">
                {/* Inner concentric ring */}
                <div className="rounded-full border border-amber-500/30 p-2 dark:border-amber-400/25 sm:p-2.5">
                  <div className="relative h-56 w-56 overflow-hidden rounded-full border-2 border-cyan-500/55 bg-slate-900 shadow-[0_0_38px_-8px_rgba(6,182,212,0.45)] dark:border-cyan-400/50 sm:h-64 sm:w-64 lg:h-72 lg:w-72">
                    <img
                      src="/assets/aistudio/1772925336733_1__97a3410b.png"
                      alt="Engineer Nadar Khan"
                      className="h-full w-full scale-[1.06] object-cover object-top"
                    />
                  </div>
                </div>

                {/* Active Blinking Status Badge */}
                <div className="absolute bottom-3 right-1 inline-flex items-center gap-2 rounded-full border border-emerald-500/45 bg-white/95 px-3.5 py-1.5 font-mono text-xs font-semibold text-emerald-800 shadow-lg backdrop-blur-md dark:border-emerald-400/40 dark:bg-slate-900/95 dark:text-emerald-300 sm:bottom-4 sm:right-2">
                  <span className="relative flex h-2.5 w-2.5">
                    <span
                      aria-hidden="true"
                      className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-90 motion-reduce:animate-none"
                    />
                    <span
                      aria-hidden="true"
                      className="relative inline-flex h-2.5 w-2.5 animate-pulse rounded-full bg-emerald-500 shadow-[0_0_10px_rgba(16,185,129,0.95)] motion-reduce:animate-none"
                    />
                  </span>
                  <span>Active · Available</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 3-Pillar Domain Matrix */}
        <aside
          aria-label="Core engineering and AI domain matrix"
          className="mt-10 rounded-xl border border-slate-200/90 bg-white/80 p-5 backdrop-blur-md dark:border-slate-800/90 dark:bg-[#0F172A]/85 sm:p-6"
        >
          <div className="flex items-center justify-between border-b border-slate-200/80 pb-3 dark:border-slate-800/80">
            <span className="font-mono text-xs font-medium tracking-wider text-slate-500 dark:text-slate-400">
              DOMAIN MATRIX
            </span>
            <span className="font-mono text-xs text-slate-400 dark:text-slate-500">
              CE · SD · GenAI
            </span>
          </div>

          <div className="mt-4 grid gap-3.5 md:grid-cols-3">
            {DOMAIN_PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              const isCyan = pillar.tone === 'cyan';
              return (
                <div
                  key={pillar.code}
                  className="flex items-start gap-3.5 rounded-lg border border-slate-200/70 bg-slate-50/80 p-3.5 transition-[border-color] hover:border-slate-300 dark:border-slate-800 dark:bg-slate-900/70 dark:hover:border-slate-700"
                >
                  <div
                    className={`mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-md border ${
                      isCyan
                        ? 'border-cyan-500/25 bg-cyan-50 text-cyan-700 dark:border-cyan-500/30 dark:bg-cyan-500/10 dark:text-cyan-400'
                        : 'border-amber-500/25 bg-amber-50 text-amber-700 dark:border-amber-500/30 dark:bg-amber-500/10 dark:text-amber-400'
                    }`}
                  >
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-[11px] text-slate-400 dark:text-slate-500">
                        {pillar.code}
                      </span>
                      <h2 className="text-sm font-semibold text-slate-950 dark:text-slate-100">
                        {pillar.title}
                      </h2>
                    </div>
                    <p className="mt-0.5 font-mono text-xs text-slate-600 dark:text-slate-400">
                      {pillar.detail}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </aside>

        <div className="mt-10 grid grid-cols-1 gap-4 border-t border-slate-200/80 pt-8 dark:border-slate-800/80 sm:grid-cols-2 lg:grid-cols-4">
          {CREDENTIAL_HIGHLIGHTS.map((item) => {
            const visual = HIGHLIGHT_VISUALS[item.id];
            const Icon = visual.icon;
            return (
              <div
                key={item.id}
                className={`flex items-start gap-3.5 rounded-xl border border-slate-200/85 bg-white/75 p-4 backdrop-blur-xs transition-[border-color] dark:border-slate-800/85 dark:bg-[#0F172A]/80 ${visual.cardClass}`}
              >
                <div
                  className={`mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border ${visual.badgeClass}`}
                >
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <div className="min-w-0 space-y-0.5">
                  <p className="font-mono text-base font-semibold tracking-tight text-slate-950 tabular-nums dark:text-slate-100 sm:text-lg">
                    {item.value}
                  </p>
                  <p className="text-xs leading-snug text-slate-600 dark:text-slate-400">
                    {item.label}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 relative"
      >
        <span className="absolute -bottom-10 left-4 font-mono text-xs text-slate-400/50 dark:text-slate-600/70 sm:left-6 lg:left-8">
          +
        </span>
        <span className="absolute -bottom-10 right-4 font-mono text-xs text-slate-400/50 dark:text-slate-600/70 sm:right-6 lg:right-8">
          +
        </span>
      </div>
    </section>
  );
}
