import assert from 'assert';
import { cladeKey } from '../tree.mjs';
import { puzzles } from '../puzzles.mjs';
import { deepTimePuzzles } from '../deep-time.mjs';
import { cladeLabels as labels } from '../clade-labels.mjs';
const deck = [...puzzles, ...deepTimePuzzles];
assert.deepStrictEqual(Object.keys(labels).sort(), deck.map(puzzle => puzzle.id).sort());

for (const puzzle of deck) {
  const nodes = new Set();
  function visit(tree) {
    if (!Array.isArray(tree)) return;
    nodes.add(cladeKey(tree));
    tree.forEach(visit);
  }
  visit(puzzle.answer);
  const names = new Set();
  assert(labels[puzzle.id].length > 0, puzzle.id);
  for (const { name, members } of labels[puzzle.id]) {
    const key = JSON.stringify(members.slice().sort());
    assert(nodes.delete(key), `${puzzle.id} has a label on a missing or repeated node for ${name}`);
    assert(name && !names.has(name), `${puzzle.id} has a missing or repeated name`);
    names.add(name);
  }
}

console.log('Clade label tests passed');
