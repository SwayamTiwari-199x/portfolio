export type Project = {
  slug: string;
  title: string;
  summary: string; // shown on the clean layer
  status: string; // shown under the lens
  note: string; // shown under the lens: what really happened, one line
  repo?: string; // public repositories only
  details: string[]; // paragraphs for the project page. Empty = no page yet
};

export const site = {
  name: 'Swayam Tiwari',
  headline: 'Swayam builds things.',
  hiddenHeadline: 'Swayam breaks things first.',
  about:
    'BVoc AI & Data Science student',
  aboutNote: 'I nerd out.',
  links: {
    github: 'https://github.com/SwayamTiwari-199x',
    linkedin: 'https://www.linkedin.com/in/swayam-tiwari-33aa90423/',
    email: 'swayamtiwaridu@proton.me',
  },
};

export const projects: Project[] = [
  {
    slug: 'sheetsworks',
    title: 'SheetsWorks',
    summary: 'AI resume builder with a nostalgic Windows touch',
    status: 'early development',
    note: 'AI Resume builder with a nostalgic Windows touch',
    repo: 'https://github.com/SwayamTiwari-199x/SheetsWorks',
    details: [],
  },
  {
    slug: 'simclr',
    title: 'SimCLR from scratch',
    summary: 'Studying a contrastive learning paper before building it',
    status: 'reading the paper',
    note: 'no code yet. studying it first',
    details: [],
  },
  {
    slug: 'gitgut',
    title: 'GitGut',
    summary: 'My own attempt at git',
    status: 'private, work in progress',
    note: 'the hope: it commits and pushes by itself',
    details: [],
  },
];
