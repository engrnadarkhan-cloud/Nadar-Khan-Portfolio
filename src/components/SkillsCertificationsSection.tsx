import {
  ArrowUpRight,
  Building2,
  Compass,
  Cpu,
} from 'lucide-react';
import { CERTIFICATION_ITEMS, SKILL_GROUPS } from '../data/portfolioData';
import type { DocumentPreviewPayload } from '../types/portfolio';

interface SkillsCertificationsSectionProps {
  onOpenDocument?: (payload: DocumentPreviewPayload) => void;
}

const SKILL_ICON_MAP: Record<string, typeof Building2> = {
  'skill-cm-contracts': Building2,
  'skill-cad-bim': Compass,
  'skill-genai': Cpu,
};

const BADGE_TONE_MAP: Record<string, string> = {
  GIKI: 'border-amber-500/30 bg-amber-50 text-amber-800 dark:border-amber-500/25 dark:bg-amber-500/10 dark:text-amber-300',
  Udemy:
    'border-cyan-500/30 bg-cyan-50 text-cyan-800 dark:border-cyan-500/25 dark:bg-cyan-500/10 dark:text-cyan-300',
  DigiSkills:
    'border-slate-300 bg-slate-100 text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300',
};

export function SkillsCertificationsSection({
  onOpenDocument: _onOpenDocument,
}: SkillsCertificationsSectionProps) {
  return (
    <>
      <section
        id="skills"
        className="border-b border-slate-200/80 py-14 sm:py-16 dark:border-slate-800/80"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8">
            <p className="font-mono text-xs font-medium tracking-wider text-cyan-700 dark:text-cyan-400">
              05 // SKILLS
            </p>
            <h2 className="mt-1.5 text-2xl font-semibold tracking-tight text-slate-950 dark:text-slate-100 sm:text-3xl">
              Skills
            </h2>
            <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-400">
              Core engineering, simulation, and software tools applied across site operations, research, and automation.
            </p>
          </div>

          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {SKILL_GROUPS.map((group) => {
              const Icon = SKILL_ICON_MAP[group.id] ?? Building2;
              const isCyan = group.accent === 'cyan';
              return (
                <div
                  key={group.id}
                  className={`group rounded-xl border border-slate-200 bg-white p-6 transition-all duration-150 dark:border-slate-800 dark:bg-[#0F172A] ${
                    isCyan
                      ? 'hover:border-cyan-500/40 dark:hover:border-cyan-500/35'
                      : 'hover:border-amber-500/40 dark:hover:border-amber-500/35'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border ${
                        isCyan
                          ? 'border-cyan-500/25 bg-cyan-50 text-cyan-700 dark:border-cyan-500/25 dark:bg-cyan-500/10 dark:text-cyan-400'
                          : 'border-amber-500/25 bg-amber-50 text-amber-700 dark:border-amber-500/25 dark:bg-amber-500/10 dark:text-amber-400'
                      }`}
                    >
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </div>
                    <h3 className="text-base font-semibold text-slate-950 dark:text-slate-100">
                      {group.category}
                    </h3>
                  </div>

                  <div className="mt-4 flex flex-wrap gap-2">
                    {group.items.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 font-mono text-xs text-slate-700 transition-colors group-hover:border-slate-300 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:group-hover:border-slate-700"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section
        id="certifications"
        className="border-b border-slate-200/80 py-14 sm:py-16 dark:border-slate-800/80"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8">
            <p className="font-mono text-xs font-medium tracking-wider text-amber-700 dark:text-amber-400">
              06 // CERTIFICATIONS
            </p>
            <h2 className="mt-1.5 text-2xl font-semibold tracking-tight text-slate-950 dark:text-slate-100 sm:text-3xl">
              Certifications &amp; Trainings
            </h2>
            <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-400">
              Verified technical trainings in BIM, Primavera P6 scheduling, Autodesk Revit, AutoCAD, and professional communication.
            </p>
          </div>

          <div className="divide-y divide-slate-200 rounded-xl border border-slate-200 bg-white dark:divide-slate-800 dark:border-slate-800 dark:bg-[#0F172A]">
            {CERTIFICATION_ITEMS.map((cert) => {
              const badgeClass =
                BADGE_TONE_MAP[cert.issuerBadge] ?? BADGE_TONE_MAP.DigiSkills;
              const rowClassName =
                'group flex w-full items-center justify-between gap-4 px-5 py-4 text-left transition-colors duration-150 hover:bg-slate-50 dark:hover:bg-slate-800/40 sm:px-6 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-cyan-500';

              return (
                <a
                  key={cert.id}
                  href={cert.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={rowClassName}
                >
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className={`rounded-md border px-2 py-0.5 font-mono text-[11px] font-semibold ${badgeClass}`}
                      >
                        {cert.issuerBadge}
                      </span>
                      <h3 className="text-sm font-semibold text-slate-950 group-hover:text-cyan-700 dark:text-slate-100 dark:group-hover:text-cyan-400 sm:text-base">
                        {cert.title}
                      </h3>
                    </div>
                    <div className="mt-1.5 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-slate-600 dark:text-slate-400 sm:text-sm">
                      <span>{cert.provider}</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono text-xs tabular-nums">
                        {cert.dateOrDuration}
                      </span>
                    </div>
                  </div>

                  <span className="inline-flex min-h-9 items-center gap-1.5 font-mono text-xs font-medium text-slate-600 group-hover:text-cyan-700 dark:text-slate-400 dark:group-hover:text-cyan-400 whitespace-nowrap shrink-0">
                    <span>Verify</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </span>
                </a>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
