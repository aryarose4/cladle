import assert from 'assert';
import {untangleCards} from '../untangle.mjs';
import {layoutOverlaps} from '../board-geometry.mjs';
const points = order => new Map(order.map((id, i) => [id, {x: i * 3, y: 100 + i * 30}]));
const forest = [[['a', 'b'], ['c', 'd']], ['e', 'f']];
const original = points(['a', 'b', 'c', 'd', 'e', 'f']);
assert.deepStrictEqual(untangleCards(forest, original, 20, 10), original);
const tangled = points(['a', 'e', 'c', 'f', 'b', 'd']);
const snapshot = JSON.stringify(Array.from(tangled));
const treeSnapshot = JSON.stringify(forest);
const result = untangleCards(forest, tangled, 20, 10);
const order = Array.from(result.keys());
for (const group of [['a','b'], ['c','d'], ['a','b','c','d'], ['e','f']]) {
  const indices = group.map(id => order.indexOf(id));
  assert.strictEqual(Math.max(...indices) - Math.min(...indices), group.length - 1);
}
assert.strictEqual(JSON.stringify(Array.from(tangled)), snapshot);
assert.strictEqual(JSON.stringify(forest), treeSnapshot);
let previous = -Infinity;
for (const [id, p] of result) {
  assert.strictEqual(p.x, tangled.get(id).x);
  assert(p.y >= 10 && p.y - previous >= 20 - 1e-9);
  previous = p.y;
}
assert.deepStrictEqual(untangleCards(forest, result, 20, 10), result);
// Check the global inversion minimum against all binary orientations/root orders.
function options(tree) {
  if (typeof tree === 'string') return [[tree]];
  const out = [];
  for (const a of options(tree[0])) for (const b of options(tree[1])) out.push(a.concat(b), b.concat(a));
  return out;
}
const ranks = new Map(Array.from(tangled.keys()).map((id, i) => [id, i]));
const inversions = sequence => sequence.reduce((sum, id, i) => sum + sequence.slice(i + 1).filter(other => ranks.get(id) > ranks.get(other)).length, 0);
const candidates = [];
for (const a of options(forest[0])) for (const b of options(forest[1])) candidates.push(a.concat(b), b.concat(a));
assert.strictEqual(inversions(order), Math.min(...candidates.map(inversions)));
const compact = new Map([['a', {x: 8, y: 0}], ['b', {x: 9, y: 2}]]);
assert.deepStrictEqual(Array.from(untangleCards([['a','b']], compact, 10, -100).values()).map(p => p.y), [-4, 6]);
assert.deepStrictEqual(Array.from(untangleCards([['a','b']], compact, 10, 5).values()).map(p => p.y), [5, 15]);
assert.deepStrictEqual(untangleCards([], new Map(), 20, 0), new Map());
const bottomEdge = new Map([['a', { x: 100, y: 851 }], ['b', { x: 100, y: 853 }]]);
assert.deepStrictEqual(Array.from(untangleCards([['a', 'b']], bottomEdge, 30, 0, 860).values())
  .map(point => point.y), [830, 860]);

const branchPoints = order => new Map(order.map((id, i) => [id, { x: 100, y: 20 + i * 24 }]));
assert(layoutOverlaps(forest, branchPoints(['a', 'e', 'c', 'f', 'b', 'd']), 18, 18, 12));
assert(!layoutOverlaps(forest, branchPoints(['a', 'b', 'c', 'd', 'e', 'f']), 18, 18, 12));
const behindCard = new Map([
  ['a', { x: 100, y: 20 }],
  ['b', { x: 25, y: 44 }],
  ['c', { x: 200, y: 68 }],
  ['d', { x: 60, y: 68 }],
]);
assert(!layoutOverlaps([['a', ['b', 'c']], 'd'], behindCard, 18, 18, 12));
behindCard.set('e', { x: 60, y: 108 });
assert(layoutOverlaps([['a', ['b', 'c']], ['d', 'e']], behindCard, 18, 18, 12));
console.log('Untangle layout tests passed');
