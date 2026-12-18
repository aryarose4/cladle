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
const covered = new Map([...clear, ['c', { x: 160, y: 145 }]]);
assert.deepStrictEqual(arrangeConnection(pair, covered, new Set(['c']),
  { ...dimensions, forest: [pair, 'c'] }), stacked);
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
function countConflicts(changes, start = screenshot) {
  const positions = new Map([...start, ...changes]);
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
const dolphin = screenshot.get('dolphin');
const cleared = result.get('dolphin');
assert(Math.hypot(cleared.x - dolphin.x, cleared.y - dolphin.y) < 635);

const reflected = new Map(Array.from(screenshot, ([id, { x, y }]) => [id, { x, y: 2000 - y }]));
const above = arrangeConnection(tree, reflected, new Set(), screenshotLayout);
assert(above.get('dolphin').y < reflected.get('dolphin').y);
assert.equal(countConflicts(above, reflected), 0);

const dropped = arrangeConnection(tree, screenshot, new Set(['dolphin']), {
  ...screenshotLayout, alignPair: false, anchor: 'dolphin',
});
assert.deepStrictEqual(dropped.get('dolphin'), screenshot.get('dolphin'));
assert.equal(countConflicts(dropped), 0);
// Newly attached source must not pull an established nested target across board.
const nestedPair = ['spino', 'yuty'];
const nestedTree = [['allo', [nestedPair, 'gorgo']], 'daspleto'];
const nestedPoints = new Map(Object.entries({
  spino: [580, 511], yuty: [914, 790], allo: [746, 615],
  gorgo: [914, 966], daspleto: [529, 1030],
}).map(([id, [x, y]]) => [id, { x, y }]));
const nestedResult = arrangeConnection(nestedPair, nestedPoints, new Set(), {
  cardWidth: 128, cardHeight: 136, branchWidth: 23,
  component: nestedTree, forest: [nestedTree],
});
assert.deepStrictEqual(nestedResult.get('yuty'), { x: 922, y: 790 });
assert.deepStrictEqual(nestedResult.get('spino'), { x: 922, y: 511 });
for (const id of ['allo', 'gorgo', 'daspleto']) {
  assert.deepStrictEqual(nestedResult.get(id), nestedPoints.get(id));
}
assert.equal(layoutConflictCount([nestedTree], new Map(Array.from(nestedResult,
  ([id, point]) => [id, { x: point.x, y: point.y + 68 }])), 128, 136, 23), 0);

// A nested pair must make room locally instead of sending maize past tomato.
const cropPoints = new Map(Object.entries({
  rice: [851, 162], cabbage: [851, 415], tomato: [851, 858],
  maize: [278, 473], oat: [317, 36], wheat: [109, 220],
  sorghum: [83, 481], potato: [252, 695], barley: [536, 763],
}).map(([id, [x, y]]) => [id, { x: x / 1.445 + 500, y: y / 1.445 + 500 }]));
const cropPair = ['maize', 'rice'];
const cropTree = [cropPair, ['cabbage', 'tomato']];
const freeCrops = ['oat', 'wheat', 'sorghum', 'potato', 'barley'];
const cropForest = [cropTree, ...freeCrops];
function checkCropInsertion(manualIds, direction) {
  const start = new Map(Array.from(cropPoints, ([id, point]) =>
    [id, { x: point.x, y: direction === 1 ? point.y : 2400 - point.y }]));
  const changes = arrangeConnection(cropPair, start, manualIds, {
    cardWidth: 128, cardHeight: 136, branchWidth: 23,
    component: cropTree, forest: cropForest,
  });
  const placed = new Map([...start, ...changes]);
  const centers = new Map(Array.from(placed, ([id, point]) =>
    [id, { x: point.x, y: point.y + 68 }]));
  const label = direction === 1 ? 'maize/rice' : 'reflected maize/rice';
  assert.equal(layoutConflictCount(cropForest, centers, 128, 136, 23), 0, label);
  assert(Math.abs(placed.get('maize').x - placed.get('rice').x) < 1, label + ' shared lane');
  const left = start.get('rice').x - placed.get('rice').x;
  assert(left > 0 && left <= 24, label + ' small shift toward maize');
  assert(Math.abs(placed.get('rice').y - start.get('rice').y) <= 8, label + ' target row');
  const gap = direction * (placed.get('maize').y - placed.get('rice').y);
  assert(gap >= 136 && gap <= 160, label + ' adjacent source row');
  assert(direction * (placed.get('cabbage').y - start.get('cabbage').y) > 0,
    label + ' cabbage makes room');
  assert(direction * (placed.get('tomato').y - placed.get('cabbage').y) >= 136,
    label + ' cabbage stays before tomato');
  assert.deepStrictEqual(placed.get('tomato'), start.get('tomato'), label + ' tomato stays');
  for (const id of freeCrops) {
    assert.deepStrictEqual(placed.get(id), start.get(id), label + ' free ' + id);
  }
}
for (const direction of [1, -1]) {
  checkCropInsertion(new Set(), direction);
  checkCropInsertion(new Set(['maize']), direction);
}

// In a tighter stack the first push reaches a second card, then stops at
// the first sufficient gap. The new connection can reuse a hand-moved leaf.
const stackPair = ['source', 'target'];
const stackTree = [stackPair, [['a', 'b'], 'c']];
const stack = new Map([
  ['source', { x: 300, y: 500 }], ['target', { x: 700, y: 300 }],
  ['a', { x: 700, y: 500 }], ['b', { x: 700, y: 660 }], ['c', { x: 700, y: 1020 }],
]);
const inserted = arrangeConnection(stackPair, stack, new Set(['source']), {
  cardWidth: 128, cardHeight: 136, branchWidth: 23, component: stackTree, forest: [stackTree],
});
assert.equal(inserted.get('source').x, inserted.get('target').x);
assert(inserted.get('target').x >= 677);
assert.deepStrictEqual(['target', 'source', 'a', 'b', 'c'].map(id => inserted.get(id).y),
  [300, 442, 584, 726, 1020]);
assert.deepStrictEqual(inserted.get('c'), stack.get('c'));
assert.equal(layoutConflictCount([stackTree], new Map(Array.from(inserted,
  ([id, point]) => [id, { x: point.x, y: point.y + 68 }])), 128, 136, 23), 0);

// With no slack, the pair can fit beside a packed neighboring subtree.
const packedTree = [stackPair, [['a', 'b'], ['c', 'd']]];
const packed = new Map([
  ['source', { x: 300, y: 840 }], ['target', { x: 700, y: 300 }],
  ['a', { x: 700, y: 442 }], ['b', { x: 700, y: 584 }],
  ['c', { x: 700, y: 726 }], ['d', { x: 700, y: 868 }],
]);
const beside = arrangeConnection(stackPair, packed, new Set(), {
  cardWidth: 128, cardHeight: 136, branchWidth: 23, component: packedTree, forest: [packedTree],
});
for (const id of ['a', 'b', 'c', 'd']) assert.deepStrictEqual(beside.get(id), packed.get(id));
assert.equal(beside.get('source').x, beside.get('target').x);
assert(beside.get('source').x + 128 < packed.get('a').x);
assert(beside.get('source').y > beside.get('target').y);
assert.equal(layoutConflictCount([packedTree], new Map(Array.from(beside,
  ([id, point]) => [id, { x: point.x, y: point.y + 68 }])), 128, 136, 23), 0);

// Inserting barley at hand-placed wheat used to collapse the whole Food
// crops tree into one column. The deeper pair fits to the right of rice.
const grainPair = ['barley', 'wheat'];
const crops = [['cabbage', ['tomato', 'potato']], [[[[grainPair, 'rice'], 'sorghum'], 'oat'], 'maize']];
const grains = new Map(Object.entries({
  cabbage: [549, 20], tomato: [358, 171], potato: [358, 321.5], wheat: [549, 321.5],
  rice: [549, 472.3], sorghum: [154, 552], oat: [382, 630], maize: [549, 727], barley: [474, 878],
}).map(([id, [x, y]]) => [id, { x: 500 + x / 1.062, y: 500 + y / 1.062 }]));
for (const manual of [new Set(), new Set(['wheat']), new Set(grains.keys())]) {
  const placed = arrangeConnection(grainPair, grains, manual, {
    cardWidth: 128, cardHeight: 136, branchWidth: 23, component: crops, forest: [crops],
  });
  const wheat = placed.get('wheat');
  const barley = placed.get('barley');
  assert(wheat.x > placed.get('rice').x + 128 + 23);
  assert.equal(wheat.y, grains.get('wheat').y);
  assert.equal(wheat.x, barley.x);
  assert.equal(barley.y - wheat.y, 142);
  for (const [id, point] of grains) {
    if (!grainPair.includes(id)) assert.deepStrictEqual(placed.get(id), point);
  }
  assert.equal(layoutConflictCount([crops], new Map(Array.from(placed,
    ([id, point]) => [id, { x: point.x, y: point.y + 68 }])), 128, 136, 23), 0);
}

// Even if a taller stack would be clear, prefer an available right-hand
// column when it keeps the existing two rows.
const fork = [pair, 'c'];
const short = new Map([
  ['a', { x: 790, y: 580 }], ['b', { x: 500, y: 500 }], ['c', { x: 500, y: 642 }],
]);
const right = arrangeConnection(pair, short, new Set(), {
  cardWidth: 128, cardHeight: 136, branchWidth: 23, component: fork, forest: [fork],
});
assert.deepStrictEqual(right.get('c'), short.get('c'));
assert.equal(right.get('a').y, right.get('c').y);
assert.equal(right.get('b').y, short.get('b').y);
assert.equal(right.get('a').x, right.get('b').x);
assert(right.get('a').x > right.get('c').x + 128);

// A tall join should open another column without tightening sibling gaps.
const tower = [[['a', 'b'], ['c', 'd']], [['e', 'f'], ['g', 'h']]];
const ordinary = [[['a', 'b'], 'c'], ['d', ['e', 'f']]];
const columnOf = tree => new Map(tree.flat(Infinity).map((id, i) => [id, { x: 900, y: 500 + 142 * i }]));
const wideView = { cardWidth: 128, cardHeight: 136, branchWidth: 23, aspectRatio: 2 };
const towerStart = columnOf(tower);
const spread = arrangeConnection(tower, towerStart, new Set(), wideView);
const rows = Array.from(spread.values(), point => point.y);
const columns = Array.from(spread.values(), point => point.x);
assert(Math.max(...rows) - Math.min(...rows) <= 5 * 142);
assert(Math.max(...columns) - Math.min(...columns) > 128 + 23);
for (const [a, b] of tower.flat()) {
  assert.equal(spread.get(a).x, spread.get(b).x);
  assert.equal(spread.get(b).y - spread.get(a).y, 142);
}
assert.equal(layoutConflictCount([tower], spread, 128, 136, 23), 0);
assert.deepStrictEqual(arrangeConnection(ordinary, columnOf(ordinary), new Set(), wideView), columnOf(ordinary));
assert.deepStrictEqual(arrangeConnection(tower, towerStart, new Set(), { ...wideView, minX: 900, maxX: 900 }), towerStart);
assert.deepStrictEqual(arrangeConnection(tower, towerStart, new Set(), { ...wideView, alignPair: false, anchor: 'a' }), towerStart);
console.log('connection layout tests passed');
