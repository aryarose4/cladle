import assert from 'assert';
import { puzzles } from '../puzzles.mjs';
import { deepTimePuzzles } from '../deep-time.mjs';
import { dailyPuzzle, puzzleModes } from '../puzzle-modes.mjs';

const all = [...puzzles, ...deepTimePuzzles];
const { standard, expert } = puzzleModes;
const standardIds = standard.deck.map(puzzle => puzzle.id);
const expertIds = expert.deck.map(puzzle => puzzle.id);

assert.deepStrictEqual([...standardIds, ...expertIds].sort(), all.map(puzzle => puzzle.id).sort());
assert.strictEqual(new Set([...standardIds, ...expertIds]).size, all.length);
assert(standardIds.includes('dt-mammal-elephant-relatives'));
assert(standardIds.includes('sf-theropods'));
for (const id of ['great-apes', 'wild-cats', 'narrow-crocodilians', 'narrow-cereal-grasses',
  'dt-dino-tyrannosauroids', 'dt-dino-ceratopsians', 'dt-mammal-ground-sloths',
  'narrow-bird-branches', 'narrow-falcons-and-parrots', 'xb-waterfowl', 'xb-shorebirds']) assert(expertIds.includes(id), id);

for (const [name, mode] of Object.entries(puzzleModes)) {
  assert(mode.deck.some(puzzle => puzzle.species.some(entry => entry.extinct)));
  const oneCycle = mode.deck.map((_, day) => dailyPuzzle(name, day));
  assert.deepStrictEqual(oneCycle, mode.deck);
  assert.strictEqual(dailyPuzzle(name, -1), mode.deck[mode.deck.length - 1]);
  assert.strictEqual(dailyPuzzle(name, mode.deck.length), mode.deck[0]);
}

console.log('Puzzle mode tests passed');
