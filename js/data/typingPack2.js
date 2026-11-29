/**
 * Typing Expansion Pack 2 — 52 new snippets across all 13 languages (Easy & Complicated Hard).
 */
export const TYPING_PACK_2 = [
  // ================= JAVASCRIPT =================
  {
    id: 'js2-e-1',
    lang: 'javascript',
    difficulty: 'easy',
    title: 'Capitalize Words',
    code: `function capitalize(str) {\n  return str\n    .split(' ')\n    .map((w) => w ? w[0].toUpperCase() + w.slice(1) : '')\n    .join(' ');\n}`,
  },
  {
    id: 'js2-e-2',
    lang: 'javascript',
    difficulty: 'easy',
    title: 'Range Array Generator',
    code: `const range = (start, end) => {\n  const out = [];\n  for (let i = start; i <= end; i++) out.push(i);\n  return out;\n};`,
  },
  {
    id: 'js2-h-1',
    lang: 'javascript',
    difficulty: 'hard',
    title: 'Token Bucket Rate Limiter',
    code: `class TokenBucket {\n  constructor(cap, refillPerSec) {\n    this.cap = cap;\n    this.tokens = cap;\n    this.rate = refillPerSec;\n    this.last = performance.now();\n  }\n  allow(cost = 1) {\n    const now = performance.now();\n    this.tokens = Math.min(this.cap, this.tokens + ((now - this.last) / 1000) * this.rate);\n    this.last = now;\n    if (this.tokens < cost) return false;\n    this.tokens -= cost;\n    return true;\n  }\n}`,
  },
  {
    id: 'js2-h-2',
    lang: 'javascript',
    difficulty: 'hard',
    title: 'Promise Timeout Race',
    code: `function withTimeout(promise, ms) {\n  let timer;\n  const timeout = new Promise((_, reject) => {\n    timer = setTimeout(() => reject(new Error('Timeout')), ms);\n  });\n  return Promise.race([promise, timeout]).finally(() => clearTimeout(timer));\n}`,
  },

  // ================= TYPESCRIPT =================
  {
    id: 'ts2-e-1',
    lang: 'typescript',
    difficulty: 'easy',
    title: 'Typed Pair Swap',
    code: `function swapPair<A, B>(pair: readonly [A, B]): [B, A] {\n  return [pair[1], pair[0]];\n}`,
  },
  {
    id: 'ts2-e-2',
    lang: 'typescript',
    difficulty: 'easy',
    title: 'Filter Non-Null Values',
    code: `function compact<T>(items: readonly (T | null | undefined)[]): T[] {\n  return items.filter((x): x is T => x != null);\n}`,
  },
  {
    id: 'ts2-h-1',
    lang: 'typescript',
    difficulty: 'hard',
    title: 'Branded Type Validator',
    code: `type Brand<T, Name extends string> = T & { readonly __brand: Name };\ntype UserId = Brand<string, 'UserId'>;\n\nfunction asUserId(raw: string): UserId {\n  if (!/^usr_[a-z0-9]{8,}$/.test(raw)) {\n    throw new Error('Invalid UserId');\n  }\n  return raw as UserId;\n}`,
  },
  {
    id: 'ts2-h-2',
    lang: 'typescript',
    difficulty: 'hard',
    title: 'Typed State Machine Transition',
    code: `type JobState =\n  | { kind: 'queued'; attempts: number }\n  | { kind: 'running'; startedAt: number }\n  | { kind: 'failed'; reason: string };\n\nfunction retryJob(s: JobState): JobState {\n  if (s.kind !== 'failed') return s;\n  return { kind: 'queued', attempts: 1 };\n}`,
  },

  // ================= HTML =================
  {
    id: 'html2-e-1',
    lang: 'html',
    difficulty: 'easy',
    title: 'Breadcrumb Navigation',
    code: `<nav aria-label="Breadcrumb">\n  <ol>\n    <li><a href="/">Home</a></li>\n    <li aria-current="page">Settings</li>\n  </ol>\n</nav>`,
  },
  {
    id: 'html2-e-2',
    lang: 'html',
    difficulty: 'easy',
    title: 'Details Disclosure Widget',
    code: `<details open>\n  <summary>Release Notes</summary>\n  <p>Added 12 dark editor themes.</p>\n</details>`,
  },
  {
    id: 'html2-h-1',
    lang: 'html',
    difficulty: 'hard',
    title: 'Accessible Combobox Input',
    code: `<label for="lang-search">Language</label>\n<input\n  id="lang-search"\n  role="combobox"\n  aria-expanded="false"\n  aria-controls="lang-listbox"\n  aria-autocomplete="list"\n/>\n<ul id="lang-listbox" role="listbox"></ul>`,
  },
  {
    id: 'html2-h-2',
    lang: 'html',
    difficulty: 'hard',
    title: 'Preload Critical Font & CSP',
    code: `<link rel="preload" href="/fonts/mono.woff2" as="font" type="font/woff2" crossorigin />\n<meta http-equiv="Content-Security-Policy" content="default-src 'self'; img-src 'self' data:;" />`,
  },

  // ================= CSS =================
  {
    id: 'css2-e-1',
    lang: 'css',
    difficulty: 'easy',
    title: 'Truncate Single Line',
    code: `.truncate {\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n}`,
  },
  {
    id: 'css2-e-2',
    lang: 'css',
    difficulty: 'easy',
    title: 'Pill Badge Component',
    code: `.pill {\n  display: inline-flex;\n  align-items: center;\n  padding: 4px 10px;\n  border-radius: 999px;\n  font-weight: 600;\n}`,
  },
  {
    id: 'css2-h-1',
    lang: 'css',
    difficulty: 'hard',
    title: 'Scroll-Snap Carousel Track',
    code: `.carousel {\n  display: grid;\n  grid-auto-flow: column;\n  grid-auto-columns: min(82%, 340px);\n  gap: 14px;\n  overflow-x: auto;\n  scroll-snap-type: x mandatory;\n  overscroll-behavior-x: contain;\n}\n.slide {\n  scroll-snap-align: start;\n}`,
  },
  {
    id: 'css2-h-2',
    lang: 'css',
    difficulty: 'hard',
    title: 'Has-Selector Form Validation',
    code: `.field:has(input:user-invalid) {\n  border-color: var(--bad);\n}\n.field:has(input:focus-visible) {\n  outline: 2px solid var(--accent);\n  outline-offset: 2px;\n}`,
  },

  // ================= REACT =================
  {
    id: 'react2-e-1',
    lang: 'react',
    difficulty: 'easy',
    title: 'Controlled Input Field',
    code: `function NameInput() {\n  const [name, setName] = useState('');\n  return (\n    <input\n      value={name}\n      onChange={(e) => setName(e.target.value)}\n      placeholder="Your name"\n    />\n  );\n}`,
  },
  {
    id: 'react2-e-2',
    lang: 'react',
    difficulty: 'easy',
    title: 'Conditional Status Badge',
    code: `function Status({ online }) {\n  return (\n    <span className={online ? 'ok' : 'off'}>\n      {online ? 'Online' : 'Offline'}\n    </span>\n  );\n}`,
  },
  {
    id: 'react2-h-1',
    lang: 'react',
    difficulty: 'hard',
    title: 'External Store Online Hook',
    code: `function subscribe(cb) {\n  window.addEventListener('online', cb);\n  window.addEventListener('offline', cb);\n  return () => {\n    window.removeEventListener('online', cb);\n    window.removeEventListener('offline', cb);\n  };\n}\nexport function useOnline() {\n  return useSyncExternalStore(subscribe, () => navigator.onLine, () => true);\n}`,
  },
  {
    id: 'react2-h-2',
    lang: 'react',
    difficulty: 'hard',
    title: 'Transition Filter List',
    code: `function Filterable({ rows }) {\n  const [q, setQ] = useState('');\n  const [deferred, setDeferred] = useState('');\n  const [pending, startTransition] = useTransition();\n  const onChange = (e) => {\n    const next = e.target.value;\n    setQ(next);\n    startTransition(() => setDeferred(next));\n  };\n  return <input value={q} onChange={onChange} aria-busy={pending} />;\n}`,
  },

  // ================= PYTHON =================
  {
    id: 'py2-e-1',
    lang: 'python',
    difficulty: 'easy',
    title: 'Reverse Words in Sentence',
    code: `def reverse_words(sentence: str) -> str:\n    return " ".join(sentence.split()[::-1])`,
  },
  {
    id: 'py2-e-2',
    lang: 'python',
    difficulty: 'easy',
    title: 'Flatten 2D List',
    code: `def flatten(matrix: list[list[int]]) -> list[int]:\n    return [val for row in matrix for val in row]`,
  },
  {
    id: 'py2-h-1',
    lang: 'python',
    difficulty: 'hard',
    title: 'Async Semaphore Gather',
    code: `import asyncio\n\nasync def fetch_limited(urls: list[str], limit: int = 5):\n    sem = asyncio.Semaphore(limit)\n    async def run(url: str):\n        async with sem:\n            return await fetch_one(url)\n    return await asyncio.gather(*(run(u) for u in urls))`,
  },
  {
    id: 'py2-h-2',
    lang: 'python',
    difficulty: 'hard',
    title: 'Dijkstra Shortest Path',
    code: `import heapq\n\ndef dijkstra(graph, start):\n    dist = {start: 0}\n    pq = [(0, start)]\n    while pq:\n        d, u = heapq.heappop(pq)\n        if d > dist.get(u, float("inf")):\n            continue\n        for v, w in graph.get(u, []):\n            nd = d + w\n            if nd < dist.get(v, float("inf")):\n                dist[v] = nd\n                heapq.heappush(pq, (nd, v))\n    return dist`,
  },

  // ================= C =================
  {
    id: 'c2-e-1',
    lang: 'c',
    difficulty: 'easy',
    title: 'Count Char Occurrences',
    code: `size_t count_ch(const char *s, char target) {\n  size_t n = 0;\n  for (; *s; s++) {\n    if (*s == target) n++;\n  }\n  return n;\n}`,
  },
  {
    id: 'c2-e-2',
    lang: 'c',
    difficulty: 'easy',
    title: 'Clamp Int Helper',
    code: `int clamp_i32(int v, int lo, int hi) {\n  if (v < lo) return lo;\n  if (v > hi) return hi;\n  return v;\n}`,
  },
  {
    id: 'c2-h-1',
    lang: 'c',
    difficulty: 'hard',
    title: 'Ring Buffer Enqueue',
    code: `typedef struct {\n  uint8_t *buf;\n  size_t head, tail, mask;\n} Ring;\n\nbool ring_push(Ring *r, uint8_t b) {\n  size_t next = (r->head + 1) & r->mask;\n  if (next == r->tail) return false;\n  r->buf[r->head] = b;\n  r->head = next;\n  return true;\n}`,
  },
  {
    id: 'c2-h-2',
    lang: 'c',
    difficulty: 'hard',
    title: 'Constant-Time Byte Compare',
    code: `bool ct_equal(const uint8_t *a, const uint8_t *b, size_t n) {\n  uint8_t diff = 0;\n  for (size_t i = 0; i < n; i++) {\n    diff |= a[i] ^ b[i];\n  }\n  return diff == 0;\n}`,
  },

  // ================= C++ =================
  {
    id: 'cpp2-e-1',
    lang: 'cpp',
    difficulty: 'easy',
    title: 'Count Positive Elements',
    code: `int countPos(const std::vector<int>& v) {\n  int c = 0;\n  for (int x : v) if (x > 0) ++c;\n  return c;\n}`,
  },
  {
    id: 'cpp2-e-2',
    lang: 'cpp',
    difficulty: 'easy',
    title: 'String Starts With Prefix',
    code: `bool hasPrefix(std::string_view s, std::string_view p) {\n  return s.size() >= p.size() && s.substr(0, p.size()) == p;\n}`,
  },
  {
    id: 'cpp2-h-1',
    lang: 'cpp',
    difficulty: 'hard',
    title: 'Fenwick Tree (BIT) Prefix Sum',
    code: `struct Fenwick {\n  std::vector<int64_t> bit;\n  explicit Fenwick(int n) : bit(n + 1, 0) {}\n  void add(int i, int64_t delta) {\n    for (++i; i < (int)bit.size(); i += i & -i) bit[i] += delta;\n  }\n  int64_t sum(int i) const {\n    int64_t s = 0;\n    for (++i; i > 0; i -= i & -i) s += bit[i];\n    return s;\n  }\n};`,
  },
  {
    id: 'cpp2-h-2',
    lang: 'cpp',
    difficulty: 'hard',
    title: 'Spinlock with Atomic Flag',
    code: `class SpinLock {\n  std::atomic_flag flag_ = ATOMIC_FLAG_INIT;\npublic:\n  void lock() noexcept {\n    while (flag_.test_and_set(std::memory_order_acquire)) {}\n  }\n  void unlock() noexcept {\n    flag_.clear(std::memory_order_release);\n  }\n};`,
  },

  // ================= GO =================
  {
    id: 'go2-e-1',
    lang: 'go',
    difficulty: 'easy',
    title: 'Max Value in Slice',
    code: `func maxInt(nums []int) int {\n  best := nums[0]\n  for _, n := range nums[1:] {\n    if n > best {\n      best = n\n    }\n  }\n  return best\n}`,
  },
  {
    id: 'go2-e-2',
    lang: 'go',
    difficulty: 'easy',
    title: 'Map Keys Slice',
    code: `func keys[K comparable, V any](m map[K]V) []K {\n  out := make([]K, 0, len(m))\n  for k := range m {\n    out = append(out, k)\n  }\n  return out\n}`,
  },
  {
    id: 'go2-h-1',
    lang: 'go',
    difficulty: 'hard',
    title: 'Singleflight Deduplicator Core',
    code: `type call[V any] struct {\n  wg  sync.WaitGroup\n  val V\n  err error\n}\n\nfunc (g *Group[V]) Do(key string, fn func() (V, error)) (V, error) {\n  g.mu.Lock()\n  if c, ok := g.m[key]; ok {\n    g.mu.Unlock()\n    c.wg.Wait()\n    return c.val, c.err\n  }\n  c := &call[V]{}\n  c.wg.Add(1)\n  g.m[key] = c\n  g.mu.Unlock()\n  c.val, c.err = fn()\n  c.wg.Done()\n  return c.val, c.err\n}`,
  },
  {
    id: 'go2-h-2',
    lang: 'go',
    difficulty: 'hard',
    title: 'Merge Two Channels',
    code: `func fanIn(ctx context.Context, a, b <-chan int) <-chan int {\n  out := make(chan int)\n  go func() {\n    defer close(out)\n    for a != nil || b != nil {\n      select {\n      case <-ctx.Done():\n        return\n      case v, ok := <-a:\n        if !ok { a = nil; continue }\n        out <- v\n      case v, ok := <-b:\n        if !ok { b = nil; continue }\n        out <- v\n      }\n    }\n  }()\n  return out\n}`,
  },

  // ================= JAVA =================
  {
    id: 'java2-e-1',
    lang: 'java',
    difficulty: 'easy',
    title: 'Join Strings with Comma',
    code: `String joinNames(List<String> names) {\n  return names.stream()\n    .map(String::trim)\n    .collect(Collectors.joining(", "));\n}`,
  },
  {
    id: 'java2-e-2',
    lang: 'java',
    difficulty: 'easy',
    title: 'Safe Map Get Default',
    code: `int getScore(Map<String, Integer> scores, String user) {\n  return scores.getOrDefault(user, 0);\n}`,
  },
  {
    id: 'java2-h-1',
    lang: 'java',
    difficulty: 'hard',
    title: 'Sealed Result Pattern Switch',
    code: `sealed interface Outcome permits Ok, Err {}\nrecord Ok(String body) implements Outcome {}\nrecord Err(int code) implements Outcome {}\n\nString describe(Outcome o) {\n  return switch (o) {\n    case Ok(var body) -> "200: " + body;\n    case Err(var code) -> "ERR: " + code;\n  };\n}`,
  },
  {
    id: 'java2-h-2',
    lang: 'java',
    difficulty: 'hard',
    title: 'Virtual Thread Executor Batch',
    code: `List<String> fetchAll(List<URI> uris) throws Exception {\n  try (var exec = Executors.newVirtualThreadPerTaskExecutor()) {\n    var futures = uris.stream()\n      .map(u -> exec.submit(() -> download(u)))\n      .toList();\n    List<String> out = new ArrayList<>();\n    for (var f : futures) out.add(f.get());\n    return out;\n  }\n}`,
  },

  // ================= C# =================
  {
    id: 'cs2-e-1',
    lang: 'csharp',
    difficulty: 'easy',
    title: 'Sum Positive LINQ',
    code: `int SumPositive(IEnumerable<int> nums)\n{\n  return nums.Where(n => n > 0).Sum();\n}`,
  },
  {
    id: 'cs2-e-2',
    lang: 'csharp',
    difficulty: 'easy',
    title: 'String Interpolation Format',
    code: `string FormatMs(string route, double ms)\n{\n  return $"{route} completed in {ms:F1}ms";\n}`,
  },
  {
    id: 'cs2-h-1',
    lang: 'csharp',
    difficulty: 'hard',
    title: 'Async Retry with Exponential Backoff',
    code: `async Task<T> RetryAsync<T>(Func<CancellationToken, Task<T>> op, int max, CancellationToken ct)\n{\n  for (int attempt = 1; ; attempt++)\n  {\n    try { return await op(ct); }\n    catch when (attempt < max)\n    {\n      await Task.Delay(TimeSpan.FromMilliseconds(100 * (1 << attempt)), ct);\n    }\n  }\n}`,
  },
  {
    id: 'cs2-h-2',
    lang: 'csharp',
    difficulty: 'hard',
    title: 'Concurrent Rate Limiter Gate',
    code: `public async Task<T> RunAsync<T>(Func<Task<T>> work, CancellationToken ct)\n{\n  await _gate.WaitAsync(ct);\n  try { return await work(); }\n  finally { _gate.Release(); }\n}`,
  },

  // ================= SQL =================
  {
    id: 'sql2-e-1',
    lang: 'sql',
    difficulty: 'easy',
    title: 'Count Active Users By Role',
    code: `SELECT role, COUNT(*) AS total\nFROM users\nWHERE active = true\nGROUP BY role\nORDER BY total DESC;`,
  },
  {
    id: 'sql2-e-2',
    lang: 'sql',
    difficulty: 'easy',
    title: 'Find Unassigned Tickets',
    code: `SELECT id, title\nFROM tickets\nWHERE assignee_id IS NULL\nORDER BY created_at ASC;`,
  },
  {
    id: 'sql2-h-1',
    lang: 'sql',
    difficulty: 'hard',
    title: 'Recursive Org Hierarchy CTE',
    code: `WITH RECURSIVE tree AS (\n  SELECT id, name, manager_id, 0 AS depth\n  FROM employees\n  WHERE manager_id IS NULL\n  UNION ALL\n  SELECT e.id, e.name, e.manager_id, t.depth + 1\n  FROM employees e\n  JOIN tree t ON e.manager_id = t.id\n)\nSELECT id, name, depth FROM tree ORDER BY depth, name;`,
  },
  {
    id: 'sql2-h-2',
    lang: 'sql',
    difficulty: 'hard',
    title: 'Detect Consecutive Login Streaks',
    code: `WITH days AS (\n  SELECT DISTINCT user_id, login_date::date AS d FROM logins\n),\ngrouped AS (\n  SELECT user_id, d,\n    d - (ROW_NUMBER() OVER (PARTITION BY user_id ORDER BY d))::int AS grp\n  FROM days\n)\nSELECT user_id, COUNT(*) AS streak_days\nFROM grouped\nGROUP BY user_id, grp\nHAVING COUNT(*) >= 3;`,
  },

  // ================= RUST =================
  {
    id: 'rs2-e-1',
    lang: 'rust',
    difficulty: 'easy',
    title: 'Even Numbers Collector',
    code: `fn evens(nums: &[i32]) -> Vec<i32> {\n    nums.iter().copied().filter(|n| n % 2 == 0).collect()\n}`,
  },
  {
    id: 'rs2-e-2',
    lang: 'rust',
    difficulty: 'easy',
    title: 'Default Option Fallback',
    code: `fn port_or_default(raw: Option<&str>) -> u16 {\n    raw.and_then(|s| s.parse().ok()).unwrap_or(8080)\n}`,
  },
  {
    id: 'rs2-h-1',
    lang: 'rust',
    difficulty: 'hard',
    title: 'Custom Iterator Fibonacci',
    code: `struct Fib { a: u64, b: u64 }\n\nimpl Iterator for Fib {\n    type Item = u64;\n    fn next(&mut self) -> Option<Self::Item> {\n        let cur = self.a;\n        let nxt = self.a.checked_add(self.b)?;\n        self.a = self.b;\n        self.b = nxt;\n        Some(cur)\n    }\n}`,
  },
  {
    id: 'rs2-h-2',
    lang: 'rust',
    difficulty: 'hard',
    title: 'Zero-Copy Split Key Value',
    code: `fn parse_header<'a>(line: &'a str) -> Option<(&'a str, &'a str)> {\n    let (k, v) = line.split_once(':')?;\n    Some((k.trim(), v.trim()))\n}`,
  },
];
