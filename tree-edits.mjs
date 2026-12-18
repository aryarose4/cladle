function parentsOf(forest) {
  const parents = new Map();
  function visit(node, parent) {
    parents.set(node, parent);
    if (Array.isArray(node)) {
      visit(node[0], node);
      visit(node[1], node);
    }
  }
  forest.forEach(root => visit(root, null));
  return parents;
}

function isAncestor(parents, ancestor, node) {
  for (let parent = parents.get(node); parent !== null; parent = parents.get(parent)) {
    if (parent === ancestor) return true;
  }
  return false;
}

function rewrite(forest, removed, target, replacement) {
  function visit(node) {
    if (node === removed) return undefined;
    if (node === target) return replacement;
    if (!Array.isArray(node)) return node;

    const left = visit(node[0]);
    const right = visit(node[1]);
    if (left === undefined) return right;
    if (right === undefined) return left;
    if (left === node[0] && right === node[1]) return node;
    return [left, right];
  }
  return forest.map(visit).filter(root => root !== undefined);
}

/** Attach an existing subtree at the target's position in a binary forest. */
export function connect(forest, source, target) {
  const parents = parentsOf(forest);
  if (source === target || !parents.has(source) || !parents.has(target)) return null;
  // An ancestral connection lifts the descendant in either drag direction.
  if (isAncestor(parents, source, target)) [source, target] = [target, source];
  const sourceParent = parents.get(source);
  if (sourceParent !== null && sourceParent === parents.get(target)) return null;
  if (sourceParent === target) return null;
  if (isAncestor(parents, target, source)) {
    const trimmedTarget = rewrite([target], source)[0];
    const branch = [source, trimmedTarget];
    return {forest: rewrite(forest, undefined, target, branch), branch};
  }

  const branch = [source, target];
  return {forest: rewrite(forest, source, target, branch), branch};
}

/** Remove an existing branch and release its children as independent roots. */
export function disconnect(forest, branch) {
  if (!Array.isArray(branch) || !parentsOf(forest).has(branch)) return null;
  return rewrite(forest, branch).concat(branch);
}

/** Free one leaf and promote its former sibling into the parent's place. */
export function detach(forest, leaf) {
  if (typeof leaf !== 'string' || !parentsOf(forest).get(leaf)) return null;
  return rewrite(forest, leaf).concat(leaf);
}
