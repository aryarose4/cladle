import assert from 'node:assert/strict';
import { puzzleCatalog } from '../puzzle-modes.mjs';
import { releaseQueue } from '../release-queue.mjs';
import { profile, shared } from '../queue-variety.mjs';

// Include the last two published dates in the comparison at the boundary.
const profiles = new Map(puzzleCatalog.map(p => [p.id, profile(p)]));
const start = releaseQueue.findIndex(row => row.date === '2026-12-26');
assert(start >= 2);
for (const mode of ['standard', 'expert']) {
  const empty = { species: new Set(), groups: new Set() };
  const rounds = releaseQueue.map(row => row[mode] ? profiles.get(row[mode]) : empty);
  const appearances = new Map();
  for (let i = start; i < rounds.length; i++) {
    const current = rounds[i];
    const label = mode + ' ' + releaseQueue[i].date;
    assert.equal(shared(current.groups, rounds[i - 1].groups), 0, label + ' repeats a group');
    assert.equal(shared(current.groups, rounds[i - 2].groups), 0, label + ' repeats a group after two days');
    assert.equal(shared(current.species, rounds[i - 2].species), 0, label + ' repeats a species after two days');
    for (const name of current.species) appearances.set(name, (appearances.get(name) || 0) + 1);
  }
  assert(appearances.size >= (mode === 'standard' ? 250 : 320), mode + ' species coverage');
  assert(Math.max(...appearances.values()) <= Math.ceil((rounds.length - start) / 6), mode + ' overuses one species');
}
for (const { date, standard, expert } of releaseQueue.slice(start)) {
  if (!standard || !expert) continue;
  assert.equal(shared(profiles.get(standard).species, profiles.get(expert).species), 0, date + ' repeats across modes');
}
