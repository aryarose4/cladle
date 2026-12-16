function keyFromLeaves(leaves) {
  return JSON.stringify(leaves.slice().sort());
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
      clades.add(keyFromLeaves(leaves));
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
  const guessedClades = new Set();
  const answerClades = new Set();
  const guessedLeaves = inspectTree(guess, guessedClades);
  const answerLeaves = inspectTree(answer, answerClades);

  if (keyFromLeaves(guessedLeaves) !== keyFromLeaves(answerLeaves)) {
    throw new TypeError('Guess and answer must contain the same leaf IDs');
  }

  const matched = Array.from(guessedClades)
    .filter(key => answerClades.has(key))
    .sort();

  return {correct: matched.length, total: answerClades.size, matched};
}
