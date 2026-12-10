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
  'border-cyan-500/35 bg-cyan-50/90 text-cyan-800 dark:border-cyan-400/30 dark:bg-cyan-500/12 dark:text-cyan-300',
  'border-violet-500/35 bg-violet-50/90 text-violet-800 dark:border-violet-400/30 dark:bg-violet-500/12 dark:text-violet-300',
  'border-emerald-500/35 bg-emerald-50/90 text-emerald-800 dark:border-emerald-400/30 dark:bg-emerald-500/12 dark:text-emerald-300',
  'border-amber-500/35 bg-amber-50/90 text-amber-800 dark:border-amber-400/30 dark:bg-amber-500/12 dark:text-amber-300',
  'border-sky-500/35 bg-sky-50/90 text-sky-800 dark:border-sky-400/30 dark:bg-sky-500/12 dark:text-sky-300',
  'border-rose-500/35 bg-rose-50/90 text-rose-800 dark:border-rose-400/30 dark:bg-rose-500/12 dark:text-rose-300',
] as const;

export function getTagToneClass(index: number): string {
  const safeIndex = Math.abs(index) % TAG_TONE_CLASSES.length;
  return TAG_TONE_CLASSES[safeIndex];
}

