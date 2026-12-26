import { writeFile } from 'node:fs/promises';
import { releaseQueue } from './release-queue.mjs';
import { puzzleCatalog } from './puzzle-modes.mjs';
import { profile, shared } from './queue-variety.mjs';
import { pacificDate } from './daily-schedule.mjs';

// Keep empty mode slots fixed when one deck runs longer than the other.
const cutoff = process.argv[2] || pacificDate();
const start = releaseQueue.findIndex(row => row.date > cutoff);
if (!releaseQueue.some(row => row.date === cutoff) || start < 1) {
  throw new Error('Supply the last fixed date in the queue (YYYY-MM-DD).');
}
const modes = ['standard', 'expert'];
const ids = releaseQueue.flatMap(row => modes.map(mode => row[mode]));
const catalog = new Map(puzzleCatalog.map(p => [p.id, profile(p)]));
const empty = { species: new Set(), groups: new Set() };
const rounds = ids.map(id => id == null ? empty : catalog.get(id));
if (rounds.includes(undefined)) throw new Error('Unknown puzzle ID in release queue');

// Distance 0 compares the two modes on one date. Higher distances compare
// within a mode. Strongly prefer no repeat on consecutive days, then spread
// exact species over a week and avoid runs dominated by one topic.
const weights = [
  [1500, 25, 6], [5000, 2000, 55], [1500, 500, 8], [65, 16, 4],
  [30, 8, 1], [15, 4, 0], [8, 2, 0], [4, 1, 0],
];
// For three weeks, also penalize pairs sharing at least half the smaller
// roster, even across modes (e.g. two nearly identical grain puzzles).
const costs = rounds.map((a, i) => rounds.map((b, j) => {
  const species = shared(a.species, b.species);
  const groups = shared(a.groups, b.groups);
  const topic = a.dominant && a.dominant === b.dominant;
  const similar = species * 2 >= Math.min(a.species.size, b.species.size);
  // Spread rounds introducing the new species across the calendar.
  const bothNew = /^[ov]-/.test(ids[i]) && /^[ov]-/.test(ids[j]);
  return {
    daily: weights.map(([s, g, t], gap) => s * species + g * groups + (topic ? t : 0)
      + (bothNew ? Math.max(0, 5 - gap) ** 2 * 8 : 0)),
    similar: similar ? species * species : 0,
  };
}));

// Slots alternate between modes. Precompute each slot's neighbors so a swap
// only needs to rescore the two affected neighborhoods.
const slots = ids.map((_, i) => i);
const neighbors = slots.map(i => slots.flatMap(j => {
  const gap = Math.abs((i >> 1) - (j >> 1));
  if (i === j || gap > 21) return [];
  const daily = gap < weights.length && (!gap || i % 2 === j % 2);
  return [{ j, gap, daily }];
}));
function costAt(i) {
  let total = 0;
  for (const { j, gap, daily } of neighbors[i]) {
    const pair = costs[slots[i]][slots[j]];
    if (daily) total += pair.daily[gap];
    total += pair.similar * (22 - gap);
  }
  return total;
}

// Seeded simulated annealing allows temporary regressions to escape local
// minima. The pair between two swapped slots has the same cost either way.
let seed = 12345;
function random() {
  seed = (Math.imul(1664525, seed) + 1013904223) >>> 0;
  return seed / 2 ** 32;
}
const first = 2 * start;
const length = slots.length - first;
let best = slots.slice(), bestScore = 0, score = 0;
const steps = 500000;
for (let step = 0; step < steps; step++) {
  const i = first + Math.floor(random() * length);
  const j = first + (i % 2) + 2 * Math.floor(random() * length / 2);
  if (i === j || !ids[i] || !ids[j]) continue;
  const before = costAt(i) + costAt(j);
  [slots[i], slots[j]] = [slots[j], slots[i]];
  const delta = costAt(i) + costAt(j) - before;
  const temperature = 400 * Math.pow(0.001, step / steps);
  if (delta > 0 && random() >= Math.exp(-delta / temperature)) {
    [slots[i], slots[j]] = [slots[j], slots[i]];
  } else {
    score += delta;
    if (score < bestScore) {
      bestScore = score;
      best = slots.slice();
    }
  }
}
const rows = releaseQueue.map(({ date }, day) => ({
  date, standard: ids[best[day * 2]], expert: ids[best[day * 2 + 1]],
}));
for (const [index, mode] of modes.entries()) {
  for (const [label, order] of [['before', slots.map((_, i) => i)], ['after', best]]) {
    const at = day => rounds[order[day * 2 + index]];
    const repeats = (key, gap) => rows.slice(start).reduce((sum, _, i) => {
      const day = start + i;
      return day < gap ? sum : sum + shared(at(day)[key], at(day - gap)[key]);
    }, 0);
    console.log(mode, label, 'overlaps at gaps of 1, 2, 3 days',
      'species', [1, 2, 3].map(d => repeats('species', d)),
      'groups', [1, 2, 3].map(d => repeats('groups', d)));
  }
}
if (process.argv.includes('--write')) {
  if (cutoff < pacificDate()) throw new Error('Cannot reshuffle released puzzles');
  const lines = rows.map(row => {
    const fields = modes.filter(mode => row[mode]).map(mode => `${mode}: '${row[mode]}'`);
    return `  { date: '${row.date}', ${fields.join(', ')} },`;
  });
  const header = '// Pacific calendar dates. Keep released slots fixed when reordering future puzzles.';
  await writeFile('release-queue.mjs', [header, 'export const releaseQueue = [', ...lines, '];', ''].join('\n'));
}
