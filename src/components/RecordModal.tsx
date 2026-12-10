import { ArrowUpRight, Check, Copy, FileDown, Printer, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import {
  CERTIFICATION_ITEMS,
  EDUCATION_ITEMS,
  EXPERIENCE_ITEMS,
  FEATURED_PUBLICATION,
  HONOR_ITEMS,
  PROFILE_DATA,
  PROJECT_ITEMS,
  SKILL_GROUPS,
} from '../data/portfolioData';
import type { DocumentPreviewPayload } from '../types/portfolio';
import { copyTextToClipboard, hasExternalUrl } from '../utils/portfolioUtils';

interface RecordModalProps {
  payload: DocumentPreviewPayload | null;
  onClose: () => void;
}

export function RecordModal({ payload, onClose }: RecordModalProps) {
  const [copiedCitation, setCopiedCitation] = useState(false);

  useEffect(() => {
    if (!payload) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [payload, onClose]);

  if (!payload) return null;

  const handleCopyCitation = async () => {
    if (!payload.citation) return;
    const ok = await copyTextToClipboard(payload.citation);
    if (ok) {
      setCopiedCitation(true);
      window.setTimeout(() => setCopiedCitation(false), 2000);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="record-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 p-4 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="flex max-h-[88vh] w-full max-w-2xl flex-col rounded-xl border border-slate-200 bg-white shadow-xl dark:border-slate-800 dark:bg-[#0F172A]"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex shrink-0 items-start justify-between gap-4 border-b border-slate-200 px-6 py-5 dark:border-slate-800 sm:px-7">
          <div>
            <p className="text-xs font-medium text-sky-700 dark:text-sky-400">
              {payload.kind === 'cv' ? 'Curriculum Vitae Summary' : 'Verified Record'}
            </p>
            <h2
              id="record-modal-title"
              className="mt-1 text-lg font-semibold text-slate-950 dark:text-slate-100 sm:text-xl"
            >
              {payload.title}
            </h2>
            <p className="mt-1 text-xs text-slate-600 dark:text-slate-400 sm:text-sm">
              {payload.subtitle}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-slate-50 text-slate-700 transition-colors hover:bg-slate-100 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-5 sm:px-7">
          {payload.kind === 'cv' ? (
            <div className="space-y-5 text-sm text-slate-700 dark:text-slate-300">
              <div>
                <p className="leading-relaxed">{PROFILE_DATA.bio}</p>
                <p className="mt-2 font-mono text-xs text-slate-500 dark:text-slate-400">
                  {PROFILE_DATA.email} · {PROFILE_DATA.phoneDisplay}
                </p>
              </div>

              <div className="border-t border-slate-200 pt-4 dark:border-slate-800">
                <h3 className="text-xs font-semibold tracking-wide text-slate-500 dark:text-slate-400">
                  Education
                </h3>
                <ul className="mt-2 space-y-2">
                  {EDUCATION_ITEMS.map((edu) => (
                    <li key={edu.id}>
                      <span className="font-semibold text-slate-900 dark:text-slate-100">
                        {edu.degree}
                      </span>{' '}
                      — {edu.institution} ({edu.period}, CGPA {edu.cgpa}
                      {edu.distinction ? `, ${edu.distinction}` : ''})
                    </li>
                  ))}
                </ul>
              </div>

              <div className="border-t border-slate-200 pt-4 dark:border-slate-800">
                <h3 className="text-xs font-semibold tracking-wide text-slate-500 dark:text-slate-400">
                  Publication
                </h3>
                <p className="mt-2">
                  <span className="font-semibold text-slate-900 dark:text-slate-100">
                    {FEATURED_PUBLICATION.title}
                  </span>{' '}
                  — {FEATURED_PUBLICATION.journal}
                </p>
              </div>

              <div className="border-t border-slate-200 pt-4 dark:border-slate-800">
                <h3 className="text-xs font-semibold tracking-wide text-slate-500 dark:text-slate-400">
                  Experience
                </h3>
                <ul className="mt-2 space-y-2">
                  {EXPERIENCE_ITEMS.map((exp) => (
                    <li key={exp.id}>
                      <span className="font-semibold text-slate-900 dark:text-slate-100">
                        {exp.role}
                      </span>{' '}
                      at {exp.company}, {exp.location} ({exp.period})
                    </li>
                  ))}
                </ul>
              </div>

              <div className="border-t border-slate-200 pt-4 dark:border-slate-800">
                <h3 className="text-xs font-semibold tracking-wide text-slate-500 dark:text-slate-400">
                  Selected Projects &amp; Honors
                </h3>
                <ul className="mt-2 space-y-1.5">
                  {PROJECT_ITEMS.map((proj) => (
                    <li key={proj.id} className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
                      <span>{proj.title}</span>
                      {hasExternalUrl(proj.actionUrl) && (
                        <a
                          href={proj.actionUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-0.5 font-mono text-xs text-cyan-700 underline underline-offset-2 hover:text-cyan-800 dark:text-cyan-400 dark:hover:text-cyan-300"
                        >
                          <span>{proj.actionLabel}</span>
                          <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                        </a>
                      )}
                    </li>
                  ))}
                  {HONOR_ITEMS.map((honor) => (
                    <li key={honor.id}>{honor.title}</li>
                  ))}
                </ul>
              </div>

              <div className="border-t border-slate-200 pt-4 dark:border-slate-800">
                <h3 className="text-xs font-semibold tracking-wide text-slate-500 dark:text-slate-400">
                  Core Skills &amp; Certifications
                </h3>
                <ul className="mt-2 space-y-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                  {SKILL_GROUPS.map((group) => (
                    <li key={group.id}>
                      <span className="font-semibold text-slate-800 dark:text-slate-200">
                        {group.category}:
                      </span>{' '}
                      {group.items.join(' · ')}
                    </li>
                  ))}
                </ul>
                <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                  <span className="font-semibold text-slate-800 dark:text-slate-200">
                    Trainings:
                  </span>{' '}
                  {CERTIFICATION_ITEMS.map((c) => c.title).join(' · ')}
                </p>
              </div>
            </div>
          ) : (
            <div className="space-y-4 text-sm text-slate-700 dark:text-slate-300">
              <p className="leading-relaxed">{payload.summary}</p>

              {payload.details && payload.details.length > 0 && (
                <ul className="space-y-2 border-t border-slate-200 pt-4 dark:border-slate-800">
                  {payload.details.map((line) => (
                    <li key={line} className="flex items-start gap-2.5">
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-xs bg-sky-600 dark:bg-sky-400"
                      />
                      <span>{line}</span>
                    </li>
                  ))}
                </ul>
              )}

              {payload.citation && (
                <div className="border-t border-slate-200 pt-4 dark:border-slate-800">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                      BibTeX Citation
                    </span>
                    <button
                      type="button"
                      onClick={handleCopyCitation}
                      className="inline-flex items-center gap-1.5 rounded-md border border-slate-300 bg-slate-50 px-2.5 py-1 text-xs font-medium text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800"
                    >
                      {copiedCitation ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Copy BibTeX</span>
                        </>
                      )}
                    </button>
                  </div>
                  <pre className="mt-2 overflow-x-auto rounded-lg border border-slate-200 bg-slate-50 p-3 font-mono text-xs text-slate-800 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-300">
                    {payload.citation}
                  </pre>
                </div>
              )}
            </div>
          )}
        </div>

        <div className="no-print flex shrink-0 flex-wrap items-center justify-end gap-3 border-t border-slate-200 px-6 py-4 dark:border-slate-800 sm:px-7">
          {payload.kind === 'cv' && (
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex min-h-10 items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-medium text-slate-800 transition-colors hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
            >
              <Printer className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Print / Save as PDF</span>
            </button>
          )}

          <a
            href={PROFILE_DATA.cvUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-10 items-center gap-2 rounded-lg bg-slate-900 px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-slate-800 dark:bg-slate-100 dark:text-slate-950 dark:hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
          >
            <FileDown className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Download CV (PDF)</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </div>
  );
}
