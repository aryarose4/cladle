import assert from 'assert';
import {cladeKey, leafIds, scoreTree} from '../tree.mjs';

assert.deepStrictEqual(leafIds([['c', 'a'], 'b']), ['c', 'a', 'b']);
assert.strictEqual(cladeKey(['b', 'a']), '["a","b"]');
assert.notStrictEqual(cladeKey(['a,b', 'c']), cladeKey(['a', 'b,c']));

const answer = [['a', 'b'], ['c', 'd']];
const fullScore = {correct: 2, total: 2, matched: ['["a","b"]', '["c","d"]']};
assert.deepStrictEqual(scoreTree(answer, answer), fullScore);
assert.deepStrictEqual(scoreTree([['d', 'c'], ['b', 'a']], answer), fullScore);
assert.deepStrictEqual(scoreTree(['d', ['c', ['a', 'b']]], answer), {
  correct: 1, total: 2, matched: ['["a","b"]']
});
assert.deepStrictEqual(scoreTree([['a', 'c'], ['b', 'd']], answer), {
  correct: 0, total: 2, matched: []
});
assert.deepStrictEqual(scoreTree(['a', 'b'], ['b', 'a']), {
  correct: 0, total: 0, matched: []
});
assert.deepStrictEqual(scoreTree('a', 'a'), {
  correct: 0, total: 0, matched: []
});

assert.throws(() => scoreTree(['a', 'a'], ['a', 'b']), /duplicate leaf/);
assert.throws(() => scoreTree(['a', 'b'], ['a', 'a']), /duplicate leaf/);
assert.throws(() => scoreTree(['a', 'b'], ['a', 'c']), /same leaf IDs/);
assert.throws(() => scoreTree(['a', 'b'], 'a'), /same leaf IDs/);
assert.throws(() => leafIds(['a']), /binary tree/);
assert.throws(() => leafIds(['a', 'b', 'c']), /binary tree/);
assert.throws(() => leafIds(['a', null]), /binary tree/);
const cycle = ['a'];
cycle.push(cycle);
assert.throws(() => leafIds(cycle), /binary tree/);

console.log('Tree tests passed');
