export const LANGUAGES = [
  // Frontend & Full-Stack
  {
    id: 'javascript',
    name: 'JavaScript',
    short: 'JS',
    ext: '.js',
    color: '#f7df1e',
    category: 'frontend',
    stack: ['frontend', 'fullstack', 'backend'],
  },
  {
    id: 'typescript',
    name: 'TypeScript',
    short: 'TS',
    ext: '.ts',
    color: '#3178c6',
    category: 'frontend',
    stack: ['frontend', 'fullstack', 'backend'],
  },
  {
    id: 'html',
    name: 'HTML',
    short: 'HTML',
    ext: '.html',
    color: '#e34f26',
    category: 'frontend',
    stack: ['frontend', 'fullstack'],
  },
  {
    id: 'css',
    name: 'CSS',
    short: 'CSS',
    ext: '.css',
    color: '#38bdf8',
    category: 'frontend',
    stack: ['frontend', 'fullstack'],
  },
  {
    id: 'react',
    name: 'React',
    short: 'JSX',
    ext: '.jsx',
    color: '#61dafb',
    category: 'frontend',
    stack: ['frontend', 'fullstack'],
  },

  // Backend & Systems
  {
    id: 'python',
    name: 'Python',
    short: 'PY',
    ext: '.py',
    color: '#3776ab',
    category: 'backend',
    stack: ['backend', 'fullstack'],
  },
  {
    id: 'go',
    name: 'Go',
    short: 'GO',
    ext: '.go',
    color: '#00add8',
    category: 'backend',
    stack: ['backend', 'systems'],
  },
  {
    id: 'java',
    name: 'Java',
    short: 'JAVA',
    ext: '.java',
    color: '#f89820',
    category: 'backend',
    stack: ['backend'],
  },
  {
    id: 'csharp',
    name: 'C#',
    short: 'C#',
    ext: '.cs',
    color: '#22c55e',
    category: 'backend',
    stack: ['backend'],
  },
  {
    id: 'sql',
    name: 'SQL',
    short: 'SQL',
    ext: '.sql',
    color: '#f472b6',
    category: 'backend',
    stack: ['backend', 'fullstack'],
  },
  {
    id: 'rust',
    name: 'Rust',
    short: 'RS',
    ext: '.rs',
    color: '#dea584',
    category: 'backend',
    stack: ['backend', 'systems'],
  },
  {
    id: 'cpp',
    name: 'C++',
    short: 'C++',
    ext: '.cpp',
    color: '#659ad2',
    category: 'backend',
    stack: ['backend', 'systems'],
  },
];

export const LANGUAGE_MAP = Object.fromEntries(
  LANGUAGES.map((lang) => [lang.id, lang])
);

export const LANGUAGE_PRESETS = [
  { id: 'all', label: 'All 12', langs: LANGUAGES.map((l) => l.id) },
  { id: 'frontend', label: 'Frontend', langs: ['html', 'css', 'javascript', 'typescript', 'react'] },
  { id: 'backend', label: 'Backend', langs: ['python', 'go', 'java', 'csharp', 'sql', 'rust', 'cpp'] },
  { id: 'fullstack', label: 'Full-Stack', langs: ['typescript', 'react', 'css', 'python', 'go', 'sql'] },
  { id: 'systems', label: 'Systems', langs: ['rust', 'cpp', 'go'] },
];

export const DIFFICULTIES = [
  { id: 'easy', label: 'Easy', multiplier: 1, points: 100 },
  { id: 'medium', label: 'Medium', multiplier: 1.5, points: 150 },
  { id: 'hard', label: 'Hard', multiplier: 2, points: 200 },
];
