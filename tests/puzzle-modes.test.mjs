import assert from 'assert';
import { dailyPuzzle, puzzleCatalog, puzzleModes } from '../puzzle-modes.mjs';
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
  assert(ids.length >= 6 && ids.length <= 10);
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
  assert.deepStrictEqual(mode.practice.map(puzzle => puzzle.id).sort(),
    mode.deck.map(puzzle => puzzle.id).sort());
  const oneCycle = mode.deck.map((_, day) => dailyPuzzle(name, day));
  assert.deepStrictEqual(oneCycle, mode.deck);
  assert.strictEqual(dailyPuzzle(name, -1), mode.deck[mode.deck.length - 1]);
  assert.strictEqual(dailyPuzzle(name, mode.deck.length), mode.deck[0]);
}

console.log('Puzzle mode tests passed');
