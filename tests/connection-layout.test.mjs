import assert from 'assert';
import { layoutConflictCount } from '../board-geometry.mjs';
import { arrangeConnection } from '../connection-layout.mjs';

const dimensions = { cardWidth: 100, cardHeight: 60, branchWidth: 32 };
const pair = ['a', 'b'];
const clear = new Map([
  ['a', { x: 200, y: 100 }], ['b', { x: 230, y: 220 }], ['c', { x: 900, y: 900 }],
]);
const before = JSON.stringify(Array.from(clear));
const stacked = arrangeConnection(pair, clear, new Set(), dimensions);
assert.equal(stacked.get('a').x, stacked.get('b').x);
assert.equal(stacked.get('b').y, clear.get('b').y);
assert(!stacked.has('c'));
assert.equal(JSON.stringify(Array.from(clear)), before);
assert.deepStrictEqual(arrangeConnection(pair, clear, new Set(pair), dimensions),
  new Map(Array.from(clear).slice(0, 2)));

const crowded = new Map([
  ['a', { x: 200, y: 100 }], ['b', { x: 200, y: 110 }], ['c', { x: 900, y: 900 }],
]);
const repaired = arrangeConnection(pair, crowded, new Set(['a']), dimensions);
assert.deepStrictEqual(repaired.get('a'), crowded.get('a'));
assert(Math.abs(repaired.get('a').y - repaired.get('b').y) >= dimensions.cardHeight);
assert(Math.hypot(repaired.get('b').x - 200, repaired.get('b').y - 110) <= 56);
assert.deepStrictEqual(arrangeConnection(pair, crowded, new Set(['a']), dimensions), repaired);
const bounded = arrangeConnection(pair, crowded, new Set(), {
  ...dimensions, minX: 210, minY: 120, maxX: 250, maxY: 240,
});
for (const point of bounded.values()) {
  assert(point.x >= 210 && point.x <= 250 && point.y >= 120 && point.y <= 240);
}

const level = new Map([['a', { x: 300, y: 100 }], ['b', { x: 500, y: 100 }]]);
const nudged = arrangeConnection(pair, level, new Set(['a']), { ...dimensions, alignPair: false, anchor: 'a' });
assert.deepStrictEqual(nudged.get('a'), level.get('a'));
assert(Math.abs(nudged.get('b').y - 100) >= dimensions.cardHeight);

const screenshot = new Map(Object.entries({
  cheetah: [301, 62], gharial: [157, 189], frog: [140, 369], dolphin: [722, 299],
  anemone: [503, 47], butterfly: [669, 149], octopus: [257, 518], jelly: [637, 488], turtle: [452, 564],
}).map(([id, [x, y]]) => [id, { x: x + 500, y: y + 500 }]));
const tree = [[['gharial', 'frog'], 'cheetah'], 'dolphin'];
const outside = ['anemone', 'butterfly', 'octopus', 'jelly', 'turtle'];
const forest = [tree, ...outside];
const screenshotLayout = { cardWidth: 128, cardHeight: 136, branchWidth: 23, forest };
function countConflicts(changes) {
  const positions = new Map([...screenshot, ...changes]);
  const centers = new Map(Array.from(positions, ([id, { x, y }]) => [id, { x, y: y + 68 }]));
  return layoutConflictCount(forest, centers, 128, 136, 23);
}
assert(countConflicts([]) > 0);
const result = arrangeConnection(tree, screenshot, new Set(), screenshotLayout);
assert(result.get('dolphin').x < screenshot.get('dolphin').x);
assert(result.get('dolphin').y > screenshot.get('dolphin').y);
assert.equal(result.get('gharial').x, result.get('frog').x);
assert(outside.every(id => !result.has(id)));
assert.equal(countConflicts(result), 0);

const dropped = arrangeConnection(tree, screenshot, new Set(['dolphin']), {
  ...screenshotLayout, alignPair: false, anchor: 'dolphin',
});
assert.deepStrictEqual(dropped.get('dolphin'), screenshot.get('dolphin'));
assert.equal(countConflicts(dropped), 0);
console.log('connection layout tests passed');
