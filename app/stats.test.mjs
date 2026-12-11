// run: node --test app/
import { test } from "node:test";
import assert from "node:assert/strict";
import { heatmap, streaks, level } from "./stats.ts";

const today = new Date(2026, 11, 11); // Fri 2026-12-11

test("heatmap spans 53 weeks, starts on Sunday, ends today", () => {
  const { cells, yearTotal } = heatmap(["2026-12-11", "2026-12-11", "2026-12-10", "2020-01-01"], today);
  assert.equal(new Date(cells[0].date + "T00:00:00").getDay(), 0);
  assert.equal(cells.at(-1).date, "2026-12-11");
  assert.equal(cells.length, 52 * 7 + 6);
  assert.equal(cells.at(-1).count, 2);
  assert.equal(yearTotal, 3); // 2020 is outside the window
});

test("streaks", () => {
  // across a DST change (Mar 8 2026 in US) and a gap
  const d = ["2026-03-07", "2026-03-08", "2026-03-09", "2026-12-09", "2026-12-10"];
  assert.deepEqual(streaks(d, today), { current: 2, best: 3 }); // today not solved yet: still 2
  assert.deepEqual(streaks([...d, "2026-12-11"], today), { current: 3, best: 3 });
  assert.deepEqual(streaks(["2026-12-08"], today), { current: 0, best: 1 });
  assert.deepEqual(streaks([], today), { current: 0, best: 0 });
});

test("levels", () => assert.deepEqual([0, 1, 3, 5, 9].map(level), ["", "l1", "l2", "l3", "l4"]));
