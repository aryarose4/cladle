import { leafIds } from './tree.mjs';

/** Return updates for this clade only. Inputs are never mutated.
 * Manual cards have a strong movement penalty; one manual card anchors the lane.
 * Existing vertically separated, manually arranged clades are preserved.
 */
export function arrangeConnection(branch, points, manualIds, layout) {
  const { cardWidth, cardHeight, branchWidth, clearance = 10, minX = 0, minY = 0 } = layout;
  const ids = leafIds(branch);
  if (ids.some(id => !points.has(id))) return new Map();
  const manual = ids.filter(id => manualIds.has(id));
  const rowGap = cardHeight + clearance;
  function order(node) {
    if (typeof node === 'string') return [node];
    const a = order(node[0]), b = order(node[1]);
    const mean = list => list.reduce((sum, id) => sum + points.get(id).y, 0) / list.length;
    return mean(a) <= mean(b) ? a.concat(b) : b.concat(a);
  }
  const ordered = order(branch);
  const overlaps = (a, b) => Math.abs(a.x - b.x) < cardWidth + clearance &&
    Math.abs(a.y - b.y) < rowGap;
  // Respect intentional spacing when its vertical order already describes the clade.
  const spaced = id => ordered.slice(0, ordered.indexOf(id))
    .every(other => !overlaps(points.get(id), points.get(other)));
  if (manual.length > 1 && ordered.every((id, i) => spaced(id) && (!i ||
      points.get(id).y - points.get(ordered[i - 1]).y >= clearance))) {
    return new Map(ids.map(id => [id, points.get(id)]));
  }
  const weight = id => manualIds.has(id) ? 24 : 1;
  const total = ids.reduce((sum, id) => sum + weight(id), 0);
  let x = ids.reduce((sum, id) => sum + weight(id) * points.get(id).x, 0) / total;
  let y = ordered.reduce((sum, id, i) => sum + weight(id) * (points.get(id).y - i * rowGap), 0) / total;
  if (manual.length === 1) {
    x = points.get(manual[0]).x;
    y = points.get(manual[0]).y - ordered.indexOf(manual[0]) * rowGap;
  }
  const outsiders = Array.from(points).filter(([id]) => !ids.includes(id)).map(([, p]) => p);
  // Search nearby lanes and boundary offsets, scoring displacement and collisions.
  const laneStep = cardWidth + clearance + branchWidth;
  const dxs = [0, -laneStep, laneStep];
  const dys = [0];
  outsiders.forEach(p => ordered.forEach((id, i) => {
    dys.push(p.y - rowGap - (y + i * rowGap), p.y + rowGap - (y + i * rowGap));
  }));
  let best, bestScore = Infinity;
  dxs.forEach(dx => dys.forEach(dy => {
    const candidate = new Map(ordered.map((id, i) => [id, {
      x: manual.length > 1 && manualIds.has(id) ? points.get(id).x : Math.max(minX, x + dx),
      y: Math.max(minY, y + dy) + i * rowGap,
    }]));
    let score = 0;
    candidate.forEach((p, id) => {
      const prev = points.get(id);
      score += weight(id) * ((p.x - prev.x) ** 2 + (p.y - prev.y) ** 2);
      outsiders.forEach(other => { if (overlaps(p, other)) score += 1e9; });
    });
    if (score < bestScore) { bestScore = score; best = candidate; }
  }));
  return best;
}
