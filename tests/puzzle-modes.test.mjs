import assert from 'assert';
import { puzzleCatalog, puzzleModes } from '../puzzle-modes.mjs';
import { releaseQueue } from '../release-queue.mjs';
import { hardExpertPuzzles } from '../puzzles-hard-expert.mjs';
import { leafIds, topologyKey } from '../tree.mjs';

const all = puzzleCatalog;
const { standard, expert } = puzzleModes;
const standardIds = standard.deck.map(puzzle => puzzle.id);
const expertIds = expert.deck.map(puzzle => puzzle.id);
const expertPracticeIds = expert.practice.map(puzzle => puzzle.id);

assert.deepStrictEqual([...standardIds, ...expertPracticeIds].sort(), all.map(puzzle => puzzle.id).sort());
assert.strictEqual(new Set([...standardIds, ...expertPracticeIds]).size, all.length);
assert(standardIds.length >= 30 && expertIds.length >= 30);
const rosters = new Set();
for (const puzzle of all) {
  const ids = puzzle.species.map(entry => entry.id).sort();
  const roster = JSON.stringify(ids);
  assert(ids.length >= 8 && ids.length <= 12, puzzle.id);
  assert.equal(new Set(puzzle.species.map(s => s.scientific)).size, ids.length, puzzle.id);
  if (puzzle.previousAnswer) {
    // The original attempts must still describe the same relationships.
    const original = new Set(leafIds(puzzle.previousAnswer));
    function prune(tree) {
      if (typeof tree === 'string') return original.has(tree) ? tree : null;
      const children = tree.map(prune).filter(Boolean);
      return children.length === 2 ? children : children[0];
    }
    assert.equal(topologyKey(prune(puzzle.answer)), topologyKey(puzzle.previousAnswer), puzzle.id);
  }
  assert.deepStrictEqual(leafIds(puzzle.answer).sort(), ids, puzzle.id);
  assert(!rosters.has(roster), `Repeated roster in ${puzzle.id}`);
  rosters.add(roster);
}
assert(standardIds.includes('dt-mammal-elephant-relatives'));
assert(standardIds.includes('sf-theropods'));
for (const id of ['animal-body-plans', 'mammal-egg-laying', 'narrow-bird-branches',
  'narrow-falcons-and-parrots', 'wide-eggs-and-young', 'wide-eyes', 'wide-flight',
  'wide-seed-packaging', 'wide-swimmers', 'wide-tentacles']) assert(standardIds.includes(id), id);
for (const id of ['wild-cats', 'narrow-crocodilians',
  'dt-dino-tyrannosauroids', 'dt-dino-ceratopsians', 'dt-mammal-ground-sloths',
  'xb-waterfowl', 'xb-shorebirds']) assert(expertIds.includes(id), id);
assert(hardExpertPuzzles.length >= 10);
for (const { id } of hardExpertPuzzles) assert(expertIds.includes(id), id);
for (const id of ['great-apes', 'land-plant-lineages', 'narrow-cereal-grasses', 'narrow-nightshade-crops']) {
  assert(expertPracticeIds.includes(id) && !expertIds.includes(id), id);
}
assert.strictEqual(releaseQueue.find(row => row.date === '2026-12-14').expert, 'dt-dino-ceratopsians');

// These expanded rosters must keep the three bovids together, with sheep and
// goats sharing a more recent common ancestor than either does with cattle.
const bovids = ['cattle', ['mammal-sheep', 'mammal-goat']];
for (const id of ['whales-and-kin', 'exp-horse-hooves', 'larger-hooves-and-whales']) {
  const puzzle = all.find(round => round.id === id);
  function containsBovids(tree) {
    if (typeof tree === 'string') return false;
    return topologyKey(tree) === topologyKey(bovids) || tree.some(containsBovids);
  }
  assert(containsBovids(puzzle.answer), `${id} must keep Bovidae together`);
}

for (const [name, mode] of Object.entries(puzzleModes)) {
  assert(mode.deck.some(puzzle => puzzle.species.some(entry => entry.extinct)));
  assert.deepStrictEqual(releaseQueue.map(row => row[name]).filter(Boolean).sort(),
    mode.deck.map(puzzle => puzzle.id).sort());
  const mean = mode.deck.reduce((sum, puzzle) => sum + puzzle.species.length, 0) / mode.deck.length;
  assert(mean >= 8 && mean <= 10, `${name} mean is ${mean}`);
  assert.deepEqual([...new Set(mode.deck.map(p => p.species.length))].sort((a,b) => a-b), [8,9,10,11,12]);
}
assert(all.filter(puzzle => puzzle.species.length === 12).length >= 3);
assert.deepStrictEqual(releaseQueue.map(row => row.date), [...new Set(releaseQueue.map(row => row.date))].sort());

console.log('Puzzle mode tests passed');
