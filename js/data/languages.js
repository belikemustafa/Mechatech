export const LANGUAGES = [
  {
    id: 'javascript',
    name: 'JavaScript',
    short: 'JS',
    ext: '.js',
    color: '#f7df1e',
    stack: ['web', 'backend'],
  },
  {
    id: 'typescript',
    name: 'TypeScript',
    short: 'TS',
    ext: '.ts',
    color: '#3178c6',
    stack: ['web', 'backend'],
  },
  {
    id: 'python',
    name: 'Python',
    short: 'PY',
    ext: '.py',
    color: '#3776ab',
    stack: ['backend', 'ai'],
  },
  {
    id: 'go',
    name: 'Go',
    short: 'GO',
    ext: '.go',
    color: '#00add8',
    stack: ['backend', 'systems'],
  },
  {
    id: 'rust',
    name: 'Rust',
    short: 'RS',
    ext: '.rs',
    color: '#dea584',
    stack: ['systems'],
  },
  {
    id: 'cpp',
    name: 'C++',
    short: 'C++',
    ext: '.cpp',
    color: '#659ad2',
    stack: ['systems'],
  },
];

export const LANGUAGE_MAP = Object.fromEntries(
  LANGUAGES.map((lang) => [lang.id, lang])
);

export const LANGUAGE_PRESETS = [
  { id: 'all', label: 'All 6', langs: LANGUAGES.map((l) => l.id) },
  { id: 'web', label: 'Web', langs: ['javascript', 'typescript'] },
  { id: 'backend', label: 'Backend', langs: ['python', 'go', 'typescript'] },
  { id: 'systems', label: 'Systems', langs: ['rust', 'cpp', 'go'] },
];

export const DIFFICULTIES = [
  { id: 'easy', label: 'Easy', multiplier: 1, points: 100 },
  { id: 'medium', label: 'Medium', multiplier: 1.5, points: 150 },
  { id: 'hard', label: 'Hard', multiplier: 2, points: 200 },
];
