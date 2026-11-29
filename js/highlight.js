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
    'from', 'public', 'private', 'protected', 'Promise', 'Record', 'satisfies',
    'Partial', 'Pick', 'Omit', 'Readonly', 'Array', 'Map', 'Set',
  ]),
  react: new Set([
    'const', 'let', 'function', 'return', 'if', 'else', 'export', 'default',
    'import', 'from', 'async', 'await', 'true', 'false', 'null', 'undefined',
    'useState', 'useEffect', 'useMemo', 'useCallback', 'useRef', 'useContext',
    'useReducer', 'useTransition', 'memo', 'Suspense', 'Fragment', 'React',
  ]),
  html: new Set([
    'DOCTYPE', 'html', 'head', 'body', 'main', 'header', 'footer', 'nav',
    'section', 'article', 'div', 'span', 'button', 'form', 'input', 'label',
    'select', 'option', 'textarea', 'img', 'a', 'ul', 'ol', 'li', 'table',
    'thead', 'tbody', 'tr', 'td', 'th', 'dialog', 'template', 'slot', 'script',
    'link', 'meta', 'picture', 'source', 'canvas', 'svg', 'h1', 'h2', 'h3', 'p',
  ]),
  css: new Set([
    'display', 'grid', 'flex', 'block', 'inline', 'none', 'position', 'relative',
    'absolute', 'fixed', 'sticky', 'inset', 'top', 'right', 'bottom', 'left',
    'justify-content', 'align-items', 'place-items', 'gap', 'padding', 'margin',
    'width', 'height', 'min-height', 'max-width', 'color', 'background', 'border',
    'border-radius', 'box-sizing', 'border-box', 'transform', 'transition',
    'animation', 'opacity', 'z-index', 'isolation', 'isolate', 'overflow',
    'grid-template-columns', 'grid-template-rows', 'flex-direction', 'flex-wrap',
    'aspect-ratio', 'container-type', 'font-size', 'line-height', 'clamp',
    'minmax', 'repeat', 'auto-fit', 'auto-fill', 'fr', 'var', 'calc', 'important',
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
  java: new Set([
    'public', 'private', 'protected', 'class', 'interface', 'record', 'enum',
    'static', 'final', 'void', 'int', 'long', 'double', 'boolean', 'char',
    'String', 'var', 'new', 'return', 'if', 'else', 'for', 'while', 'switch',
    'case', 'default', 'break', 'continue', 'try', 'catch', 'finally', 'throw',
    'throws', 'extends', 'implements', 'import', 'package', 'this', 'super',
    'true', 'false', 'null', 'synchronized', 'volatile', 'List', 'Map', 'Set',
    'Optional', 'Stream', 'CompletableFuture', 'Override',
  ]),
  csharp: new Set([
    'public', 'private', 'protected', 'internal', 'class', 'struct', 'record',
    'interface', 'enum', 'static', 'readonly', 'const', 'sealed', 'override',
    'virtual', 'async', 'await', 'void', 'int', 'long', 'double', 'bool',
    'string', 'var', 'new', 'return', 'if', 'else', 'for', 'foreach', 'in',
    'while', 'switch', 'case', 'default', 'break', 'continue', 'try', 'catch',
    'finally', 'throw', 'using', 'namespace', 'null', 'true', 'false', 'is',
    'not', 'and', 'or', 'Task', 'IEnumerable', 'List', 'Dictionary', 'Span',
    'where', 'select', 'orderby', 'from', 'yield',
  ]),
  sql: new Set([
    'SELECT', 'FROM', 'WHERE', 'JOIN', 'INNER', 'LEFT', 'RIGHT', 'FULL', 'OUTER',
    'ON', 'AS', 'GROUP', 'BY', 'HAVING', 'ORDER', 'ASC', 'DESC', 'LIMIT', 'OFFSET',
    'INSERT', 'INTO', 'VALUES', 'UPDATE', 'SET', 'DELETE', 'CREATE', 'TABLE',
    'INDEX', 'UNIQUE', 'PRIMARY', 'KEY', 'FOREIGN', 'REFERENCES', 'NOT', 'NULL',
    'IS', 'IN', 'EXISTS', 'AND', 'OR', 'DISTINCT', 'COUNT', 'SUM', 'AVG', 'MIN',
    'MAX', 'COALESCE', 'CASE', 'WHEN', 'THEN', 'ELSE', 'END', 'WITH', 'OVER',
    'PARTITION', 'ROW_NUMBER', 'RANK', 'DENSE_RANK', 'UNION', 'ALL', 'EXPLAIN',
    'ANALYZE', 'BEGIN', 'COMMIT', 'ROLLBACK', 'TRANSACTION', 'RETURNING', 'LIKE',
    'BETWEEN', 'CONFLICT', 'DO', 'NOTHING',
    'select', 'from', 'where', 'join', 'left', 'inner', 'on', 'as', 'group',
    'by', 'having', 'order', 'desc', 'asc', 'limit', 'insert', 'into', 'values',
    'update', 'set', 'delete', 'with', 'distinct', 'and', 'or', 'not', 'null',
    'is', 'in', 'case', 'when', 'then', 'else', 'end', 'over', 'partition',
  ]),
  rust: new Set([
    'fn', 'let', 'mut', 'pub', 'struct', 'enum', 'impl', 'trait', 'for', 'in',
    'while', 'loop', 'if', 'else', 'match', 'return', 'break', 'continue',
    'use', 'mod', 'const', 'static', 'ref', 'move', 'async', 'await', 'where',
    'type', 'as', 'unsafe', 'true', 'false', 'self', 'Self', 'Some', 'None',
    'Ok', 'Err', 'Option', 'Result', 'Vec', 'String', 'Box', 'Arc', 'Mutex',
    'usize', 'isize', 'i32', 'i64', 'u32', 'u64', 'f64', 'bool', 'str',
  ]),
  c: new Set([
    'int', 'long', 'short', 'double', 'float', 'char', 'void', 'unsigned',
    'signed', 'const', 'static', 'extern', 'inline', 'volatile', 'register',
    'struct', 'union', 'enum', 'typedef', 'sizeof', 'return', 'if', 'else',
    'for', 'while', 'do', 'switch', 'case', 'default', 'break', 'continue',
    'goto', 'NULL', 'size_t', 'uint8_t', 'uint32_t', 'int32_t', 'int64_t',
    'bool', 'true', 'false', 'FILE',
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
 * Tokenize code into lossless [{ type, value }] segments across all 12 languages.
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

    // HTML comments <!-- ... -->
    if (lang === 'html' && code.startsWith('<!--', i)) {
      let end = code.indexOf('-->', i + 4);
      end = end === -1 ? len : end + 3;
      tokens.push({ type: 'cmt', value: code.slice(i, end) });
      i = end;
      continue;
    }

    // Block comments /* ... */
    if (ch === '/' && next === '*') {
      let end = code.indexOf('*/', i + 2);
      end = end === -1 ? len : end + 2;
      tokens.push({ type: 'cmt', value: code.slice(i, end) });
      i = end;
      continue;
    }

    // Line comments (# for python, -- for sql, // for C-like)
    if (
      (lang === 'python' && ch === '#') ||
      (lang === 'sql' && ch === '-' && next === '-') ||
      (lang !== 'python' && lang !== 'sql' && ch === '/' && next === '/')
    ) {
      let end = code.indexOf('\n', i);
      if (end === -1) end = len;
      tokens.push({ type: 'cmt', value: code.slice(i, end) });
      i = end;
      continue;
    }

    // CSS @rules / hex colors (#fff) / Preprocessor / Decorators
    if (lang === 'css' && ch === '@' && /[a-zA-Z-]/.test(next)) {
      let j = i + 1;
      while (j < len && /[a-zA-Z0-9_-]/.test(code[j])) j++;
      tokens.push({ type: 'kw', value: code.slice(i, j) });
      i = j;
      continue;
    }
    if (lang === 'css' && ch === '#' && /[0-9a-fA-F]/.test(next)) {
      let j = i + 1;
      while (j < len && /[0-9a-fA-F]/.test(code[j])) j++;
      tokens.push({ type: 'num', value: code.slice(i, j) });
      i = j;
      continue;
    }
    if (((lang === 'c' || lang === 'cpp') && ch === '#') || ((lang === 'python' || lang === 'java') && ch === '@')) {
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

    // Numbers (including CSS units like 16px, 2fr, 100%)
    if (/[0-9]/.test(ch) && (i === 0 || !/[a-zA-Z0-9_]/.test(code[i - 1]))) {
      let j = i;
      while (j < len && /[0-9a-fA-FxXoObB_.]/.test(code[j])) j++;
      if (lang === 'css') {
        while (j < len && /[a-zA-Z%]/.test(code[j])) j++;
      }
      tokens.push({ type: 'num', value: code.slice(i, j) });
      i = j;
      continue;
    }

    // Identifiers / Keywords / CSS properties / HTML tags
    if (/[a-zA-Z_]/.test(ch)) {
      let j = i + 1;
      const identRegex = lang === 'css' || lang === 'html' ? /[a-zA-Z0-9_-]/ : /[a-zA-Z0-9_]/;
      while (j < len && identRegex.test(code[j])) j++;
      const word = code.slice(i, j);
      if (kwSet.has(word)) {
        tokens.push({ type: 'kw', value: word });
      } else if (code[j] === '(' || code[j] === '!') {
        tokens.push({ type: 'fn', value: word });
      } else if ((lang === 'html' || lang === 'react') && i > 0 && (code[i - 1] === '<' || code[i - 1] === '/')) {
        tokens.push({ type: 'kw', value: word });
      } else if ((lang === 'html' || lang === 'react') && code[j] === '=') {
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

    // Whitespace, brackets, newlines
    let j = i + 1;
    while (j < len && !/[a-zA-Z0-9_"'`/#@=<>!+\-*/%&|^~?:]/.test(code[j])) {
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
