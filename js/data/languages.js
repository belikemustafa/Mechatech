/**
 * 13 Frontend, Backend & Systems programming languages with crisp brand SVG logos.
 */

const LOGOS = {
  javascript: `<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="2" y="2" width="20" height="20" rx="3.5" fill="#F7DF1E"/><text x="12.6" y="18.2" text-anchor="middle" font-family="Inter,sans-serif" font-weight="800" font-size="11" fill="#1E1E1E">JS</text></svg>`,
  typescript: `<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="2" y="2" width="20" height="20" rx="3.5" fill="#3178C6"/><text x="12.6" y="18.2" text-anchor="middle" font-family="Inter,sans-serif" font-weight="800" font-size="11" fill="#FFFFFF">TS</text></svg>`,
  html: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3.5 2.5h17l-1.55 17.1L12 21.6l-6.95-2L3.5 2.5z" fill="#E44D26"/><path d="M12 4v16.1l5.6-1.6L18.9 4H12z" fill="#F16529"/><path d="M7.3 7.3h9.4l-.22 2.2H9.65l.2 2.2h6.45l-.55 5.6-3.75 1.05-3.75-1.05-.26-2.9h2.2l.14 1.45 1.67.46 1.68-.46.2-1.95H7.82L7.3 7.3z" fill="#FFFFFF"/></svg>`,
  css: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3.5 2.5h17l-1.55 17.1L12 21.6l-6.95-2L3.5 2.5z" fill="#264DE4"/><path d="M12 4v16.1l5.6-1.6L18.9 4H12z" fill="#2965F1"/><path d="M7.4 7.3h9.2l-.65 9.95L12 18.4l-3.95-1.15-.26-2.85h2.2l.13 1.4 1.88.52 1.88-.52.2-2.1H8.15l-.18-2.1h6.25l.16-2.1H7.6L7.4 7.3z" fill="#FFFFFF"/></svg>`,
  react: `<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="12" cy="12" r="2.2" fill="#61DAFB"/><ellipse cx="12" cy="12" rx="9.5" ry="3.8" stroke="#61DAFB" stroke-width="1.5"/><ellipse cx="12" cy="12" rx="9.5" ry="3.8" stroke="#61DAFB" stroke-width="1.5" transform="rotate(60 12 12)"/><ellipse cx="12" cy="12" rx="9.5" ry="3.8" stroke="#61DAFB" stroke-width="1.5" transform="rotate(120 12 12)"/></svg>`,
  python: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M11.9 2.5c-4.7 0-4.4 2-4.4 2v2.2h4.5v.8H5.8S2.5 7.1 2.5 12c0 4.8 2.9 4.6 2.9 4.6h1.7v-2.3s-.1-2.9 2.9-2.9h4.6s2.7 0 2.7-2.6V5.1s.4-2.6-5.4-2.6zm-2.4 1.6a.85.85 0 1 1 0 1.7.85.85 0 0 1 0-1.7z" fill="#3776AB"/><path d="M12.1 21.5c4.7 0 4.4-2 4.4-2v-2.2H12v-.8h6.2s3.3.4 3.3-4.5c0-4.8-2.9-4.6-2.9-4.6h-1.7v2.3s.1 2.9-2.9 2.9H9.4s-2.7 0-2.7 2.6v3.7s-.4 2.6 5.4 2.6zm2.4-1.6a.85.85 0 1 1 0-1.7.85.85 0 0 1 0 1.7z" fill="#FFD43B"/></svg>`,
  go: `<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="2" y="4.5" width="20" height="15" rx="4" fill="#00ADD8"/><text x="12" y="15.3" text-anchor="middle" font-family="Space Grotesk,sans-serif" font-weight="800" font-size="10.2" fill="#FFFFFF">GO</text></svg>`,
  java: `<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M6 10.5h9.5v4a4.5 4.5 0 0 1-4.5 4.5h-.5A4.5 4.5 0 0 1 6 14.5v-4Z" fill="#EA2D2E" stroke="#F89820" stroke-width="1.3"/><path d="M15.5 11.5h2a2 2 0 0 1 0 4h-2" stroke="#F89820" stroke-width="1.6" stroke-linecap="round"/><path d="M8.5 7.8c0-1.3 1.4-1.6 1.4-2.9M12.2 7.8c0-1.3 1.4-1.6 1.4-2.9" stroke="#60A5FA" stroke-width="1.5" stroke-linecap="round"/><path d="M5 20.5h12" stroke="#60A5FA" stroke-width="1.6" stroke-linecap="round"/></svg>`,
  csharp: `<svg viewBox="0 0 24 24" aria-hidden="true"><polygon points="12,1.8 20.8,6.9 20.8,17.1 12,22.2 3.2,17.1 3.2,6.9" fill="#68217A"/><polygon points="12,12 20.8,6.9 20.8,17.1 12,22.2" fill="#512BD4" opacity="0.65"/><text x="12" y="15.4" text-anchor="middle" font-family="Inter,sans-serif" font-weight="800" font-size="9.5" fill="#FFFFFF">C#</text></svg>`,
  sql: `<svg viewBox="0 0 24 24" aria-hidden="true"><ellipse cx="12" cy="6" rx="7.5" ry="3" fill="#F472B6"/><path d="M4.5 6v12c0 1.66 3.36 3 7.5 3s7.5-1.34 7.5-3V6" fill="#DB2777" opacity="0.88"/><path d="M4.5 10.5c0 1.66 3.36 3 7.5 3s7.5-1.34 7.5-3M4.5 14.5c0 1.66 3.36 3 7.5 3s7.5-1.34 7.5-3" fill="none" stroke="#FBCFE8" stroke-width="1.2"/></svg>`,
  rust: `<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9.2" fill="#CE422B"/><circle cx="12" cy="12" r="6.8" fill="none" stroke="#1E1E1E" stroke-width="1.4" stroke-dasharray="2.6 1.8"/><text x="12" y="15.4" text-anchor="middle" font-family="Space Grotesk,sans-serif" font-weight="800" font-size="10.5" fill="#FFFFFF">R</text></svg>`,
  c: `<svg viewBox="0 0 24 24" aria-hidden="true"><polygon points="12,1.8 20.8,6.9 20.8,17.1 12,22.2 3.2,17.1 3.2,6.9" fill="#659AD2"/><polygon points="12,12 20.8,17.1 12,22.2 3.2,17.1" fill="#004482"/><polygon points="12,12 20.8,6.9 20.8,17.1" fill="#00599C"/><text x="12" y="16" text-anchor="middle" font-family="Space Grotesk,sans-serif" font-weight="800" font-size="12.5" fill="#FFFFFF">C</text></svg>`,
  cpp: `<svg viewBox="0 0 24 24" aria-hidden="true"><polygon points="12,1.8 20.8,6.9 20.8,17.1 12,22.2 3.2,17.1 3.2,6.9" fill="#659AD2"/><polygon points="12,12 20.8,17.1 12,22.2 3.2,17.1" fill="#004482"/><polygon points="12,12 20.8,6.9 20.8,17.1" fill="#00599C"/><text x="9.8" y="15.8" text-anchor="middle" font-family="Space Grotesk,sans-serif" font-weight="800" font-size="11.5" fill="#FFFFFF">C</text><text x="16.8" y="13.8" text-anchor="middle" font-family="Inter,sans-serif" font-weight="800" font-size="5.6" fill="#FFFFFF">++</text></svg>`,
};

export const LANGUAGES = [
  // Frontend
  {
    id: 'javascript',
    name: 'JavaScript',
    short: 'JS',
    ext: '.js',
    color: '#f7df1e',
    category: 'frontend',
    logo: LOGOS.javascript,
  },
  {
    id: 'typescript',
    name: 'TypeScript',
    short: 'TS',
    ext: '.ts',
    color: '#3178c6',
    category: 'frontend',
    logo: LOGOS.typescript,
  },
  {
    id: 'html',
    name: 'HTML',
    short: 'HTML',
    ext: '.html',
    color: '#e44d26',
    category: 'frontend',
    logo: LOGOS.html,
  },
  {
    id: 'css',
    name: 'CSS',
    short: 'CSS',
    ext: '.css',
    color: '#2965f1',
    category: 'frontend',
    logo: LOGOS.css,
  },
  {
    id: 'react',
    name: 'React',
    short: 'JSX',
    ext: '.jsx',
    color: '#61dafb',
    category: 'frontend',
    logo: LOGOS.react,
  },

  // Backend & Systems
  {
    id: 'python',
    name: 'Python',
    short: 'PY',
    ext: '.py',
    color: '#3776ab',
    category: 'backend',
    logo: LOGOS.python,
  },
  {
    id: 'c',
    name: 'C',
    short: 'C',
    ext: '.c',
    color: '#5c9cd8',
    category: 'backend',
    logo: LOGOS.c,
  },
  {
    id: 'cpp',
    name: 'C++',
    short: 'C++',
    ext: '.cpp',
    color: '#659ad2',
    category: 'backend',
    logo: LOGOS.cpp,
  },
  {
    id: 'go',
    name: 'Go',
    short: 'GO',
    ext: '.go',
    color: '#00add8',
    category: 'backend',
    logo: LOGOS.go,
  },
  {
    id: 'java',
    name: 'Java',
    short: 'JAVA',
    ext: '.java',
    color: '#f89820',
    category: 'backend',
    logo: LOGOS.java,
  },
  {
    id: 'csharp',
    name: 'C#',
    short: 'C#',
    ext: '.cs',
    color: '#8b5cf6',
    category: 'backend',
    logo: LOGOS.csharp,
  },
  {
    id: 'sql',
    name: 'SQL',
    short: 'SQL',
    ext: '.sql',
    color: '#f472b6',
    category: 'backend',
    logo: LOGOS.sql,
  },
  {
    id: 'rust',
    name: 'Rust',
    short: 'RS',
    ext: '.rs',
    color: '#ce422b',
    category: 'backend',
    logo: LOGOS.rust,
  },
];

export const LANGUAGE_MAP = Object.fromEntries(
  LANGUAGES.map((lang) => [lang.id, lang])
);

export const LANGUAGE_PRESETS = [
  { id: 'all', label: 'All 13', langs: LANGUAGES.map((l) => l.id) },
  { id: 'frontend', label: 'Frontend', langs: ['html', 'css', 'javascript', 'typescript', 'react'] },
  { id: 'backend', label: 'Backend', langs: ['python', 'go', 'java', 'csharp', 'sql', 'c', 'cpp', 'rust'] },
  { id: 'fullstack', label: 'Full-Stack', langs: ['typescript', 'react', 'css', 'python', 'go', 'sql'] },
  { id: 'systems', label: 'Systems', langs: ['c', 'cpp', 'rust', 'go'] },
];

export const DIFFICULTIES = [
  { id: 'easy', label: 'Easy', multiplier: 1, points: 100 },
  { id: 'medium', label: 'Medium', multiplier: 1.5, points: 150 },
  { id: 'hard', label: 'Hard', multiplier: 2, points: 200 },
];
