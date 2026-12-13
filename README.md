# MechaTech

An immersive, 60 FPS software engineering mini-game arcade and timed code typing studio built with zero dependencies (pure HTML, ES Modules, and Vanilla CSS).

**Live App:** [Play MechaTech](https://mechatech-5bg.pages.dev)

## Features & Highlights

- **13 Mini-Games (Easy, Medium & Hard)** filterable across tracks (**All 13 Games**, **Frontend**, **Backend**, **Hacking & AI**, **Core & GK**):
  1. **Code Type Sprint** — Timed code typing (`30s`, `60s`, or `Snippet Race`) with live WPM, Accuracy %, Mistakes, auto-indent, mobile quick-symbol dock, and a WPM sparkline chart.
  2. **Cyber Breach** — Ethical hacking & AppSec (SQLi, XSS, SSRF, JWT exploits, timing attacks, memory safety).
  3. **AI & ML Forge** — Transformers, RAG, embeddings, quantization, LoRA, KV cache & prompt security.
  4. **CS General Knowledge** — OS kernels, Linux permissions, TCP/QUIC, Git internals, CPU cache lines & binary.
  5. **Bug Hunter** — Inspect real code snippets and tap the exact broken line.
  6. **CSS Layout Lab** — Visual frontend arena with live rendered Flexbox, Grid, Subgrid & cascade previews.
  7. **API & HTTP Reflex** — REST status codes, idempotency, caching, CORS & auth headers.
  8. **Trace Output** — Mentally execute tricky code snippets and predict the exact runtime result across 13 languages.
  9. **Regex Lab** — Multi-select pattern matching for validation, boundaries & lookaheads.
  10. **System Design Triage** — On-call incident diagnosis covering N+1 queries, DB indexing, queues, cache stampedes & Core Web Vitals.
  11. **Big-O Radar** — Classify algorithm, SQL query plan, C memory & React rendering complexity.
  12. **Syntax Scramble** — Reorder shuffled code blocks in execution order (with subtle decoys on Hard).
  13. **Code Fill Blitz** — Complete missing syntax, keywords, operators & standard library idioms.
- **13 Programming Languages** with brand SVG logos, multi-select filtering, solo mode, and quick stack presets (`All 13`, `Frontend`, `Backend`, `Full-Stack`, `Systems`):
  - **Frontend**: JavaScript, TypeScript, HTML, CSS, React (JSX)
  - **Backend & Systems**: Python, C, C++, Go, Java, C#, SQL, Rust
- **12 Iconic Dark Editor Themes**: Default Dark, Legacy Dark, Catppuccin, Dracula, Everforest, Gruvbox Material, Monokai, Nord, One Dark Pro, Tokyo Night, Solarized Dark, and Vesper — complete with syntax tokens and theme-tinted animated ambient backdrops.
- **Global Timer Mode & Progression**: Toggle **Timer ON / OFF** and choose **Auto** or custom countdowns (`10s`, `15s`, `20s`, `30s`, `45s`, `60s`, `90s`) in any game, with persistent session scores, win streaks, personal bests (`localStorage`), Web Audio sound effects, and Canvas 2D particle feedback.

## Mobile & Phone Compatibility

- **Responsive Phone Layouts**: Tailored for mobile screens (`360px–430px` viewports and narrow breakpoints), with notch/home-indicator `env(safe-area-inset-*)` padding, touch-friendly tap targets (`touch-action: manipulation`), and a quick-symbol key dock in **Code Type Sprint**.
- **Virtual-Keyboard Viewport Stability**: Uses `interactive-widget=overlays-content`, a width-locked `--stable-vh` viewport height variable, `16px` input/textarea/select sizing to prevent iOS Safari auto-zoom, and focus/scroll restoration so the screen does not jump when the mobile keyboard opens or closes.

## Tech Stack

- **Frontend**: Vanilla HTML5, CSS3, JavaScript (ES Modules) — zero frameworks or build dependencies
- **Audio & Graphics**: Web Audio API synthesizer (`js/sound.js`) and 60 FPS Canvas 2D ambient & particle effects (`js/fx.js`)
- **Hosting**: Cloudflare Pages (`https://mechatech-5bg.pages.dev`)

## Run Locally

Serve the repository with any static HTTP server (ES Modules require HTTP/HTTPS rather than `file://`):

```bash
npx serve .
# or
python3 -m http.server 8000
```

Then open `http://localhost:8000` (or the port shown by `serve`) in your browser.