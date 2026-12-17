import { leafIds } from './tree.mjs';
import { layoutConflictCount } from './board-geometry.mjs';

/** Repair local conflicts while preserving the player's arrangement. */
export function arrangeConnection(branch, points, manualIds, layout) {
  const { cardWidth, cardHeight, branchWidth, clearance = 6,
    minX = 0, minY = 0, maxX = Infinity, maxY = Infinity, forest = [branch],
    maxDisplacement = Math.max(cardWidth, cardHeight) + clearance } = layout;
  const ids = leafIds(branch);
  const affected = new Set(ids);
  const current = new Map(points);
  function withinBounds({ x, y }) {
    return { x: Math.max(minX, Math.min(maxX, x)), y: Math.max(minY, Math.min(maxY, y)) };
  }
  ids.forEach(id => current.set(id, withinBounds(points.get(id))));

  function score() {
    let cost = 0;
    const centers = new Map();
    const entries = Array.from(current);
    entries.forEach(([id, point], index) => {
      centers.set(id, { x: point.x, y: point.y + cardHeight / 2 });
      if (affected.has(id)) {
        const original = points.get(id);
        const weight = manualIds.has(id) ? 48 : 1;
        cost += weight * ((point.x - original.x) ** 2 + (point.y - original.y) ** 2);
      }
      for (let i = index + 1; i < entries.length; i++) {
        const [other, neighbor] = entries[i];
        if (!affected.has(id) && !affected.has(other)) continue;
        const width = Math.max(0, cardWidth - Math.abs(point.x - neighbor.x));
        const height = Math.max(0, cardHeight - Math.abs(point.y - neighbor.y));
        cost += 72 * width * height;
      }
    });
    return cost + 1800 * layoutConflictCount(forest, centers, cardWidth, cardHeight, branchWidth);
  }

  const order = ids.slice().sort((a, b) => Number(manualIds.has(a)) - Number(manualIds.has(b)));
  let bestScore = score();
  for (let pass = 0; pass < 3 && bestScore > 0; pass++) {
    let changed = false;
    for (const id of order) {
      const point = current.get(id);
      const original = points.get(id);
      const xs = new Set([original.x, point.x - 8, point.x + 8, point.x - 20, point.x + 20]);
      const ys = new Set([original.y, point.y - 8, point.y + 8, point.y - 20, point.y + 20]);
      current.forEach((neighbor, other) => {
        if (other === id) return;
        xs.add(neighbor.x - cardWidth - clearance).add(neighbor.x + cardWidth + clearance);
        ys.add(neighbor.y - cardHeight - clearance).add(neighbor.y + cardHeight + clearance);
      });
      const candidates = Array.from(xs, x => ({ x, y: point.y }))
        .concat(Array.from(ys, y => ({ x: point.x, y })));
      let best = point;
      for (const candidate of candidates) {
        const position = withinBounds(candidate);
        if (Math.hypot(position.x - original.x, position.y - original.y) > maxDisplacement) continue;
        current.set(id, position);
        const cost = score();
        if (cost < bestScore - 0.000001) {
          bestScore = cost;
          best = position;
        }
      }
      current.set(id, best);
      changed = changed || best !== point;
    }
    if (!changed) break;
  }
  return new Map(ids.map(id => [id, current.get(id)]));
}
