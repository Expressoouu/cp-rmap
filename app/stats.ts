export const ymd = (d: Date) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;

export const level = (c: number) => (c === 0 ? "" : c === 1 ? "l1" : c <= 3 ? "l2" : c <= 5 ? "l3" : "l4");

/** Last 53 weeks ending today; columns are weeks starting Sunday (GitHub layout). */
export function heatmap(dates: string[], today: Date) {
  const counts: Record<string, number> = {};
  for (const d of dates) counts[d] = (counts[d] ?? 0) + 1;
  const end = new Date(today.getFullYear(), today.getMonth(), today.getDate());
  const d = new Date(end);
  d.setDate(d.getDate() - 52 * 7 - end.getDay());
  const cells: { date: string; count: number }[] = [];
  for (; d <= end; d.setDate(d.getDate() + 1)) cells.push({ date: ymd(d), count: counts[ymd(d)] ?? 0 });
  return { cells, yearTotal: cells.reduce((s, c) => s + c.count, 0) };
}

export function streaks(dates: string[], today: Date) {
  const days = new Set(dates);
  const d = new Date(today.getFullYear(), today.getMonth(), today.getDate());
  if (!days.has(ymd(d))) d.setDate(d.getDate() - 1); // nothing solved yet today doesn't break the streak
  let current = 0;
  for (; days.has(ymd(d)); d.setDate(d.getDate() - 1)) current++;

  let best = 0, run = 0, prev: Date | null = null;
  for (const k of [...days].sort()) {
    const cur = new Date(k + "T00:00:00");
    run = prev && Math.round((+cur - +prev) / 864e5) === 1 ? run + 1 : 1; // round: DST days are 23/25h
    best = Math.max(best, run);
    prev = cur;
  }
  return { current, best };
}
