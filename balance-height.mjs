import { layoutOverlaps } from './board-geometry.mjs';

// Only revisit unusually tall repairs. Move one end of the tree into
// spare horizontal space without squeezing rows or splitting aligned pairs.
export function balanceHeight(positions, start, manualIds, layout) {
  const { ids, depths, component, forest, cardWidth, cardHeight, branchWidth, rowGap, sideGap,
    minX, minY, maxX, maxY, aspectRatio = 1.6 } = layout;
  const order = ids.slice().sort((a, b) => positions.get(a).y - positions.get(b).y);
  const span = () => Math.abs(positions.get(order[0]).y - positions.get(order[order.length - 1]).y);
  // Seven rows including the two end cards. Leave ordinary joins untouched.
  if (span() < 6 * rowGap) return;

  const siblings = new Map();
  function findPairs(node) {
    if (!Array.isArray(node)) return;
    if (node.every(id => typeof id === 'string')) {
      siblings.set(node[0], node[1]);
      siblings.set(node[1], node[0]);
    } else node.forEach(findPairs);
  }
  findPairs(component);
  const lane = sideGap + branchWidth * Math.min(2, aspectRatio);
  const gap = rowGap - cardHeight;
  const candidate = new Map(positions);

  function tryMove(group, dx, dy, left, right, spare) {
    let gain = Math.abs(dy);
    let growth = 0;
    for (const id of group) {
      const p = positions.get(id);
      const x = p.x + dx;
      const y = p.y + dy;
      if (x < minX || x > maxX || y < minY || y > maxY) return 0;
      for (const [other, q] of positions) {
        if (group.includes(other)) continue;
        if (Math.abs(q.x - x) < cardWidth + gap && Math.abs(q.y - y) < rowGap - 0.01) return 0;
      }
      const original = start.get(id);
      const extra = Math.hypot(x - original.x, y - original.y) - Math.hypot(p.x - original.x, p.y - original.y);
      gain -= Math.max(0, extra) * (manualIds.has(id) ? 1 : 0.15);
      growth = Math.max(growth, left - x, x - right);
      candidate.set(id, { x, y });
    }
    // A wider layout should still improve the camera fit.
    gain = Math.min(gain, (spare - growth) / aspectRatio);
    if (gain <= 0) return 0;
    // A common vertical translation from card tops to port centers doesn't
    // affect intersections, so the same coordinate map works for this test.
    return layoutOverlaps(forest, candidate, cardWidth, cardHeight, branchWidth) ? 0 : gain;
  }

  for (let pass = 0; pass < 4; pass++) {
    const xs = ids.map(id => positions.get(id).x);
    const left = Math.min(...xs);
    const right = Math.max(...xs);
    const width = right - left + cardWidth + branchWidth;
    const height = span() + cardHeight;
    const spare = height * aspectRatio - width;
    const excess = span() - 5 * rowGap;
    if (excess <= 0 || spare <= 0 || width >= height) break;
    let best;
    for (const direction of [1, -1]) {
      const edge = positions.get(order[0]);
      for (let size = 1; size <= Math.floor(order.length / 2); size++) {
        const group = order.slice(0, size);
        if (group.some(id => {
          const other = siblings.get(id);
          return other && !group.includes(other) && positions.get(id).x === positions.get(other).x;
        })) continue;
        const room = direction * (positions.get(order[size]).y - edge.y);
        if (room <= 0) continue;
        const offsets = new Set();
        for (const id of order.slice(size)) {
          const p = positions.get(id);
          if (Math.abs(p.y - edge.y) > 3 * rowGap) continue;
          const sign = depths.get(order[0]) >= depths.get(id) ? 1 : -1;
          offsets.add(p.x + sign * lane - edge.x);
        }
        offsets.add(lane).add(-lane).add(branchWidth).add(-branchWidth);
        const step = Math.min(room, Math.max(excess, rowGap * 0.5));
        for (const dx of offsets) {
          if (Math.abs(dx) < gap || Math.abs(dx) > lane * 1.5) continue;
          for (const distance of [step, step * 0.75, step / 2, step / 4]) {
            const dy = direction * distance;
            const gain = tryMove(group, dx, dy, left, right, spare);
            if (gain > 0 && (!best || gain > best.gain)) best = { group, dx, dy, gain };
          }
        }
        for (const id of group) candidate.set(id, positions.get(id));
      }
      order.reverse();
    }
    if (!best) break;
    for (const id of best.group) {
      const p = positions.get(id);
      positions.set(id, { x: p.x + best.dx, y: p.y + best.dy });
      candidate.set(id, positions.get(id));
    }
    order.sort((a, b) => positions.get(a).y - positions.get(b).y);
  }
}
