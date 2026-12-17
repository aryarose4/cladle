function keyFromLeaves(leaves) {
  return JSON.stringify(leaves.slice().sort());
}

/** Describe a tree without depending on the left-to-right order of children. */
export function topologyKey(tree) {
  if (typeof tree === 'string') return JSON.stringify(tree);
  return `[${tree.map(topologyKey).sort().join(',')}]`;
}

function inspectTree(tree, clades) {
  const ids = new Set();
  const branches = new Set();

  function visit(node, isRoot) {
    if (typeof node === 'string') {
      if (ids.has(node)) {
        throw new TypeError('Tree contains a duplicate leaf ID');
      }
      ids.add(node);
      return [node];
    }

    if (!Array.isArray(node) || node.length !== 2 || branches.has(node)) {
      throw new TypeError('Expected a binary tree with string leaf IDs');
    }

    branches.add(node);
    const leaves = visit(node[0], false).concat(visit(node[1], false));
    if (!isRoot && clades) {
      clades.set(keyFromLeaves(leaves), topologyKey(node));
    }
    return leaves;
  }

  return visit(tree, true);
}

/** Return leaf IDs in left-to-right order. */
export function leafIds(tree) {
  return inspectTree(tree);
}

/** Return a canonical key for the set of leaves under this node. */
export function cladeKey(tree) {
  return keyFromLeaves(leafIds(tree));
}

/** Count the proper internal clades shared by two trees on the same leaves. */
export function scoreTree(guess, answer) {
  const guessedClades = new Map();
  const answerClades = new Map();
  const guessedLeaves = inspectTree(guess, guessedClades);
  const answerLeaves = inspectTree(answer, answerClades);

  if (keyFromLeaves(guessedLeaves) !== keyFromLeaves(answerLeaves)) {
    throw new TypeError('Guess and answer must contain the same leaf IDs');
  }

  const matched = Array.from(guessedClades.keys())
    .filter(key => answerClades.has(key))
    .sort();

  const complete = matched.filter(key => guessedClades.get(key) === answerClades.get(key));
  const partial = matched.filter(key => guessedClades.get(key) !== answerClades.get(key));
  return {correct: matched.length, total: answerClades.size, matched, complete, partial};
}

/** Mark the clades in an individual submitted guess. */
export function submittedFeedback(guess, score) {
  const feedback = new Map();
  function visit(tree) {
    if (typeof tree === 'string') return;
    const key = cladeKey(tree);
    if (score.complete.includes(key)) feedback.set(topologyKey(tree), 'complete');
    else if (score.partial.includes(key)) feedback.set(topologyKey(tree), 'partial');
    tree.forEach(visit);
  }
  visit(guess);
  return feedback;
}

/** Carry earned feedback onto the current branches that still qualify. */
export function retainedFeedback(forest, guesses, answer) {
  const confirmedTopologies = new Set();
  const confirmedMembers = new Set();
  for (const guess of guesses) {
    const score = scoreTree(guess, answer);
    for (const [key, mark] of submittedFeedback(guess, score)) {
      if (mark === 'complete') confirmedTopologies.add(key);
    }
    for (const key of score.partial) confirmedMembers.add(key);
  }

  const feedback = new Map();
  if (!confirmedTopologies.size && !confirmedMembers.size) return feedback;
  function visit(tree) {
    if (typeof tree === 'string') return;
    const key = topologyKey(tree);
    if (confirmedTopologies.has(key)) feedback.set(key, 'complete');
    else if (confirmedMembers.has(cladeKey(tree))) feedback.set(key, 'partial');
    tree.forEach(visit);
  }
  forest.forEach(visit);
  return feedback;
}
