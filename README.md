# CP Roadmap

A checklist for going from Codeforces Candidate Master to Master. Each topic is split into the problem patterns that come up in contests, with practice problems from CSES, Codeforces, LeetCode, AtCoder and SPOJ.

- 87 topics and 442 problems. Topics tagged **Master** cover 2100+ material.
- Tick a problem when you solve it. Progress is saved in your browser's localStorage.
- A GitHub-style heatmap shows solves per day for the last year, plus current and best streaks.
- Search, hide solved problems, and light/dark theme.

## Run

```sh
npm install
npm run dev     # http://localhost:3000
npm run build   # static site in ./out
npm test        # heatmap and streak tests
```

The build is a static export, so `out/` can be hosted anywhere (Vercel, GitHub Pages, Netlify).

## Editing the roadmap

All topics and problems are in [`app/roadmap.ts`](app/roadmap.ts). A problem is `[name, ref]`, where `ref` is one of:

| ref | links to |
|---|---|
| `cses:1646` | CSES task 1646 |
| `cf:1201C` | Codeforces problem 1201C |
| `lc:two-sum` | LeetCode problem by slug |
| `ac:dp_a` | AtCoder DP contest task |
| full URL | that page |

Progress is keyed by `ref`. Reordering or adding topics keeps existing ticks, but changing a problem's `ref` resets its tick.
