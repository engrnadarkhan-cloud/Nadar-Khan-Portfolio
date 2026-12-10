import { ArrowUpRight, BookOpen, FileText } from 'lucide-react';
import { FEATURED_PUBLICATION } from '../data/portfolioData';
import type { DocumentPreviewPayload } from '../types/portfolio';
import { formatAuthorsList } from '../utils/portfolioUtils';

interface ResearchSectionProps {
  onOpenDocument?: (payload: DocumentPreviewPayload) => void;
}

const SPOTLIGHT_BADGES = [
  'Q1 Journal',
  'Elsevier • Vol. 117',
  'STELLA Architect',
  'N = 61 · 7 Countries',
];

export function ResearchSection({ onOpenDocument: _onOpenDocument }: ResearchSectionProps) {
  const authors = formatAuthorsList(FEATURED_PUBLICATION.authors, 'Nadar Khan');

  return (
    <section
      id="research"
      className="border-b border-slate-200/80 py-14 sm:py-16 dark:border-slate-800/80"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-mono text-xs font-medium tracking-wider text-amber-700 dark:text-amber-400">
              01 // RESEARCH
            </p>
            <h2 className="mt-1.5 text-2xl font-semibold tracking-tight text-slate-950 dark:text-slate-100 sm:text-3xl">
              Research &amp; Publications
            </h2>
            <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-400">
              Peer-reviewed research on System Dynamics modeling and circular construction transitions.
            </p>
          </div>
          <span className="font-mono text-xs text-slate-500 tabular-nums dark:text-slate-400">
            DOI: {FEATURED_PUBLICATION.doi}
          </span>
        </div>

        <article className="relative overflow-hidden rounded-xl border border-amber-500/25 bg-white p-6 transition-colors duration-150 dark:border-amber-500/20 dark:bg-[#0F172A] sm:p-8">
          <div className="flex flex-wrap items-center gap-2">
            {SPOTLIGHT_BADGES.map((badge, index) => (
              <span
                key={badge}
                className={`rounded-md border px-2.5 py-1 font-mono text-[11px] font-medium ${
                  index === 0
                    ? 'border-amber-500/35 bg-amber-50 text-amber-800 dark:border-amber-500/30 dark:bg-amber-500/10 dark:text-amber-300'
                    : 'border-slate-200 bg-slate-50 text-slate-700 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300'
                }`}
              >
                {badge}
              </span>
            ))}
          </div>

          <p className="mt-4 text-xs font-medium text-cyan-700 dark:text-cyan-400">
            {FEATURED_PUBLICATION.journal}
          </p>

          <h3 className="mt-2.5 text-lg font-semibold leading-snug text-slate-950 dark:text-slate-100 sm:text-xl [text-wrap:balance]">
            {FEATURED_PUBLICATION.title}
          </h3>

          <p className="mt-3 text-sm text-slate-600 dark:text-slate-400">
            <span className="font-medium text-slate-700 dark:text-slate-300">Authors: </span>
            {authors.map((author, index) => (
              <span key={author.name}>
                <span
                  className={
                    author.isHighlighted
                      ? 'font-semibold text-slate-900 dark:text-slate-100'
                      : undefined
                  }
                >
                  {author.name}
                </span>
                {index < authors.length - 1 ? ', ' : ''}
              </span>
            ))}
          </p>

          <div className="mt-5 border-t border-slate-200/80 pt-5 dark:border-slate-800/80">
            <h4 className="font-mono text-xs font-semibold tracking-wider text-slate-500 dark:text-slate-400">
              KEY HIGHLIGHTS
            </h4>
            <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
              {FEATURED_PUBLICATION.highlights.map((point) => (
                <li key={point} className="flex items-start gap-3">
                  <span
                    aria-hidden="true"
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-xs bg-amber-500 dark:bg-amber-400"
                  />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-3 pt-1">
            <a
              href={FEATURED_PUBLICATION.doiUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-10 items-center gap-2 rounded-lg bg-slate-900 px-4 py-2 text-sm font-medium text-white transition-colors duration-150 hover:bg-slate-800 dark:bg-amber-500 dark:text-slate-950 dark:hover:bg-amber-400 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500"
            >
              <BookOpen className="h-4 w-4" aria-hidden="true" />
              <span>Read Paper (DOI)</span>
              <ArrowUpRight className="h-3.5 w-3.5 opacity-80" aria-hidden="true" />
            </a>

            <a
              href={FEATURED_PUBLICATION.pdfUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-10 items-center gap-2 rounded-lg border border-indigo-500/40 bg-indigo-50/90 px-4 py-2 text-sm font-medium text-indigo-800 transition-colors duration-150 hover:border-indigo-500/70 hover:bg-indigo-100 dark:border-indigo-400/35 dark:bg-indigo-500/12 dark:text-indigo-300 dark:hover:border-indigo-400/55 dark:hover:bg-indigo-500/20 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
            >
              <FileText className="h-4 w-4 text-indigo-600 dark:text-indigo-400" aria-hidden="true" />
              <span>View Paper PDF</span>
              <ArrowUpRight className="h-3.5 w-3.5 opacity-75" aria-hidden="true" />
            </a>
          </div>
        </article>
      </div>
    </section>
  );
}
