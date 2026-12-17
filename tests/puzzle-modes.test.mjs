import assert from 'assert';
import { puzzleCatalog, puzzleModes } from '../puzzle-modes.mjs';
import { releaseQueue } from '../release-queue.mjs';
import { hardExpertPuzzles } from '../puzzles-hard-expert.mjs';
import { leafIds } from '../tree.mjs';

const all = puzzleCatalog;
const { standard, expert } = puzzleModes;
const standardIds = standard.deck.map(puzzle => puzzle.id);
const expertIds = expert.deck.map(puzzle => puzzle.id);

assert.deepStrictEqual([...standardIds, ...expertIds].sort(), all.map(puzzle => puzzle.id).sort());
assert.strictEqual(new Set([...standardIds, ...expertIds]).size, all.length);
assert(standardIds.length >= 30 && expertIds.length >= 30);
const rosters = new Set();
for (const puzzle of all) {
  const ids = puzzle.species.map(entry => entry.id).sort();
  const roster = JSON.stringify(ids);
  assert(ids.length >= 6 && ids.length <= 12);
  assert.deepStrictEqual(leafIds(puzzle.answer).sort(), ids, puzzle.id);
  assert(!rosters.has(roster), `Repeated roster in ${puzzle.id}`);
  rosters.add(roster);
}
assert(standardIds.includes('dt-mammal-elephant-relatives'));
assert(standardIds.includes('sf-theropods'));
for (const id of ['animal-body-plans', 'mammal-egg-laying', 'narrow-bird-branches',
  'narrow-falcons-and-parrots', 'wide-eggs-and-young', 'wide-eyes', 'wide-flight',
  'wide-seed-packaging', 'wide-swimmers', 'wide-tentacles']) assert(standardIds.includes(id), id);
for (const id of ['great-apes', 'wild-cats', 'narrow-crocodilians', 'narrow-cereal-grasses',
  'dt-dino-tyrannosauroids', 'dt-dino-ceratopsians', 'dt-mammal-ground-sloths',
  'xb-waterfowl', 'xb-shorebirds']) assert(expertIds.includes(id), id);
assert(hardExpertPuzzles.length >= 10);
for (const { id } of hardExpertPuzzles) assert(expertIds.includes(id), id);

for (const [name, mode] of Object.entries(puzzleModes)) {
  assert(mode.deck.some(puzzle => puzzle.species.some(entry => entry.extinct)));
  assert.deepStrictEqual(releaseQueue.map(row => row[name]).filter(Boolean).sort(),
    mode.deck.map(puzzle => puzzle.id).sort());
  const mean = mode.deck.reduce((sum, puzzle) => sum + puzzle.species.length, 0) / mode.deck.length;
  assert(mean >= 8 && mean <= 10, `${name} mean is ${mean}`);
}
assert(all.filter(puzzle => puzzle.species.length === 12).length >= 3);
assert.deepStrictEqual(releaseQueue.map(row => row.date), [...new Set(releaseQueue.map(row => row.date))].sort());

console.log('Puzzle mode tests passed');
