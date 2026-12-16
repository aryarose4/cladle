import assert from 'assert';
import {cladeKey, leafIds, scoreTree, submittedFeedback, topologyKey} from '../tree.mjs';

assert.deepStrictEqual(leafIds([['c', 'a'], 'b']), ['c', 'a', 'b']);
assert.strictEqual(cladeKey(['b', 'a']), '["a","b"]');
assert.notStrictEqual(cladeKey(['a,b', 'c']), cladeKey(['a', 'b,c']));

const answer = [['a', 'b'], ['c', 'd']];
const both = ['["a","b"]', '["c","d"]'];
const fullScore = {correct: 2, total: 2, matched: both, complete: both, partial: []};
assert.deepStrictEqual(scoreTree(answer, answer), fullScore);
assert.deepStrictEqual(scoreTree([['d', 'c'], ['b', 'a']], answer), fullScore);
assert.deepStrictEqual(scoreTree(['d', ['c', ['a', 'b']]], answer), {
  correct: 1, total: 2, matched: ['["a","b"]'], complete: ['["a","b"]'], partial: []
});
assert.deepStrictEqual(scoreTree([['a', 'c'], ['b', 'd']], answer), {
  correct: 0, total: 2, matched: [], complete: [], partial: []
});
assert.deepStrictEqual(scoreTree(['a', 'b'], ['b', 'a']), {
  correct: 0, total: 0, matched: [], complete: [], partial: []
});
assert.deepStrictEqual(scoreTree('a', 'a'), {
  correct: 0, total: 0, matched: [], complete: [], partial: []
});

const partialGuess = ['a', [['b', 'd'], ['c', 'e']]];
const partialAnswer = ['a', ['b', ['d', ['e', 'c']]]];
const partialScore = scoreTree(partialGuess, partialAnswer);
assert.deepStrictEqual(partialScore.complete, ['["c","e"]']);
assert.deepStrictEqual(partialScore.partial, ['["b","c","d","e"]']);
const feedback = submittedFeedback(partialGuess, partialScore);
assert.strictEqual(feedback.get(topologyKey([['e', 'c'], ['d', 'b']])), 'partial');
assert.strictEqual(feedback.get(topologyKey(['e', 'c'])), 'complete');
assert.strictEqual(feedback.get(topologyKey(partialAnswer[1])), undefined);
assert.strictEqual(feedback.get(topologyKey(partialGuess)), undefined);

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
