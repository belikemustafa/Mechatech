const KEYWORDS = {
  javascript: new Set([
    'const', 'let', 'var', 'function', 'return', 'if', 'else', 'for', 'while',
    'of', 'in', 'async', 'await', 'new', 'class', 'extends', 'try', 'catch',
    'finally', 'throw', 'switch', 'case', 'break', 'continue', 'default',
    'true', 'false', 'null', 'undefined', 'typeof', 'instanceof', 'this',
    'export', 'import', 'from', 'yield', 'delete', 'void',
  ]),
  typescript: new Set([
    'const', 'let', 'var', 'function', 'return', 'if', 'else', 'for', 'while',
    'of', 'in', 'async', 'await', 'new', 'class', 'extends', 'implements',
    'interface', 'type', 'enum', 'readonly', 'keyof', 'as', 'is', 'infer',
    'never', 'unknown', 'any', 'string', 'number', 'boolean', 'void', 'null',
    'undefined', 'true', 'false', 'try', 'catch', 'throw', 'export', 'import',
    'from', 'public', 'private', 'protected', 'generic', 'Promise', 'Record',
    'Partial', 'Pick', 'Omit', 'Readonly', 'Array', 'Map', 'Set',
  ]),
  python: new Set([
    'def', 'return', 'if', 'elif', 'else', 'for', 'while', 'in', 'not', 'and',
    'or', 'is', 'None', 'True', 'False', 'class', 'self', 'import', 'from',
    'as', 'with', 'try', 'except', 'finally', 'raise', 'lambda', 'yield',
    'async', 'await', 'pass', 'break', 'continue', 'global', 'nonlocal',
    'del', 'assert', 'match', 'case',
  ]),
  go: new Set([
    'func', 'return', 'if', 'else', 'for', 'range', 'switch', 'case', 'default',
    'break', 'continue', 'go', 'defer', 'chan', 'select', 'struct', 'interface',
    'type', 'var', 'const', 'package', 'import', 'map', 'make', 'len', 'cap',
    'append', 'nil', 'true', 'false', 'int', 'int64', 'float64', 'string',
    'bool', 'byte', 'rune', 'error', 'any',
  ]),
  rust: new Set([
    'fn', 'let', 'mut', 'pub', 'struct', 'enum', 'impl', 'trait', 'for', 'in',
    'while', 'loop', 'if', 'else', 'match', 'return', 'break', 'continue',
    'use', 'mod', 'const', 'static', 'ref', 'move', 'async', 'await', 'where',
    'type', 'as', 'unsafe', 'true', 'false', 'self', 'Self', 'Some', 'None',
    'Ok', 'Err', 'Option', 'Result', 'Vec', 'String', 'Box', 'Arc', 'Mutex',
    'usize', 'isize', 'i32', 'i64', 'u32', 'u64', 'f64', 'bool', 'str',
  ]),
  cpp: new Set([
    'int', 'long', 'double', 'float', 'bool', 'char', 'void', 'auto', 'const',
    'constexpr', 'static', 'inline', 'struct', 'class', 'public', 'private',
    'protected', 'virtual', 'override', 'template', 'typename', 'namespace',
    'using', 'return', 'if', 'else', 'for', 'while', 'do', 'switch', 'case',
    'break', 'continue', 'new', 'delete', 'nullptr', 'true', 'false', 'try',
    'catch', 'throw', 'noexcept', 'std', 'size_t', 'uint32_t', 'int64_t',
  ]),
};

export function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

/**
 * Tokenize a single line or block of code into [{ type, value }]
 * Types: 'plain' | 'kw' | 'str' | 'num' | 'cmt' | 'fn' | 'op'
 */
export function tokenizeCode(code, lang = 'javascript') {
  const kwSet = KEYWORDS[lang] || KEYWORDS.javascript;
  const tokens = [];
  const len = code.length;
  let i = 0;

  while (i < len) {
    const ch = code[i];
    const next = code[i + 1] || '';

    // Line comments
    if ((lang === 'python' && ch === '#') || (lang !== 'python' && ch === '/' && next === '/')) {
      let end = code.indexOf('\n', i);
      if (end === -1) end = len;
      tokens.push({ type: 'cmt', value: code.slice(i, end) });
      i = end;
      continue;
    }

    // Preprocessor / macro / decorator
    if ((lang === 'cpp' && ch === '#') || (lang === 'python' && ch === '@')) {
      let j = i + 1;
      while (j < len && /[a-zA-Z0-9_.]/.test(code[j])) j++;
      tokens.push({ type: 'kw', value: code.slice(i, j) });
      i = j;
      continue;
    }

    // Strings
    if (ch === '"' || ch === "'" || ch === '`') {
      const quote = ch;
      let j = i + 1;
      while (j < len) {
        if (code[j] === '\\') {
          j += 2;
          continue;
        }
        if (code[j] === quote) {
          j++;
          break;
        }
        if (code[j] === '\n' && quote !== '`') break;
        j++;
      }
      tokens.push({ type: 'str', value: code.slice(i, j) });
      i = j;
      continue;
    }

    // Numbers
    if (/[0-9]/.test(ch) && (i === 0 || !/[a-zA-Z0-9_]/.test(code[i - 1]))) {
      let j = i;
      while (j < len && /[0-9a-fA-FxXoObB_.]/.test(code[j])) j++;
      tokens.push({ type: 'num', value: code.slice(i, j) });
      i = j;
      continue;
    }

    // Identifiers / Keywords / Function calls
    if (/[a-zA-Z_]/.test(ch)) {
      let j = i + 1;
      while (j < len && /[a-zA-Z0-9_]/.test(code[j])) j++;
      const word = code.slice(i, j);
      if (kwSet.has(word)) {
        tokens.push({ type: 'kw', value: word });
      } else if (code[j] === '(' || code[j] === '!') {
        tokens.push({ type: 'fn', value: word });
      } else {
        tokens.push({ type: 'plain', value: word });
      }
      i = j;
      continue;
    }

    // Operators / punctuation
    if (/[=<>!+\-*/%&|^~?:]/.test(ch)) {
      tokens.push({ type: 'op', value: ch });
      i++;
      continue;
    }

    // Everything else (whitespace, brackets, newlines)
    let j = i + 1;
    while (
      j < len &&
      !/[a-zA-Z0-9_"'`/#@=<>!+\-*/%&|^~?:]/.test(code[j])
    ) {
      j++;
    }
    tokens.push({ type: 'plain', value: code.slice(i, j) });
    i = j;
  }

  return tokens;
}

export function highlightCode(code, lang = 'javascript') {
  const tokens = tokenizeCode(code, lang);
  let html = '';
  for (let i = 0; i < tokens.length; i++) {
    const t = tokens[i];
    const safe = escapeHtml(t.value);
    if (t.type === 'plain') {
      html += safe;
    } else {
      html += `<span class="tok-${t.type}">${safe}</span>`;
    }
  }
  return html;
}
