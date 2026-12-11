"use client";

import { useEffect, useState } from "react";
import { ROADMAP, link, type Topic } from "./roadmap";
import { heatmap, level, streaks, ymd } from "./stats";

const KEY = "cp-rmap-v1"; // same key as the old static page, so existing progress carries over
type Done = Record<string, string>; // ref -> "YYYY-MM-DD" solve date (drives the heatmap)

const ALL_REFS = [...new Set(ROADMAP.flatMap((s) => s.topics.flatMap(topicRefs)))];
function topicRefs(t: Topic) {
  return t.patterns.flatMap(([, ps]) => ps.map(([, ref]) => ref));
}
const topicId = (si: number, ti: number) => `topic-${si + 1}-${ti + 1}`;

export default function Tracker() {
  const [done, setDone] = useState<Done>({});
  const [today, setToday] = useState<Date | null>(null); // set after mount: no Date during prerender
  const [q, setQ] = useState("");
  const [hideDone, setHideDone] = useState(false);
  const [navOpen, setNavOpen] = useState(false);
  const [dark, setDark] = useState(false);

  useEffect(() => {
    try {
      setDone(JSON.parse(localStorage.getItem(KEY) ?? "{}").done ?? {});
    } catch {} // corrupt storage: start fresh rather than crash
    setToday(new Date());
    setDark(document.documentElement.dataset.theme === "dark");
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setNavOpen(false);
    document.addEventListener("keydown", esc);
    return () => document.removeEventListener("keydown", esc);
  }, []);

  useEffect(() => {
    document.body.classList.toggle("nav-open", navOpen);
  }, [navOpen]);

  function toggle(ref: string, on: boolean) {
    const next = { ...done };
    if (on) next[ref] = ymd(new Date());
    else delete next[ref];
    setDone(next);
    localStorage.setItem(KEY, JSON.stringify({ done: next }));
  }

  function toggleTheme() {
    const t = dark ? "light" : "dark";
    document.documentElement.dataset.theme = t;
    try {
      localStorage.setItem("theme", t);
    } catch {}
    setDark(!dark);
  }

  function jumpTo(id: string) {
    (document.getElementById(id) as HTMLDetailsElement | null)?.setAttribute("open", "");
    setNavOpen(false);
  }

  const dates = ALL_REFS.flatMap((r) => (done[r] ? [done[r]] : []));
  const solved = dates.length;
  const heat = today && heatmap(dates, today);
  const streak = today && streaks(dates, today);
  const query = q.trim().toLowerCase();
  const visible = (name: string, pattern: string, topic: string, ref: string) =>
    !(hideDone && done[ref]) && (!query || `${name} ${pattern} ${topic}`.toLowerCase().includes(query));
  const solvedOf = (refs: string[]) => refs.filter((r) => done[r]).length;

  return (
    <>
      <header className="top">
        <button className="icon" id="menu" aria-label="Toggle navigation" aria-expanded={navOpen} onClick={() => setNavOpen(!navOpen)}>
          ☰
        </button>
        <a className="brand" href="#">
          CP Roadmap
        </a>
        <button className="icon" aria-label="Toggle theme" onClick={toggleTheme}>
          {dark ? "☀" : "☾"}
        </button>
      </header>

      <div className="layout">
        <nav id="nav" aria-label="Topics">
          {ROADMAP.map((sec, si) => {
            const refs = sec.topics.flatMap(topicRefs);
            return (
              <details key={sec.section} open={si === 0 || undefined}>
                <summary>
                  <span>
                    {si + 1}. {sec.section}
                  </span>
                  <span className="c muted">
                    {solvedOf(refs)}/{refs.length}
                  </span>
                </summary>
                <ul>
                  {sec.topics.map((t, ti) => {
                    const tr = topicRefs(t);
                    const n = solvedOf(tr);
                    return (
                      <li key={t.name}>
                        <a href={`#${topicId(si, ti)}`} className={n === tr.length ? "complete" : ""} onClick={() => jumpTo(topicId(si, ti))}>
                          <span className="n">{ti + 1}</span>
                          <span className="t">
                            {t.name} {t.level && <span className="dot" title="Master-level topic" />}
                          </span>
                          <span className="c">{n === tr.length ? "✓" : `${n}/${tr.length}`}</span>
                        </a>
                      </li>
                    );
                  })}
                </ul>
              </details>
            );
          })}
        </nav>
        <div className="scrim" onClick={() => setNavOpen(false)} />

        <main>
          <h1>CM → Master</h1>
          <p className="lede">
            Topics, patterns, problems. <span className="label master">Master</span> marks 2100+ material.
          </p>

          <section className="card" aria-label="Progress">
            <div className="stats">
              <Stat value={`${solved}/${ALL_REFS.length}`} label="solved" />
              <Stat value={`${Math.round((100 * solved) / ALL_REFS.length)}%`} label="of roadmap" />
              <Stat value={heat?.yearTotal ?? 0} label="last year" />
              <Stat value={streak?.current ?? 0} label="day streak" />
              <Stat value={streak?.best ?? 0} label="best streak" />
            </div>
            <div className="heat-wrap">
              <div className="heat" role="img" aria-label="Problems solved per day over the last year">
                {heat?.cells.map((c) => (
                  <div key={c.date} className={level(c.count)} title={`${c.count} solved on ${c.date}`} />
                ))}
              </div>
            </div>
            <div className="legend">
              Less <span className="sq" />
              {["l1", "l2", "l3", "l4"].map((l) => (
                <span key={l} className={`sq ${l}`} />
              ))}{" "}
              More
            </div>
          </section>

          <div className="toolbar">
            <input type="search" placeholder="Filter problems, patterns, topics…" aria-label="Filter" value={q} onChange={(e) => setQ(e.target.value)} />
            <label>
              <input type="checkbox" checked={hideDone} onChange={(e) => setHideDone(e.target.checked)} /> Hide solved
            </label>
          </div>

          {ROADMAP.map((sec, si) => (
            <div key={sec.section}>
              <h2 className="section">
                <span>
                  {si + 1}. {sec.section}
                </span>
                <span className="count">
                  {solvedOf(sec.topics.flatMap(topicRefs))}/{sec.topics.flatMap(topicRefs).length}
                </span>
              </h2>
              {sec.topics.map((t, ti) => {
                const refs = topicRefs(t);
                const pats = t.patterns
                  .map(([p, ps]) => [p, ps.filter(([n, r]) => visible(n, p, t.name, r))] as const)
                  .filter(([, ps]) => ps.length);
                if (!pats.length) return null;
                const n = solvedOf(refs);
                return (
                  <details key={t.name} id={topicId(si, ti)} className="chapter" open={query ? true : undefined}>
                    <summary>
                      <span className="t">
                        {si + 1}.{ti + 1} {t.name} {t.level && <span className="label master">Master</span>}
                      </span>
                      <span className="count">
                        {n}/{refs.length}
                      </span>
                    </summary>
                    <div className="bar">
                      <i style={{ width: `${(100 * n) / refs.length}%` }} />
                    </div>
                    {t.note && <p className="note">Library: {t.note}</p>}
                    {pats.map(([p, ps]) => (
                      <div className="pat" key={p}>
                        <h4>{p}</h4>
                        <ol>
                          {ps.map(([name, ref]) => {
                            const [src, url] = link(ref);
                            return (
                              <li key={ref} className={done[ref] ? "done" : ""}>
                                <input type="checkbox" aria-label={`Solved ${name}`} checked={!!done[ref]} onChange={(e) => toggle(ref, e.target.checked)} />
                                <a href={url} target="_blank" rel="noopener">
                                  {name}
                                </a>
                                <span className="label">{src}</span>
                              </li>
                            );
                          })}
                        </ol>
                      </div>
                    ))}
                  </details>
                );
              })}
            </div>
          ))}
        </main>
      </div>
    </>
  );
}

function Stat({ value, label }: { value: string | number; label: string }) {
  return (
    <div>
      <b>{value}</b>
      <span>{label}</span>
    </div>
  );
}
