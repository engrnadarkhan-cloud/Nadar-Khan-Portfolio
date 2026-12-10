import { ArrowUpRight, FileText, Workflow } from 'lucide-react';
import { useState } from 'react';
import { PROJECT_ITEMS } from '../data/portfolioData';
import type { DocumentPreviewPayload, ProjectCategory } from '../types/portfolio';
import { filterProjectsByCategory, getTagToneClass } from '../utils/portfolioUtils';

interface ProjectsSectionProps {
  onOpenDocument?: (payload: DocumentPreviewPayload) => void;
}

const FILTER_OPTIONS: Array<{ id: ProjectCategory; label: string }> = [
  { id: 'all', label: 'All Projects' },
  { id: 'genai-automation', label: 'GenAI & Automation' },
  { id: 'materials-research', label: 'Civil & Materials Lab' },
];

export function ProjectsSection({ onOpenDocument: _onOpenDocument }: ProjectsSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<ProjectCategory>('all');
  const visibleProjects = filterProjectsByCategory(PROJECT_ITEMS, selectedCategory);

  return (
    <section
      id="projects"
      className="border-b border-slate-200/80 py-14 sm:py-16 dark:border-slate-800/80"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-xl">
            <p className="font-mono text-xs font-medium tracking-wider text-cyan-700 dark:text-cyan-400">
              03 // PROJECTS
            </p>
            <h2 className="mt-1.5 text-2xl font-semibold tracking-tight text-slate-950 dark:text-slate-100 sm:text-3xl">
              Projects
            </h2>
            <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-400">
              Applied Generative AI apps on Streamlit Cloud (RAG &amp; multimodal vision) and asphalt pavement materials testing.
            </p>
          </div>

          <div
            role="group"
            aria-label="Filter projects by domain"
            className="inline-flex max-w-full flex-wrap items-center gap-1 rounded-lg border border-slate-200 bg-slate-100 p-1 dark:border-slate-800 dark:bg-slate-900 self-start sm:self-auto sm:shrink-0"
          >
            {FILTER_OPTIONS.map((option) => {
              const active = selectedCategory === option.id;
              return (
                <button
                  key={option.id}
                  type="button"
                  onClick={() => setSelectedCategory(option.id)}
                  aria-pressed={active}
                  className={`min-h-9 rounded-md px-2.5 py-1.5 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 sm:px-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 ${
                    active
                      ? 'bg-white text-slate-950 shadow-xs dark:bg-slate-800 dark:text-white'
                      : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-200'
                  }`}
                >
                  {option.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {visibleProjects.map((project) => {
            const isCivilLab = project.category === 'materials-research';
            return (
              <article
                key={project.id}
                className="flex flex-col justify-between overflow-hidden rounded-xl border border-slate-200 bg-white transition-colors duration-150 hover:border-slate-300 dark:border-slate-800 dark:bg-[#0F172A] dark:hover:border-slate-700"
              >
                <div>
                  {/* Top visual workflow header bar */}
                  <div
                    className={`flex items-start gap-2 border-b px-5 py-2.5 font-mono text-[11px] leading-snug font-medium ${
                      isCivilLab
                        ? 'border-amber-500/20 bg-amber-50/70 text-amber-800 dark:border-amber-500/20 dark:bg-amber-500/10 dark:text-amber-300'
                        : 'border-cyan-500/20 bg-cyan-50/70 text-cyan-800 dark:border-cyan-500/20 dark:bg-cyan-500/10 dark:text-cyan-300'
                    }`}
                  >
                    <Workflow className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>{project.workflowHeader}</span>
                  </div>

                  <div className="p-6 pb-0">
                    <p
                      className={`font-mono text-[11px] font-medium ${
                        isCivilLab
                          ? 'text-amber-700 dark:text-amber-400'
                          : 'text-cyan-700 dark:text-cyan-400'
                      }`}
                    >
                      {project.categoryLabel}
                    </p>

                    <h3 className="mt-2 text-base font-semibold leading-snug text-slate-950 dark:text-slate-100 sm:text-lg">
                      {project.title}
                    </h3>

                    {project.subtitle && (
                      <p className="mt-1.5 font-mono text-[11px] font-medium text-slate-500 dark:text-slate-400">
                        {project.subtitle}
                      </p>
                    )}

                    <div className="mt-3 flex flex-wrap items-center gap-1.5 font-mono text-[11px] font-medium">
                      {project.tags.map((tag, tagIndex) => (
                        <span
                          key={tag}
                          className={`rounded-md border px-2 py-0.5 ${getTagToneClass(tagIndex)}`}
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    <ul className="mt-4 space-y-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                      {project.bullets.map((bullet) => (
                        <li key={bullet} className="flex items-start gap-2.5">
                          <span
                            aria-hidden="true"
                            className={`mt-2 h-1.5 w-1.5 shrink-0 rounded-xs ${
                              isCivilLab
                                ? 'bg-amber-600 dark:bg-amber-400'
                                : 'bg-cyan-600 dark:bg-cyan-400'
                            }`}
                          />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="mt-6 border-t border-slate-200/80 px-6 py-4 dark:border-slate-800/80">
                  <a
                    href={project.actionUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={
                      isCivilLab
                        ? 'inline-flex min-h-10 items-center gap-2 rounded-lg border border-amber-500/45 bg-amber-50/90 px-3.5 py-2 text-xs font-medium text-amber-800 transition-colors hover:border-amber-500/75 hover:bg-amber-100 dark:border-amber-400/35 dark:bg-amber-500/15 dark:text-amber-300 dark:hover:border-amber-400/60 dark:hover:bg-amber-500/25 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500'
                        : 'inline-flex min-h-10 items-center gap-2 rounded-lg border border-cyan-500/45 bg-cyan-50/90 px-3.5 py-2 text-xs font-medium text-cyan-800 transition-colors hover:border-cyan-500/75 hover:bg-cyan-100 dark:border-cyan-400/35 dark:bg-cyan-500/15 dark:text-cyan-300 dark:hover:border-cyan-400/60 dark:hover:bg-cyan-500/25 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500'
                    }
                  >
                    {isCivilLab && (
                      <FileText className="h-3.5 w-3.5 text-amber-600 dark:text-amber-400" aria-hidden="true" />
                    )}
                    <span>{project.actionLabel}</span>
                    <ArrowUpRight className="h-3.5 w-3.5 opacity-80" aria-hidden="true" />
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
