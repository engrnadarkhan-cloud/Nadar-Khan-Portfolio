export type ThemeMode = 'dark' | 'light';

export type ProjectCategory = 'all' | 'genai-automation' | 'materials-research';

export interface ProfileData {
  name: string;
  headline: string;
  bio: string;
  location: string;
  email: string;
  phoneDisplay: string;
  whatsappUrl: string;
  telUrl: string;
  linkedinUrl: string;
  githubUrl: string;
  cvUrl?: string;
}

export interface PublicationData {
  id: string;
  title: string;
  journal: string;
  year: string;
  authors: string[];
  doi: string;
  doiUrl: string;
  pdfUrl?: string;
  highlights: string[];
  bibtex: string;
}

export interface ExperienceItem {
  id: string;
  company: string;
  location: string;
  role: string;
  period: string;
  roleTags: string[];
  bullets: string[];
  certificateUrl?: string;
  certificateNote: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  subtitle?: string;
  category: Exclude<ProjectCategory, 'all'>;
  categoryLabel: string;
  workflowHeader: string;
  tags: string[];
  bullets: string[];
  actionLabel: string;
  actionUrl?: string;
  documentSummary?: string;
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  period: string;
  cgpa: string;
  distinction?: string;
  institutionUrl: string;
  certificateUrl?: string;
  certificateNote?: string;
}

export interface HonorItem {
  id: string;
  title: string;
  period: string;
  organizer: string;
  issuerBadge: string;
  certificateUrl?: string;
  certificateNote: string;
}

export interface SkillGroup {
  id: string;
  category: string;
  accent: 'amber' | 'cyan';
  items: string[];
}

export interface CertificationItem {
  id: string;
  title: string;
  provider: string;
  issuerBadge: string;
  dateOrDuration: string;
  url?: string;
  verificationNote: string;
}

export interface NavItem {
  id: string;
  label: string;
  href: string;
}

export interface DocumentPreviewPayload {
  kind: 'document' | 'cv';
  title: string;
  subtitle: string;
  summary: string;
  details?: string[];
  citation?: string;
  emailSubject: string;
}
