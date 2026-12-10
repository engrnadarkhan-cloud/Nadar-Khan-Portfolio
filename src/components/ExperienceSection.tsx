import { ArrowUpRight, FileCheck2 } from 'lucide-react';
import { EXPERIENCE_ITEMS } from '../data/portfolioData';
import type { DocumentPreviewPayload } from '../types/portfolio';
import { getTagToneClass } from '../utils/portfolioUtils';

interface ExperienceSectionProps {
  onOpenDocument?: (payload: DocumentPreviewPayload) => void;
}

export function ExperienceSection({ onOpenDocument: _onOpenDocument }: ExperienceSectionProps) {
  return (
    <section
      id="experience"
      className="border-b border-slate-200/80 py-14 sm:py-16 dark:border-slate-800/80"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <p className="font-mono text-xs font-medium tracking-wider text-amber-700 dark:text-amber-400">
            02 // EXPERIENCE
          </p>
          <h2 className="mt-1.5 text-2xl font-semibold tracking-tight text-slate-950 dark:text-slate-100 sm:text-3xl">
            Experience
          </h2>
          <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-400">
            Field execution, quantity verification, quality assurance, and running bill preparation for public-sector civil works.
          </p>
        </div>

        <div className="relative space-y-6 before:absolute before:left-3 before:top-4 before:bottom-4 before:hidden before:w-px before:bg-gradient-to-b before:from-amber-500/70 before:via-slate-300 before:to-slate-200 dark:before:from-amber-400/70 dark:before:via-slate-700 dark:before:to-slate-800 sm:before:block">
          {EXPERIENCE_ITEMS.map((item, index) => (
            <div key={item.id} className="relative sm:pl-10">
              {/* Primavera P6 / project milestone node */}
              <span
                aria-hidden="true"
                className={`absolute left-1.5 top-7 hidden h-3.5 w-3.5 rotate-45 rounded-[2px] border sm:block ${
                  index === 0
                    ? 'border-amber-600 bg-amber-500 dark:border-amber-400 dark:bg-amber-400'
                    : 'border-slate-400 bg-slate-50 dark:border-slate-500 dark:bg-[#0B1120]'
                }`}
              />

              <article className="rounded-xl border border-slate-200 bg-white p-6 transition-colors duration-150 hover:border-slate-300 dark:border-slate-800 dark:bg-[#0F172A] dark:hover:border-slate-700 sm:p-7">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-mono text-[11px] font-medium text-amber-700 dark:text-amber-400">
                        {index === 0 ? 'MILESTONE 01 · CURRENT' : 'MILESTONE 02'}
                      </span>
                    </div>
                    <h3 className="mt-1 text-lg font-semibold text-slate-950 dark:text-slate-100">
                      {item.role}
                    </h3>
                    <div className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-slate-600 dark:text-slate-400">
                      <span className="font-medium text-slate-800 dark:text-slate-200">
                        {item.company}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{item.location}</span>
                    </div>
                  </div>

                  <span className="rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 font-mono text-xs font-medium text-slate-700 tabular-nums dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 whitespace-nowrap shrink-0 self-start">
                    {item.period}
                  </span>
                </div>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {item.roleTags.map((tag, tagIndex) => (
                    <span
                      key={tag}
                      className={`rounded-md border px-2.5 py-0.5 font-mono text-[11px] font-medium ${getTagToneClass(tagIndex + index * 3)}`}
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <ul className="mt-4 space-y-2 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                  {item.bullets.map((bullet) => (
                    <li key={bullet} className="flex items-start gap-3">
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-xs bg-amber-500 dark:bg-amber-400"
                      />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-5 pt-1">
                  <a
                    href={item.certificateUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-10 items-center gap-2 rounded-lg border border-amber-500/45 bg-amber-50/90 px-3.5 py-2 text-xs font-medium text-amber-800 transition-colors hover:border-amber-500/75 hover:bg-amber-100 dark:border-amber-400/35 dark:bg-amber-500/12 dark:text-amber-300 dark:hover:border-amber-400/55 dark:hover:bg-amber-500/20 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500"
                  >
                    <FileCheck2 className="h-3.5 w-3.5 text-amber-600 dark:text-amber-400" aria-hidden="true" />
                    <span>Certificate</span>
                    <ArrowUpRight className="h-3.5 w-3.5 opacity-75" aria-hidden="true" />
                  </a>
                </div>
              </article>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
