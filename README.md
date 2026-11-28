# MechaTech

A fast, 60 FPS software engineering mini-game arcade and timed code typing studio built with zero dependencies (pure HTML, ES Modules, and Vanilla CSS).

## Mini-Games

Every game supports **Easy**, **Medium**, and **Hard** difficulty modes as well as **single or multi-language selection** across **JavaScript, TypeScript, Python, Go, Rust, and C++**:

1. **Code Type Sprint** — Timed code typing (`30s`, `60s`, or `Snippet Race`) with real-time **WPM**, **Accuracy %**, **Mistakes**, smooth 60 FPS caret tracking, mobile quick-symbol dock (`{ } ( ) [ ] ; => !=`), auto-indent toggle, and a post-run WPM pace chart.
2. **Bug Hunter** — Inspect real code snippets and tap the exact line containing the bug.
3. **Trace Output** — Mentally execute tricky runtime snippets and predict the exact output.
4. **Big-O Radar** — Classify time and space complexity across algorithms and data structures.
5. **Syntax Scramble** — Rebuild shuffled functions in the right execution order (Hard mode adds decoy lines to leave out).
6. **Code Fill Blitz** — Complete missing keywords, operators, and standard library idioms under pressure.

## Local Development

No build step required. Serve the project root with any static HTTP server:

```bash
npx serve .
# or
python3 -m http.server 8000
```
