/**
 * Additional typing snippets for Frontend (HTML, CSS, React) and Backend (Java, C#, SQL).
 * 6 languages x 3 difficulties x 2-3 snippets = 36+ curated snippets.
 */
export const TYPING_SNIPPETS_EXT = [
  // ================= HTML =================
  {
    id: 'html-e-1',
    lang: 'html',
    difficulty: 'easy',
    title: 'Semantic Card Article',
    code: `<article class="card">\n  <h2>Deploy Ready</h2>\n  <p>Zero downtime release pipeline.</p>\n  <button type="button">Launch</button>\n</article>`,
  },
  {
    id: 'html-e-2',
    lang: 'html',
    difficulty: 'easy',
    title: 'Accessible Login Form',
    code: `<form action="/login" method="post">\n  <label for="email">Email</label>\n  <input id="email" name="email" type="email" required />\n  <button type="submit">Sign In</button>\n</form>`,
  },
  {
    id: 'html-m-1',
    lang: 'html',
    difficulty: 'medium',
    title: 'Responsive Picture Element',
    code: `<picture>\n  <source srcset="hero.avif" type="image/avif" />\n  <source srcset="hero.webp" type="image/webp" />\n  <img src="hero.jpg" alt="Dashboard" width="800" height="450" loading="lazy" />\n</picture>`,
  },
  {
    id: 'html-m-2',
    lang: 'html',
    difficulty: 'medium',
    title: 'Native Dialog Modal',
    code: `<dialog id="confirm-modal" aria-labelledby="dlg-title">\n  <h3 id="dlg-title">Delete cluster?</h3>\n  <form method="dialog">\n    <button value="cancel">Cancel</button>\n    <button value="confirm">Delete</button>\n  </form>\n</dialog>`,
  },
  {
    id: 'html-h-1',
    lang: 'html',
    difficulty: 'hard',
    title: 'Accessible Tablist Markup',
    code: `<div role="tablist" aria-label="Build Logs">\n  <button role="tab" id="t-1" aria-selected="true" aria-controls="p-1">Console</button>\n  <button role="tab" id="t-2" aria-selected="false" aria-controls="p-2" tabindex="-1">Errors</button>\n</div>\n<section role="tabpanel" id="p-1" aria-labelledby="t-1">Build OK</section>`,
  },
  {
    id: 'html-h-2',
    lang: 'html',
    difficulty: 'hard',
    title: 'Template with Data Attributes',
    code: `<template id="row-tpl">\n  <tr data-status="pending" data-retries="0">\n    <th scope="row" class="job-id"></th>\n    <td class="job-ms" aria-live="polite"></td>\n  </tr>\n</template>`,
  },

  // ================= CSS =================
  {
    id: 'css-e-1',
    lang: 'css',
    difficulty: 'easy',
    title: 'Flex Center Container',
    code: `.center-box {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  gap: 12px;\n}`,
  },
  {
    id: 'css-e-2',
    lang: 'css',
    difficulty: 'easy',
    title: 'Tactile Button Hover',
    code: `.btn {\n  padding: 10px 18px;\n  border-radius: 8px;\n  transition: transform 120ms ease;\n}\n.btn:active {\n  transform: translateY(1px);\n}`,
  },
  {
    id: 'css-m-1',
    lang: 'css',
    difficulty: 'medium',
    title: 'Auto-Fit Responsive Grid',
    code: `.cards-grid {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));\n  gap: 16px;\n}`,
  },
  {
    id: 'css-m-2',
    lang: 'css',
    difficulty: 'medium',
    title: 'Sticky Frosted Header',
    code: `.topbar {\n  position: sticky;\n  top: 0;\n  z-index: 40;\n  backdrop-filter: blur(12px);\n  border-bottom: 1px solid rgba(255, 255, 255, 0.08);\n}`,
  },
  {
    id: 'css-h-1',
    lang: 'css',
    difficulty: 'hard',
    title: 'Container Query Component',
    code: `.card-shell {\n  container-type: inline-size;\n  container-name: panel;\n}\n@container panel (min-width: 420px) {\n  .card-body {\n    display: grid;\n    grid-template-columns: 1fr auto;\n  }\n}`,
  },
  {
    id: 'css-h-2',
    lang: 'css',
    difficulty: 'hard',
    title: 'GPU Keyframe Entrance',
    code: `@keyframes slideUp {\n  from {\n    opacity: 0;\n    transform: translate3d(0, 14px, 0);\n  }\n  to {\n    opacity: 1;\n    transform: translate3d(0, 0, 0);\n  }\n}`,
  },

  // ================= REACT =================
  {
    id: 'react-e-1',
    lang: 'react',
    difficulty: 'easy',
    title: 'Counter Hook Component',
    code: `function Counter() {\n  const [count, setCount] = useState(0);\n  return (\n    <button onClick={() => setCount((c) => c + 1)}>\n      Clicks: {count}\n    </button>\n  );\n}`,
  },
  {
    id: 'react-e-2',
    lang: 'react',
    difficulty: 'easy',
    title: 'List Rendering with Keys',
    code: `function TagList({ tags }) {\n  return (\n    <ul>\n      {tags.map((tag) => (\n        <li key={tag.id}>{tag.label}</li>\n      ))}\n    </ul>\n  );\n}`,
  },
  {
    id: 'react-m-1',
    lang: 'react',
    difficulty: 'medium',
    title: 'Abortable Fetch Effect',
    code: `function useUser(id) {\n  const [user, setUser] = useState(null);\n  useEffect(() => {\n    const ctrl = new AbortController();\n    fetch(\`/api/users/\${id}\`, { signal: ctrl.signal })\n      .then((r) => r.json())\n      .then(setUser);\n    return () => ctrl.abort();\n  }, [id]);\n  return user;\n}`,
  },
  {
    id: 'react-m-2',
    lang: 'react',
    difficulty: 'medium',
    title: 'Memoized Filtered Search',
    code: `function SearchBox({ items, query }) {\n  const matches = useMemo(() => {\n    const q = query.trim().toLowerCase();\n    return items.filter((x) => x.name.toLowerCase().includes(q));\n  }, [items, query]);\n  return <span>{matches.length} found</span>;\n}`,
  },
  {
    id: 'react-h-1',
    lang: 'react',
    difficulty: 'hard',
    title: 'Reducer Action Dispatcher',
    code: `function reducer(state, action) {\n  switch (action.type) {\n    case 'inc': return { ...state, n: state.n + 1 };\n    case 'reset': return { ...state, n: 0 };\n    default: return state;\n  }\n}\nfunction Panel() {\n  const [state, dispatch] = useReducer(reducer, { n: 0 });\n  return <button onClick={() => dispatch({ type: 'inc' })}>{state.n}</button>;\n}`,
  },
  {
    id: 'react-h-2',
    lang: 'react',
    difficulty: 'hard',
    title: 'Debounced Value Hook',
    code: `function useDebounced(value, ms = 250) {\n  const [debounced, setDebounced] = useState(value);\n  useEffect(() => {\n    const id = setTimeout(() => setDebounced(value), ms);\n    return () => clearTimeout(id);\n  }, [value, ms]);\n  return debounced;\n}`,
  },

  // ================= JAVA =================
  {
    id: 'java-e-1',
    lang: 'java',
    difficulty: 'easy',
    title: 'Sum Even Stream',
    code: `int sumEvens(List<Integer> nums) {\n  return nums.stream()\n    .filter(n -> n % 2 == 0)\n    .mapToInt(Integer::intValue)\n    .sum();\n}`,
  },
  {
    id: 'java-e-2',
    lang: 'java',
    difficulty: 'easy',
    title: 'Immutable User Record',
    code: `public record User(long id, String name) {\n  public String label() {\n    return name + " (#" + id + ")";\n  }\n}`,
  },
  {
    id: 'java-m-1',
    lang: 'java',
    difficulty: 'medium',
    title: 'Frequency Map Merge',
    code: `Map<String, Integer> countWords(List<String> words) {\n  Map<String, Integer> map = new HashMap<>();\n  for (String w : words) {\n    map.merge(w, 1, Integer::sum);\n  }\n  return map;\n}`,
  },
  {
    id: 'java-m-2',
    lang: 'java',
    difficulty: 'medium',
    title: 'Optional Chain Lookup',
    code: `String getHost(Optional<Config> cfg) {\n  return cfg\n    .map(Config::database)\n    .map(Db::host)\n    .orElse("localhost");\n}`,
  },
  {
    id: 'java-h-1',
    lang: 'java',
    difficulty: 'hard',
    title: 'CompletableFuture Parallel Combine',
    code: `CompletableFuture<Report> buildReport(long id) {\n  var userF = CompletableFuture.supplyAsync(() -> loadUser(id));\n  var ordersF = CompletableFuture.supplyAsync(() -> loadOrders(id));\n  return userF.thenCombine(ordersF, Report::new);\n}`,
  },
  {
    id: 'java-h-2',
    lang: 'java',
    difficulty: 'hard',
    title: 'Thread-Safe Cache Compute',
    code: `public class TokenCache {\n  private final ConcurrentHashMap<String, String> cache = new ConcurrentHashMap<>();\n  public String getOrLoad(String key) {\n    return cache.computeIfAbsent(key, this::fetchToken);\n  }\n}`,
  },

  // ================= C# =================
  {
    id: 'cs-e-1',
    lang: 'csharp',
    difficulty: 'easy',
    title: 'LINQ Filter & Order',
    code: `var topNames = users\n  .Where(u => u.IsActive)\n  .OrderByDescending(u => u.Score)\n  .Select(u => u.Name)\n  .ToList();`,
  },
  {
    id: 'cs-e-2',
    lang: 'csharp',
    difficulty: 'easy',
    title: 'Record with Primary Constructor',
    code: `public record Metric(string Key, double Value)\n{\n  public bool IsHealthy => Value < 100.0;\n}`,
  },
  {
    id: 'cs-m-1',
    lang: 'csharp',
    difficulty: 'medium',
    title: 'Pattern Matching Switch Expression',
    code: `string Classify(int status) => status switch\n{\n  >= 200 and < 300 => "Success",\n  >= 400 and < 500 => "ClientError",\n  >= 500 => "ServerError",\n  _ => "Other"\n};`,
  },
  {
    id: 'cs-m-2',
    lang: 'csharp',
    difficulty: 'medium',
    title: 'Async CancellationToken Fetch',
    code: `public async Task<string> FetchAsync(HttpClient http, string url, CancellationToken ct)\n{\n  using var res = await http.GetAsync(url, ct);\n  res.EnsureSuccessStatusCode();\n  return await res.Content.ReadAsStringAsync(ct);\n}`,
  },
  {
    id: 'cs-h-1',
    lang: 'csharp',
    difficulty: 'hard',
    title: 'Channel Producer Consumer',
    code: `async Task DrainAsync(ChannelReader<Job> reader, CancellationToken ct)\n{\n  await foreach (var job in reader.ReadAllAsync(ct))\n  {\n    await ProcessAsync(job, ct);\n  }\n}`,
  },
  {
    id: 'cs-h-2',
    lang: 'csharp',
    difficulty: 'hard',
    title: 'Zero-Alloc Span Slice',
    code: `ReadOnlySpan<char> ExtractHost(ReadOnlySpan<char> uri)\n{\n  int start = uri.IndexOf("://");\n  var rest = start >= 0 ? uri[(start + 3)..] : uri;\n  int slash = rest.IndexOf('/');\n  return slash >= 0 ? rest[..slash] : rest;\n}`,
  },

  // ================= SQL =================
  {
    id: 'sql-e-1',
    lang: 'sql',
    difficulty: 'easy',
    title: 'Top Active Users',
    code: `SELECT id, email, score\nFROM users\nWHERE active = true\nORDER BY score DESC\nLIMIT 10;`,
  },
  {
    id: 'sql-e-2',
    lang: 'sql',
    difficulty: 'easy',
    title: 'Orders Per Customer',
    code: `SELECT user_id, COUNT(*) AS order_count\nFROM orders\nGROUP BY user_id\nHAVING COUNT(*) >= 3;`,
  },
  {
    id: 'sql-m-1',
    lang: 'sql',
    difficulty: 'medium',
    title: 'Left Join Revenue Summary',
    code: `SELECT u.name, COALESCE(SUM(o.total), 0) AS spend\nFROM users u\nLEFT JOIN orders o ON o.user_id = u.id\nGROUP BY u.id, u.name\nORDER BY spend DESC;`,
  },
  {
    id: 'sql-m-2',
    lang: 'sql',
    difficulty: 'medium',
    title: 'Upsert On Conflict',
    code: `INSERT INTO flags (name, enabled)\nVALUES ('dark_mode', true)\nON CONFLICT (name)\nDO UPDATE SET enabled = EXCLUDED.enabled;`,
  },
  {
    id: 'sql-h-1',
    lang: 'sql',
    difficulty: 'hard',
    title: 'Window Function Rank Per Dept',
    code: `WITH ranked AS (\n  SELECT dept, name, salary,\n    DENSE_RANK() OVER (PARTITION BY dept ORDER BY salary DESC) AS rnk\n  FROM employees\n)\nSELECT dept, name, salary\nFROM ranked\nWHERE rnk <= 3;`,
  },
  {
    id: 'sql-h-2',
    lang: 'sql',
    difficulty: 'hard',
    title: '7-Day Rolling Revenue',
    code: `SELECT day, revenue,\n  SUM(revenue) OVER (\n    ORDER BY day\n    ROWS BETWEEN 6 PRECEDING AND CURRENT ROW\n  ) AS rolling_7d\nFROM daily_sales;`,
  },
];
