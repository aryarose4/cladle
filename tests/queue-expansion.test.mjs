import assert from 'assert';
import { puzzleCatalog, puzzleModes, queueCladeLabels, queueSplitEvidence } from '../puzzle-modes.mjs';
import { releaseQueue } from '../release-queue.mjs';
import { queueSpecies } from '../queue-species.mjs';
import { leafIds, cladeKey } from '../tree.mjs';

const standard = puzzleModes.standard.deck.filter(p => p.id.startsWith('queue-'));
const expert = puzzleModes.expert.deck.filter(p => p.id.startsWith('queue-'));
assert.strictEqual(standard.length, 49);
assert.strictEqual(expert.length, 60);

const additions = [...standard, ...expert];
const addedIds = new Set(additions.map(p => p.id));
const previous = puzzleCatalog.filter(p => !addedIds.has(p.id));
const rosters = new Map(previous.map(p => [p.species.map(s => s.id).sort().join(','), p.id]));

for (const puzzle of additions) {
  const roster = puzzle.species.map(s => s.id).sort();
  const signature = roster.join(',');
  assert(roster.length >= 6 && roster.length <= 12, puzzle.id);
  assert.strictEqual(new Set(roster).size, roster.length, puzzle.id);
  assert.strictEqual(new Set(puzzle.species.map(s => s.common)).size, roster.length, puzzle.id);
  assert.strictEqual(new Set(puzzle.species.map(s => s.scientific)).size, roster.length, puzzle.id);
  assert.deepStrictEqual(leafIds(puzzle.answer).sort(), roster, puzzle.id);
  assert(!rosters.has(signature), puzzle.id + ' duplicates ' + rosters.get(signature));
  rosters.set(signature, puzzle.id);
  assert(puzzle.explanation.length > 80 && puzzle.theme, puzzle.id);

  const nodes = new Set();
  function visit(tree) {
    if (!Array.isArray(tree)) return;
    nodes.add(cladeKey(tree));
    tree.forEach(visit);
  }
  visit(puzzle.answer);
  const remaining = new Set(nodes);
  for (const { members, source } of queueSplitEvidence[puzzle.id]) {
    assert(remaining.delete(JSON.stringify(members.slice().sort())), puzzle.id + ' invalid or repeated split evidence');
    assert(source.label && /^https:\/\//.test(source.url), puzzle.id);
  }
  assert.strictEqual(remaining.size, 0, puzzle.id + ' missing split evidence');

  const names = new Set();
  assert(queueCladeLabels[puzzle.id].length > 0, puzzle.id);
  for (const { name, members } of queueCladeLabels[puzzle.id]) {
    assert(name && !names.has(name), puzzle.id + ' repeated label ' + name);
    names.add(name);
    assert(nodes.delete(JSON.stringify(members.slice().sort())), puzzle.id + ' invalid label ' + name);
  }
}

const newSpecies = [...new Set(additions.flatMap(p => p.species.filter(s => s.id.startsWith('q-')).map(s => s.id)))].sort();
assert.deepStrictEqual(newSpecies, queueSpecies.map(s => s.id).sort());
for (const [mode, deck] of Object.entries(puzzleModes)) {
  assert(deck.deck.length >= 90, mode);
  const dates = releaseQueue.filter(row => row[mode]).map(row => row.date);
  assert.strictEqual(dates.length, deck.deck.length, mode);
  assert(dates.every((date, index) => index === 0 || Date.parse(date) - Date.parse(dates[index - 1]) === 86400000), mode + ' release gap');
  const practiceIds = new Set(deck.practice.map(p => p.id));
  assert(deck.deck.every(p => practiceIds.has(p.id)), mode + ' missing practice round');
}
console.log('Queue expansion: 109 reviewed rounds, 50 new species, complete split sources and practice coverage passed.');
