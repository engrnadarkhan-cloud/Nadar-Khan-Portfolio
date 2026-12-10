import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildMailtoHref,
  filterProjectsByCategory,
  formatAuthorsList,
  getTagToneClass,
  hasExternalUrl,
  resolveInitialTheme,
  toggleThemeMode,
} from './portfolioUtils';
import {
  CERTIFICATION_ITEMS,
  CREDENTIAL_HIGHLIGHTS,
  EDUCATION_ITEMS,
  EXPERIENCE_ITEMS,
  FEATURED_PUBLICATION,
  HONOR_ITEMS,
  PROFILE_DATA,
  PROJECT_ITEMS,
  SKILL_GROUPS,
} from '../data/portfolioData';

test('resolveInitialTheme defaults to dark and respects stored light', () => {
  assert.equal(resolveInitialTheme(null), 'dark');
  assert.equal(resolveInitialTheme(undefined), 'dark');
  assert.equal(resolveInitialTheme('dark'), 'dark');
  assert.equal(resolveInitialTheme('light'), 'light');
  assert.equal(resolveInitialTheme('invalid'), 'dark');
});

test('toggleThemeMode switches between dark and light', () => {
  assert.equal(toggleThemeMode('dark'), 'light');
  assert.equal(toggleThemeMode('light'), 'dark');
});

test('filterProjectsByCategory returns expected project subsets and updated links', () => {
  assert.equal(filterProjectsByCategory(PROJECT_ITEMS, 'all').length, 3);
  const genai = filterProjectsByCategory(PROJECT_ITEMS, 'genai-automation');
  assert.equal(genai.length, 2);
  assert.ok(genai.every((p) => p.category === 'genai-automation'));
  assert.equal(genai[0].actionUrl, 'https://cw-contract-rag.streamlit.app/');
  assert.equal(genai[1].actionUrl, 'https://smart-civil-fixer.streamlit.app/');
  assert.ok(!PROJECT_ITEMS.some((p) => p.id === 'proj-kp-cw-billing'));

  const materials = filterProjectsByCategory(PROJECT_ITEMS, 'materials-research');
  assert.equal(materials.length, 1);
  assert.equal(materials[0].id, 'proj-surkhi-asphalt-fyp');
  assert.equal(materials[0].actionLabel, 'Report');
});

test('SKILL_GROUPS has 3 consolidated categories with finalized CV items', () => {
  assert.equal(SKILL_GROUPS.length, 3);
  assert.deepEqual(
    SKILL_GROUPS.map((g) => g.category),
    [
      'Construction Management & Contracts',
      'CAD, BIM & Simulation',
      'Generative AI & App Development',
    ],
  );
  assert.ok(SKILL_GROUPS[0].items.includes('KPPRA Procurement Rules 2014'));
  assert.ok(SKILL_GROUPS[0].items.includes('CPWD-26 Running Account Bills'));
  assert.ok(SKILL_GROUPS[2].items.includes('Multimodal Vision AI'));
});

test('hasExternalUrl validates real http/https URLs and rejects empty or hash links', () => {
  assert.equal(hasExternalUrl('https://doi.org/10.1016/j.eiar.2025.108197'), true);
  assert.equal(hasExternalUrl('https://ude.my/UC-ff7081ed-21f5-4c4b-af54-6b9ce188ddfe'), true);
  assert.equal(
    PROFILE_DATA.cvUrl,
    'https://drive.google.com/file/d/1iMHOZvqaMRFw0zGpommbkcc70FjCJsSR/view?usp=drive_link',
  );
  assert.equal(hasExternalUrl(PROFILE_DATA.cvUrl), true);
  assert.equal(hasExternalUrl(''), false);
  assert.equal(hasExternalUrl(undefined), false);
  assert.equal(hasExternalUrl('#cv-link'), false);
});

test('buildMailtoHref encodes subject and optional body cleanly', () => {
  const href = buildMailtoHref(
    'ce16.nadarkhan@gmail.com',
    'Request: Paper PDF',
    'Hello Nadar,',
  );
  assert.ok(href.startsWith('mailto:ce16.nadarkhan@gmail.com?'));
  assert.ok(href.includes('subject=Request'));
  assert.ok(href.includes('body=Hello'));
});

test('formatAuthorsList highlights the target researcher', () => {
  const formatted = formatAuthorsList(
    ['Nadar Khan', 'Khurram Iqbal Ahmad Khan', 'Hilal Khan'],
    'Nadar Khan',
  );
  assert.equal(formatted.length, 3);
  assert.equal(formatted[0].isHighlighted, true);
  assert.equal(formatted[1].isHighlighted, false);
});

test('getTagToneClass cycles cleanly across distinct color classes and bio matches exact updated hero intro', () => {
  assert.equal(
    PROFILE_DATA.bio,
    'MS in Construction Engineering & Management from NUST Islamabad and Gold Medalist in BS Civil Engineering from SUIT Peshawar. Published researcher in a Q1 Elsevier journal on System Dynamics modeling of social sustainability in circular construction transitions, bringing hands-on experience in project scheduling, site execution, quantity verification, and billing alongside building Generative AI tools for civil engineering workflows using structured prompt engineering.',
  );
  const t0 = getTagToneClass(0);
  const t1 = getTagToneClass(1);
  const t2 = getTagToneClass(2);
  assert.notEqual(t0, t1);
  assert.notEqual(t1, t2);
  assert.equal(getTagToneClass(6), t0);
});

test('CREDENTIAL_HIGHLIGHTS reflect updated 2025, BS Civil Gold Medalist, MS CE&M, and PEC Gen AI App Developer labels', () => {
  assert.equal(CREDENTIAL_HIGHLIGHTS.length, 4);
  assert.equal(CREDENTIAL_HIGHLIGHTS[0].label, 'Published Researcher (2025)');
  assert.ok(CREDENTIAL_HIGHLIGHTS[1].label.includes('BS Civil Gold Medalist'));
  assert.ok(CREDENTIAL_HIGHLIGHTS[2].label.includes('MS CE&M'));
  assert.equal(CREDENTIAL_HIGHLIGHTS[3].value, 'PEC Gen AI');
  assert.ok(CREDENTIAL_HIGHLIGHTS[3].label.includes('App Developer'));
});

test('all portfolio external URLs match exact verified links character-for-character', () => {
  assert.equal(
    PROFILE_DATA.cvUrl,
    'https://drive.google.com/file/d/1iMHOZvqaMRFw0zGpommbkcc70FjCJsSR/view?usp=drive_link',
  );
  assert.equal(PROFILE_DATA.linkedinUrl, 'https://www.linkedin.com/in/engineer-nadar-khan/');
  assert.equal(PROFILE_DATA.githubUrl, 'https://github.com/engrnadarkhan-cloud');
  assert.equal(PROFILE_DATA.email, 'ce16.nadarkhan@gmail.com');

  assert.equal(EDUCATION_ITEMS[0].institutionUrl, 'https://nice.nust.edu.pk/');
  assert.equal(EDUCATION_ITEMS[1].institutionUrl, 'https://www.suit.edu.pk/');
  assert.equal(
    EDUCATION_ITEMS[1].certificateUrl,
    'https://drive.google.com/file/d/1s4fpFLuELQDPRfubufT2bkJyH7uDrcgm/view?usp=drive_link',
  );
  assert.equal(
    HONOR_ITEMS[0].certificateUrl,
    'https://drive.google.com/file/d/1PTP98XsBwkZL8QU6kRNBmcp7bRpaNxJR/view?usp=drive_link',
  );

  assert.equal(FEATURED_PUBLICATION.doiUrl, 'https://doi.org/10.1016/j.eiar.2025.108197');
  assert.equal(
    FEATURED_PUBLICATION.pdfUrl,
    'https://drive.google.com/file/d/1wY1w7XpsBMbdFcr2uPOaTurEBi9tP0jO/view?usp=drive_link',
  );

  assert.equal(
    EXPERIENCE_ITEMS[0].certificateUrl,
    'https://drive.google.com/file/d/1n4NvH7RezAS6BzzVNetFsiFcLx4fYKbG/view?usp=drive_link',
  );
  assert.equal(
    EXPERIENCE_ITEMS[1].certificateUrl,
    'https://drive.google.com/file/d/1VqCn5jKISkKJqu_6lL741kcVVXw54UrV/view?usp=drive_link',
  );

  assert.equal(PROJECT_ITEMS[0].actionUrl, 'https://cw-contract-rag.streamlit.app/');
  assert.equal(PROJECT_ITEMS[1].actionUrl, 'https://smart-civil-fixer.streamlit.app/');
  assert.equal(
    PROJECT_ITEMS[2].actionUrl,
    'https://drive.google.com/file/d/18vACYew4ihollNu4CXPbuuml7wZcUrny/view?usp=drive_link',
  );

  assert.equal(
    CERTIFICATION_ITEMS[0].url,
    'https://drive.google.com/file/d/1ughjRbOKjtM8N4cHHzBylWUZp_IU4qGT/view?usp=drive_link',
  );
  assert.equal(
    CERTIFICATION_ITEMS[1].url,
    'https://ude.my/UC-ff7081ed-21f5-4c4b-af54-6b9ce188ddfe',
  );
  assert.equal(
    CERTIFICATION_ITEMS[2].url,
    'https://ude.my/UC-e7561784-b447-4a36-9f6d-38d712066cf2',
  );
  assert.equal(
    CERTIFICATION_ITEMS[3].url,
    'https://drive.google.com/file/d/1GBBVKLkMuqaaSrdH753gu-02Kal1hDdZ/view?usp=drive_link',
  );
  assert.equal(
    CERTIFICATION_ITEMS[4].url,
    'https://drive.google.com/file/d/1F4eJcNTHVi6CZmAb2LMKq6OviIfuKChk/view?usp=drive_link',
  );

  assert.deepEqual(EXPERIENCE_ITEMS[0].roleTags, [
    'Project Scheduling',
    'FIDIC Contracts',
    'Quantity Verification',
    'Running Bills',
    'QA/QC & Execution',
  ]);
  assert.deepEqual(EXPERIENCE_ITEMS[1].roleTags, [
    'Site Supervision',
    'Drawing Execution',
    'Quality Checks',
  ]);
});
