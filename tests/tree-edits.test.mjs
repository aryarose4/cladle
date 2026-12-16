import assert from 'assert';
import {connect, detach, disconnect} from '../tree-edits.mjs';
import {leafIds} from '../tree.mjs';

const source = Object.freeze(['a', 'b']);
const target = Object.freeze(['d', 'e']);
const sourceRoot = Object.freeze([source, 'c']);
const targetRoot = Object.freeze([target, 'f']);
const otherRoot = Object.freeze(['g', 'h']);
const forest = Object.freeze([sourceRoot, targetRoot, otherRoot]);

const independent = connect(forest, source, target);
assert.deepStrictEqual(independent.forest, ['c', [[source, target], 'f'], otherRoot]);
assert.strictEqual(independent.forest[1][0], independent.branch);
assert.strictEqual(independent.branch[0], source);
assert.strictEqual(independent.branch[1], target);
assert.strictEqual(independent.forest[2], otherRoot);

const guess = Object.freeze([sourceRoot, targetRoot]);
const sameTree = connect([guess], 'a', target);
assert.deepStrictEqual(sameTree.forest, [[['b', 'c'], [['a', target], 'f']]]);
assert.strictEqual(sameTree.forest[0][1][0], sameTree.branch);
assert.deepStrictEqual(connect([guess], 'a', targetRoot).forest, [[['b', 'c'], ['a', targetRoot]]]);
assert.deepStrictEqual(leafIds(sameTree.forest[0]).sort(), leafIds(guess).sort());
assert.deepStrictEqual(guess, [[['a', 'b'], 'c'], [['d', 'e'], 'f']]);
assert.deepStrictEqual(forest, [[['a', 'b'], 'c'], [['d', 'e'], 'f'], ['g', 'h']]);

const separate = connect(['a', 'b', 'c'], 'c', 'a');
assert.deepStrictEqual(separate.forest, [['c', 'a'], 'b']);
assert.strictEqual(separate.forest[0], separate.branch);

const detached = disconnect([guess, otherRoot], source);
assert.deepStrictEqual(detached, [['c', targetRoot], otherRoot, 'a', 'b']);
assert.strictEqual(detached[0][1], targetRoot);
assert.strictEqual(detached[1], otherRoot);
assert.deepStrictEqual(disconnect(forest, sourceRoot), [targetRoot, otherRoot, source, 'c']);
assert.deepStrictEqual(disconnect([source], source), ['a', 'b']);

const freedLeaf = detach([guess, otherRoot], 'a');
assert.deepStrictEqual(freedLeaf, [[['b', 'c'], targetRoot], otherRoot, 'a']);
assert.strictEqual(freedLeaf[0][1], targetRoot);
assert.strictEqual(freedLeaf[1], otherRoot);
assert.deepStrictEqual(detach([sourceRoot, otherRoot], 'c'), [source, otherRoot, 'c']);
assert.deepStrictEqual(detach([source], 'a'), ['b', 'a']);
assert.strictEqual(detach([source, 'c'], 'c'), null);
assert.strictEqual(detach([source], 'missing'), null);
assert.strictEqual(detach([sourceRoot], source), null);
assert.deepStrictEqual(guess, [[['a', 'b'], 'c'], [['d', 'e'], 'f']]);

assert.strictEqual(connect(forest, 'a', 'a'), null);
assert.strictEqual(connect(forest, 'a', 'b'), null);
assert.strictEqual(connect(forest, source, 'c'), null);
assert.strictEqual(connect(forest, 'a', sourceRoot), null);
assert.strictEqual(connect(forest, sourceRoot, 'a'), null);
assert.strictEqual(connect(forest, 'missing', source), null);
assert.strictEqual(connect(forest, source, ['d', 'e']), null);
assert.strictEqual(disconnect(forest, 'a'), null);
assert.strictEqual(disconnect(forest, ['a', 'b']), null);

console.log('Tree edit tests passed');
