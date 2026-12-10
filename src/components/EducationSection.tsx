import { ArrowUpRight, Award, FileCheck2, GraduationCap } from 'lucide-react';
import { EDUCATION_ITEMS, HONOR_ITEMS } from '../data/portfolioData';
import type { DocumentPreviewPayload } from '../types/portfolio';

interface EducationSectionProps {
  onOpenDocument?: (payload: DocumentPreviewPayload) => void;
}

export function EducationSection({ onOpenDocument: _onOpenDocument }: EducationSectionProps) {
  return (
    <section
      id="education"
      className="border-b border-slate-200/80 py-14 sm:py-16 dark:border-slate-800/80"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <p className="font-mono text-xs font-medium tracking-wider text-amber-700 dark:text-amber-400">
            04 // EDUCATION &amp; HONORS
          </p>
          <h2 className="mt-1.5 text-2xl font-semibold tracking-tight text-slate-950 dark:text-slate-100 sm:text-3xl">
            Education &amp; Honors
          </h2>
          <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-400">
            Academic foundations in civil engineering and construction management, alongside national technical training honors.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          {EDUCATION_ITEMS.map((edu) => (
            <article
              key={edu.id}
              className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 transition-colors duration-150 hover:border-slate-300 dark:border-slate-800 dark:bg-[#0F172A] dark:hover:border-slate-700"
            >
              <div>
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-2 text-xs font-medium text-amber-700 dark:text-amber-400">
                    <GraduationCap className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span className="font-mono tabular-nums">{edu.period}</span>
                  </div>
                  <span className="rounded-md border border-slate-200 bg-slate-50 px-2 py-0.5 font-mono text-xs font-semibold text-slate-900 tabular-nums dark:border-slate-800 dark:bg-slate-900 dark:text-slate-100 whitespace-nowrap shrink-0">
                    CGPA {edu.cgpa}
                  </span>
                </div>

                <h3 className="mt-3 text-base font-semibold leading-snug text-slate-950 dark:text-slate-100 sm:text-lg">
                  {edu.degree}
                </h3>

                <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-300">
                  {edu.institution}
                </p>

                {edu.distinction && (
                  <p className="mt-2.5 inline-flex items-center gap-1.5 rounded-md border border-amber-500/30 bg-amber-50 px-2.5 py-1 font-mono text-xs font-medium text-amber-800 dark:border-amber-500/25 dark:bg-amber-500/10 dark:text-amber-300">
                    <Award className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{edu.distinction}</span>
                  </p>
                )}
              </div>

              <div className="mt-5 flex flex-wrap items-center gap-3 border-t border-slate-200/80 pt-4 dark:border-slate-800/80">
                <a
                  href={edu.institutionUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-10 items-center gap-1.5 rounded-lg border border-sky-500/40 bg-sky-50/90 px-3.5 py-2 text-xs font-medium text-sky-800 transition-colors hover:border-sky-500/70 hover:bg-sky-100 dark:border-sky-400/35 dark:bg-sky-500/12 dark:text-sky-300 dark:hover:border-sky-400/55 dark:hover:bg-sky-500/20 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
                >
                  <span>Institution Website</span>
                  <ArrowUpRight className="h-3.5 w-3.5 opacity-75" aria-hidden="true" />
                </a>

                {edu.certificateUrl && (
                  <a
                    href={edu.certificateUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-10 items-center gap-1.5 rounded-lg border border-amber-500/45 bg-amber-50/90 px-3.5 py-2 text-xs font-medium text-amber-800 transition-colors hover:border-amber-500/75 hover:bg-amber-100 dark:border-amber-400/35 dark:bg-amber-500/12 dark:text-amber-300 dark:hover:border-amber-400/55 dark:hover:bg-amber-500/20 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500"
                  >
                    <FileCheck2 className="h-3.5 w-3.5 text-amber-600 dark:text-amber-400" aria-hidden="true" />
                    <span>Certificate</span>
                    <ArrowUpRight className="h-3.5 w-3.5 opacity-75" aria-hidden="true" />
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>

        <div className="mt-5 space-y-4">
          {HONOR_ITEMS.map((honor) => (
            <article
              key={honor.id}
              className="flex flex-col gap-4 rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-[#0F172A] sm:flex-row sm:items-center sm:justify-between"
            >
              <div>
                <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-cyan-700 dark:text-cyan-400">
                  <span className="rounded-md border border-cyan-500/30 bg-cyan-50 px-2 py-0.5 font-mono text-[11px] font-semibold text-cyan-800 dark:border-cyan-500/30 dark:bg-cyan-500/10 dark:text-cyan-300">
                    {honor.issuerBadge}
                  </span>
                  <Award className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Honor &amp; Recognition</span>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono tabular-nums">{honor.period}</span>
                </div>
                <h3 className="mt-2 text-base font-semibold text-slate-950 dark:text-slate-100">
                  {honor.title}
                </h3>
                <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
                  Organized by {honor.organizer}
                </p>
              </div>

              <div className="shrink-0">
                <a
                  href={honor.certificateUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-10 items-center gap-1.5 rounded-lg border border-cyan-500/45 bg-cyan-50/90 px-3.5 py-2 text-xs font-medium text-cyan-800 transition-colors hover:border-cyan-500/75 hover:bg-cyan-100 dark:border-cyan-400/35 dark:bg-cyan-500/15 dark:text-cyan-300 dark:hover:border-cyan-400/55 dark:hover:bg-cyan-500/25 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500"
                >
                  <FileCheck2 className="h-3.5 w-3.5 text-cyan-700 dark:text-cyan-300" aria-hidden="true" />
                  <span>Certificate</span>
                  <ArrowUpRight className="h-3.5 w-3.5 opacity-75" aria-hidden="true" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
