import type {
  ProjectCategory,
  ProjectItem,
  ThemeMode,
} from '../types/portfolio';

export const THEME_STORAGE_KEY = 'portfolio-theme';

export function resolveInitialTheme(storedValue: string | null | undefined): ThemeMode {
  return storedValue === 'light' ? 'light' : 'dark';
}

export function toggleThemeMode(current: ThemeMode): ThemeMode {
  return current === 'dark' ? 'light' : 'dark';
}

export function filterProjectsByCategory(
  projects: ProjectItem[],
  category: ProjectCategory,
): ProjectItem[] {
  if (category === 'all') {
    return projects;
  }
  return projects.filter((project) => project.category === category);
}

export function buildMailtoHref(email: string, subject: string, body?: string): string {
  const params = new URLSearchParams();
  if (subject.trim()) {
    params.set('subject', subject.trim());
  }
  if (body && body.trim()) {
    params.set('body', body.trim());
  }
  const query = params.toString();
  return query ? `mailto:${email}?${query}` : `mailto:${email}`;
}

export function hasExternalUrl(url: string | undefined): url is string {
  if (!url) return false;
  const trimmed = url.trim();
  return trimmed.startsWith('https://') || trimmed.startsWith('http://');
}

export function formatAuthorsList(authors: string[], highlightName: string): Array<{
  name: string;
  isHighlighted: boolean;
}> {
  return authors.map((name) => ({
    name,
    isHighlighted: name.toLowerCase() === highlightName.toLowerCase(),
  }));
}

export async function copyTextToClipboard(text: string): Promise<boolean> {
  if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      // Fallback below when clipboard API is restricted
    }
  }
  if (typeof document !== 'undefined') {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.setAttribute('readonly', '');
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.select();
    try {
      const ok = document.execCommand('copy');
      document.body.removeChild(textarea);
      return ok;
    } catch {
      document.body.removeChild(textarea);
    }
  }
  return false;
}

const TAG_TONE_CLASSES = [
  'border-cyan-500/50 bg-cyan-100/80 text-cyan-900 dark:border-cyan-400/45 dark:bg-cyan-500/20 dark:text-cyan-200',
  'border-violet-500/50 bg-violet-100/80 text-violet-900 dark:border-violet-400/45 dark:bg-violet-500/20 dark:text-violet-200',
  'border-emerald-500/50 bg-emerald-100/80 text-emerald-900 dark:border-emerald-400/45 dark:bg-emerald-500/20 dark:text-emerald-200',
  'border-amber-500/55 bg-amber-100/85 text-amber-900 dark:border-amber-400/50 dark:bg-amber-500/20 dark:text-amber-200',
  'border-sky-500/50 bg-sky-100/80 text-sky-900 dark:border-sky-400/45 dark:bg-sky-500/20 dark:text-sky-200',
  'border-rose-500/50 bg-rose-100/80 text-rose-900 dark:border-rose-400/45 dark:bg-rose-500/20 dark:text-rose-200',
] as const;

export function getTagToneClass(index: number): string {
  const safeIndex = Math.abs(index) % TAG_TONE_CLASSES.length;
  return TAG_TONE_CLASSES[safeIndex];
}

