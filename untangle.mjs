import { leafIds } from './tree.mjs';

/** Minimize order inversions subject to contiguous clades, then fit vertical positions. */
export function untangleCards(forest, points, rowGap, top, bottom = Infinity) {
  const ids = forest.flatMap(leafIds);
  ids.sort((a, b) => points.get(a).y - points.get(b).y ||
    points.get(a).x - points.get(b).x || (a < b ? -1 : a > b ? 1 : 0));
  const rank = new Map(ids.map((id, i) => [id, i]));
  const compare = (a, b) => {
    for (let i = 0; i < a.length; i++) {
      const delta = rank.get(a[i]) - rank.get(b[i]);
      if (delta) return delta;
    }
    return 0;
  };
  const cross = (a, b) => a.reduce((sum, id) =>
    sum + b.filter(other => rank.get(id) > rank.get(other)).length, 0);
  function orient(tree) {
    if (typeof tree === 'string') return [tree];
    const [a, b] = tree.map(orient);
    const ab = a.concat(b);
    const ba = b.concat(a);
    const difference = cross(a, b) - cross(b, a);
    return difference < 0 || (difference === 0 && compare(ab, ba) < 0) ? ab : ba;
  }
  const roots = forest.map(orient);
  let order;
  if (roots.every(root => root.length === 1)) {
    order = ids;
  } else if (roots.length <= 12) {
    const costs = roots.map(a => roots.map(b => cross(a, b)));
    const dp = new Array(1 << roots.length);
    dp[0] = {cost: 0, order: []};
    for (let mask = 1; mask < dp.length; mask++) {
      for (let j = 0; j < roots.length; j++) {
        if (!(mask & (1 << j))) continue;
        const prevMask = mask ^ (1 << j);
        const prev = dp[prevMask];
        let cost = prev.cost;
        for (let k = 0; k < roots.length; k++) if (prevMask & (1 << k)) cost += costs[k][j];
        const candidate = prev.order.concat(roots[j]);
        if (!dp[mask] || cost < dp[mask].cost ||
            (cost === dp[mask].cost && compare(candidate, dp[mask].order) < 0)) {
          dp[mask] = {cost, order: candidate};
        }
      }
    }
    order = dp[dp.length - 1].order;
  } else {
    // Avoid exponential work if a future puzzle has more than 12 components.
    const meanRank = root => root.reduce((sum, id) => sum + rank.get(id), 0) / root.length;
    order = roots.sort((a, b) => meanRank(a) - meanRank(b) || compare(a, b)).flat();
  }
  // Pooled adjacent violators on y[i] - i*gap gives the least squares fit.
  const blocks = [];
  order.forEach((id, i) => {
    blocks.push({sum: points.get(id).y - i * rowGap, count: 1});
    while (blocks.length > 1) {
      const b = blocks[blocks.length - 1], a = blocks[blocks.length - 2];
      if (a.sum / a.count <= b.sum / b.count) break;
      blocks.splice(-2, 2, {sum: a.sum + b.sum, count: a.count + b.count});
    }
  });
  const result = new Map();
  const maxOffset = bottom - (order.length - 1) * rowGap;
  let i = 0;
  blocks.forEach(block => {
    for (let j = 0; j < block.count; j++, i++) {
      const id = order[i];
      const offset = Math.max(top, Math.min(maxOffset, block.sum / block.count));
      result.set(id, {x: points.get(id).x, y: offset + i * rowGap});
    }
  });
  return result;
}
