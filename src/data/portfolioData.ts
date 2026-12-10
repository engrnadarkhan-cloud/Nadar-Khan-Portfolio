import type {
  CertificationItem,
  EducationItem,
  ExperienceItem,
  HonorItem,
  NavItem,
  ProfileData,
  ProjectItem,
  PublicationData,
  SkillGroup,
} from '../types/portfolio';

export const NAV_ITEMS: NavItem[] = [
  { id: 'about', label: 'About', href: '#about' },
  { id: 'research', label: 'Research', href: '#research' },
  { id: 'experience', label: 'Experience', href: '#experience' },
  { id: 'projects', label: 'Projects', href: '#projects' },
  { id: 'education', label: 'Education', href: '#education' },
  { id: 'skills', label: 'Skills', href: '#skills' },
  { id: 'certifications', label: 'Certifications', href: '#certifications' },
  { id: 'contact', label: 'Contact', href: '#contact' },
];

export const PROFILE_DATA: ProfileData = {
  name: 'Nadar Khan',
  headline: 'Civil Engineer | Researcher | GenAI App Developer',
  bio: 'MS in Construction Engineering & Management from NUST Islamabad and Gold Medalist in BS Civil Engineering from SUIT Peshawar. Published researcher in a Q1 Elsevier journal on System Dynamics modeling of social sustainability in circular construction transitions, bringing hands-on experience in project scheduling, site execution, quantity verification, and billing alongside building Generative AI tools for civil engineering workflows using structured prompt engineering.',
  location: 'Pakistan',
  email: 'ce16.nadarkhan@gmail.com',
  phoneDisplay: '+92 313 7376788',
  whatsappUrl: 'https://wa.me/923137376788',
  telUrl: 'tel:+923137376788',
  linkedinUrl: 'https://www.linkedin.com/in/engineer-nadar-khan/',
  githubUrl: 'https://github.com/engrnadarkhan-cloud',
  cvUrl: 'https://drive.google.com/file/d/1iMHOZvqaMRFw0zGpommbkcc70FjCJsSR/view?usp=drive_link',
};

export const CREDENTIAL_HIGHLIGHTS = [
  {
    id: 'researcher',
    value: 'Q1 Elsevier',
    label: 'Published Researcher (2025)',
  },
  {
    id: 'gold-medal',
    value: '3.85 / 4.00',
    label: 'BS Civil Gold Medalist · SUIT',
  },
  {
    id: 'ms-cem',
    value: '3.40 / 4.00',
    label: 'MS CE&M · NUST',
  },
  {
    id: 'genai-dev',
    value: 'PEC Gen AI',
    label: 'App Developer · Top Performer (Cohort 2)',
  },
] as const;

export const FEATURED_PUBLICATION: PublicationData = {
  id: 'eiar-2026-circular-construction',
  title:
    "System dynamics modeling of social sustainability in circular construction transitions: Causal loop analysis of stakeholder engagement mechanisms from selected developing countries' perspective",
  journal:
    'Environmental Impact Assessment Review, Vol. 117, 108197 (2026) — Elsevier (Q1 International Journal)',
  year: '2026',
  authors: ['Nadar Khan', 'Khurram Iqbal Ahmad Khan', 'Hilal Khan'],
  doi: '10.1016/j.eiar.2025.108197',
  doiUrl: 'https://doi.org/10.1016/j.eiar.2025.108197',
  pdfUrl: 'https://drive.google.com/file/d/1wY1w7XpsBMbdFcr2uPOaTurEBi9tP0jO/view?usp=drive_link',
  highlights: [
    'Developed a System Dynamics (SD) simulation model in STELLA Architect using causal loop analysis and survey data (N=61) across 7 developing countries to evaluate social sustainability in circular construction.',
    'Demonstrated how localized material recovery, deconstruction, and reuse create durable community jobs (top-ranked factor) and ease economic migration pressures.',
    'Outlined practical measures for public agencies and engineers to reduce resistance to recycled materials through early community awareness, local reuse hubs, and consistent regulatory backing.',
  ],
  bibtex: `@article{khan2026system,
  title={System dynamics modeling of social sustainability in circular construction transitions: Causal loop analysis of stakeholder engagement mechanisms from selected developing countries' perspective},
  author={Khan, Nadar and Khan, Khurram Iqbal Ahmad and Khan, Hilal},
  journal={Environmental Impact Assessment Review},
  volume={117},
  pages={108197},
  year={2026},
  publisher={Elsevier},
  doi={10.1016/j.eiar.2025.108197}
}`,
};

export const EXPERIENCE_ITEMS: ExperienceItem[] = [
  {
    id: 'exp-senior-civil-engineer',
    company: 'M/S Attaullah Khan Trand & Brothers (Govt. Contractor)',
    location: 'Battagram, KP',
    role: 'Senior Civil Engineer',
    period: 'Jan 2025 – Present',
    roleTags: [
      'Project Scheduling',
      'FIDIC Contracts',
      'Quantity Verification',
      'Running Bills',
      'QA/QC & Execution',
    ],
    bullets: [
      'Supervise field execution, project scheduling, quantity verification, and billing documentation for public-sector civil works in accordance with contract drawings and specifications.',
      'Coordinate with site teams, subcontractors, and client engineers to maintain quality assurance and steady site progress.',
    ],
    certificateUrl: 'https://drive.google.com/file/d/1n4NvH7RezAS6BzzVNetFsiFcLx4fYKbG/view?usp=drive_link',
    certificateNote:
      'Employment & Experience Verification — Senior Civil Engineer at M/S Attaullah Khan Trand & Brothers (Govt. Contractor), Battagram, KP (Jan 2025 – Present).',
  },
  {
    id: 'exp-site-engineer',
    company: 'M/S Attaullah Khan Trand & Brothers (Govt. Contractor)',
    location: 'Battagram, KP',
    role: 'Site Engineer',
    period: 'Dec 2020 – Aug 2022',
    roleTags: ['Site Supervision', 'Drawing Execution', 'Quality Checks'],
    bullets: [
      'Prepared bills of work as per specifications and supervised daily on-site construction activities according to engineering drawings.',
      'Conducted routine quality checks and coordinated with subcontractors to manage day-to-day site operations.',
    ],
    certificateUrl: 'https://drive.google.com/file/d/1VqCn5jKISkKJqu_6lL741kcVVXw54UrV/view?usp=drive_link',
    certificateNote:
      'Experience Certificate — Site Engineer at M/S Attaullah Khan Trand & Brothers (Govt. Contractor), Battagram, KP (Dec 2020 – Aug 2022).',
  },
];

export const PROJECT_ITEMS: ProjectItem[] = [
  {
    id: 'proj-kppra-fidic-rag',
    title: 'KPPRA & FIDIC Engineering Document RAG Assistant',
    category: 'genai-automation',
    categoryLabel: 'GenAI & Automation',
    workflowHeader: 'KPPRA 2014 / FIDIC -> RAG -> Cited Clause',
    tags: [
      'Vibe Coding',
      'RCTC Prompting Framework',
      'GitHub',
      'Streamlit Cloud',
      'RAG Pipeline',
    ],
    bullets: [
      'Built and deployed a Retrieval-Augmented Generation (RAG) web app on Streamlit Cloud to search and extract exact clauses from KPPRA procurement rules and FIDIC contract documents.',
      'Used structured RCTC (Role, Context, Task, Constraints) prompting with mandatory source citations to prevent AI guesswork and ensure reliable clause lookup.',
      'Designed to speed up tender review and contract compliance checks for civil engineering projects.',
    ],
    actionLabel: 'Streamlit App',
    actionUrl: 'https://cw-contract-rag.streamlit.app/',
  },
  {
    id: 'proj-smart-civil-fixer',
    title: 'Smart Home & Civil Fixer — AI Defect Diagnosis Assistant',
    category: 'genai-automation',
    categoryLabel: 'GenAI & Automation',
    workflowHeader: 'Defect Photo + Bilingual Input -> Vision AI -> Civil Triage',
    tags: [
      'Python',
      'GitHub',
      'Streamlit Cloud',
      'Multimodal Vision AI',
      'Structured Prompting',
    ],
    bullets: [
      'Built and deployed a multimodal AI diagnostic web app on Streamlit Cloud that analyzes uploaded structural or residential defect photos alongside bilingual (English/Roman Urdu) descriptions and urgency levels.',
      'Generates structured civil triage reports covering immediate safety precautions, root-cause identification, emergency containment, permanent repair steps, material lists, and PKR time/budget estimates.',
      'Designed to assist homeowners and site personnel with rapid preliminary maintenance assessment and repair planning.',
    ],
    actionLabel: 'Streamlit App',
    actionUrl: 'https://smart-civil-fixer.streamlit.app/',
  },
  {
    id: 'proj-surkhi-asphalt-fyp',
    title:
      'Impact of Partial Replacement of Surkhi (Brick Dust) as Fine Aggregates and Filler on Performance of Asphalt Concrete',
    subtitle: 'Role: Group Leader | BS Civil Engineering Final Year Project, SUIT Peshawar',
    category: 'materials-research',
    categoryLabel: 'Civil & Materials Lab',
    workflowHeader: 'ASTM D1559 • 22 Specimens • 23 kN Peak Stability',
    tags: ['Marshall Mix Design', 'ASTM D1559', 'Pavement Materials'],
    bullets: [
      'Prepared and tested 22 Marshall asphalt specimens (ASTM D1559) using Grade 60/70 bitumen with 25%, 50%, and 75% partial replacement of surkhi (brick dust) as fine aggregate and filler.',
      'Determined Optimum Binder Content (OBC) and mix performance; 50% surkhi achieved peak Marshall stability of 23 kN (vs. 10.4 kN control) at 5.11% OBC and 3.5 mm flow within design limits.',
      'Led the group through hands-on execution, performing and verifying each aggregate, bitumen, and Marshall lab step first before guiding team members through testing.',
    ],
    actionLabel: 'Report',
    actionUrl: 'https://drive.google.com/file/d/18vACYew4ihollNu4CXPbuuml7wZcUrny/view?usp=drive_link',
    documentSummary:
      'BS Civil Engineering Final Year Project at Sarhad University of Science & IT (SUIT), Peshawar (Role: Group Leader). Experimental evaluation of 22 Marshall asphalt specimens (ASTM D1559, Grade 60/70 bitumen) across 0%, 25%, 50%, and 75% partial replacement of surkhi (brick dust) as fine aggregate and filler, achieving peak stability of 23 kN at 50% replacement (5.11% OBC, 3.5 mm flow).',
  },
];

export const EDUCATION_ITEMS: EducationItem[] = [
  {
    id: 'edu-nust-ms',
    degree: 'Master of Science in Construction Engineering & Management',
    institution: 'National University of Sciences and Technology (NUST), Islamabad',
    period: 'Sep 2022 – Jul 2025',
    cgpa: '3.40 / 4.00',
    institutionUrl: 'https://nice.nust.edu.pk/',
  },
  {
    id: 'edu-suit-bs',
    degree: 'Bachelor of Science in Civil Engineering',
    institution: 'Sarhad University of Science & IT (SUIT), Peshawar',
    period: 'Sep 2016 – Nov 2020',
    cgpa: '3.85 / 4.00',
    distinction: 'Gold Medalist & Batch Topper',
    institutionUrl: 'https://www.suit.edu.pk/',
    certificateUrl: 'https://drive.google.com/file/d/1s4fpFLuELQDPRfubufT2bkJyH7uDrcgm/view?usp=drive_link',
    certificateNote:
      'BS Civil Engineering Degree & Gold Medal Distinction Certificate — Sarhad University of Science & IT (SUIT), Peshawar (CGPA 3.85/4.00, Batch Topper).',
  },
];

export const HONOR_ITEMS: HonorItem[] = [
  {
    id: 'honor-pec-genai',
    title: 'Top Performer in PEC Generative AI Training (Cohort 2)',
    period: 'April – May 2025',
    organizer:
      'Pakistan Engineering Council (PEC) in collaboration with PakAngels, iCodeGuru, and Aspire Pakistan',
    issuerBadge: 'PEC',
    certificateUrl: 'https://drive.google.com/file/d/1PTP98XsBwkZL8QU6kRNBmcp7bRpaNxJR/view?usp=drive_link',
    certificateNote:
      'Certificate of Top Performance — PEC Generative AI Training (Cohort 2, April–May 2025), organized by Pakistan Engineering Council with PakAngels, iCodeGuru, and Aspire Pakistan.',
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'skill-cm-contracts',
    category: 'Construction Management & Contracts',
    accent: 'amber',
    items: [
      'Primavera P6 (Project Scheduling & Baselines)',
      'FIDIC Contracts',
      'KPPRA Procurement Rules 2014',
      'EPADS',
      'Quantity Surveying',
      'CPWD-26 Running Account Bills',
      'MS Excel (VLOOKUP, XLOOKUP, VBA Macros)',
    ],
  },
  {
    id: 'skill-cad-bim',
    category: 'CAD, BIM & Simulation',
    accent: 'amber',
    items: [
      'AutoCAD (2D Architectural Drafting)',
      'Autodesk Revit (3D Modeling)',
      'STELLA Architect (System Dynamics Modeling)',
    ],
  },
  {
    id: 'skill-genai',
    category: 'Generative AI & App Development',
    accent: 'cyan',
    items: [
      'Retrieval-Augmented Generation (RAG)',
      'Multimodal Vision AI',
      'Prompt Engineering (RCTC Framework)',
      'Multi-Agent Workflows',
      'Python',
      'Streamlit Cloud',
    ],
  },
];

export const CERTIFICATION_ITEMS: CertificationItem[] = [
  {
    id: 'cert-giki-bim',
    title: 'BIM Week Training (Autodesk Revit, Primavera, PlanSwift & Navisworks)',
    provider: 'Dept. of Civil Engineering, GIKI',
    issuerBadge: 'GIKI',
    dateOrDuration: 'Feb 2026',
    url: 'https://drive.google.com/file/d/1ughjRbOKjtM8N4cHHzBylWUZp_IU4qGT/view?usp=drive_link',
    verificationNote:
      'Certificate of Participation — BIM Week Training covering Autodesk Revit, Primavera P6, PlanSwift, and Navisworks, Department of Civil Engineering, GIKI (Feb 2026).',
  },
  {
    id: 'cert-udemy-primavera',
    title: 'Primavera P6 Planning for Civil Engineers and Construction',
    provider: 'Udemy',
    issuerBadge: 'Udemy',
    dateOrDuration: 'Jan 2025 · 11.5 hrs',
    url: 'https://ude.my/UC-ff7081ed-21f5-4c4b-af54-6b9ce188ddfe',
    verificationNote: 'Verified Udemy credential UC-ff7081ed-21f5-4c4b-af54-6b9ce188ddfe.',
  },
  {
    id: 'cert-udemy-revit',
    title: 'Revit 2023 Complete Course',
    provider: 'Udemy',
    issuerBadge: 'Udemy',
    dateOrDuration: 'Jun 2024 · 4.5 hrs',
    url: 'https://ude.my/UC-e7561784-b447-4a36-9f6d-38d712066cf2',
    verificationNote: 'Verified Udemy credential UC-e7561784-b447-4a36-9f6d-38d712066cf2.',
  },
  {
    id: 'cert-digiskills-autocad',
    title: 'AutoCAD Training Course',
    provider: 'DigiSkills.pk, Virtual University & Ignite, Govt. of Pakistan',
    issuerBadge: 'DigiSkills',
    dateOrDuration: 'May 2021',
    url: 'https://drive.google.com/file/d/1GBBVKLkMuqaaSrdH753gu-02Kal1hDdZ/view?usp=drive_link',
    verificationNote:
      'Completed AutoCAD Training Course under DigiSkills.pk (Virtual University & Ignite, Government of Pakistan), May 2021.',
  },
  {
    id: 'cert-digiskills-comm',
    title: 'Communication and Soft Skills',
    provider: 'DigiSkills.pk, Virtual University & Ignite, Govt. of Pakistan',
    issuerBadge: 'DigiSkills',
    dateOrDuration: 'Oct 2022',
    url: 'https://drive.google.com/file/d/1F4eJcNTHVi6CZmAb2LMKq6OviIfuKChk/view?usp=drive_link',
    verificationNote:
      'Completed Communication and Soft Skills training under DigiSkills.pk (Virtual University & Ignite, Government of Pakistan), Oct 2022.',
  },
];
