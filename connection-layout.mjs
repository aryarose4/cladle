import { leafIds } from './tree.mjs';
import { bracketClearance, layoutConflictCount } from './board-geometry.mjs';
import { untangleCards } from './untangle.mjs';
import { balanceHeight } from './balance-height.mjs';

/** Repair local conflicts while preserving the player's arrangement. */
export function arrangeConnection(branch, points, manualIds, layout) {
  const { cardWidth, cardHeight, branchWidth, clearance = 6,
    minX = 0, minY = 0, maxX = Infinity, maxY = Infinity,
    alignPair = true, anchor = null, component = branch } = layout;
  // Free cards float above the drawing. Exclude them from placement,
  // including candidate rows, bracket routing and the fallback columns.
  const forest = (layout.forest || [component]).filter(Array.isArray);
  const connected = new Set(forest.flatMap(leafIds));
  const joined = new Set(leafIds(branch));
  const ids = leafIds(component);
  const affected = new Set(ids);
  const nestedPair = alignPair && component !== branch && Array.isArray(branch)
    && branch.every(id => typeof id === 'string');
  const current = new Map(Array.from(points).filter(([id]) => connected.has(id)));
  const targets = new Map(points);
  function withinBounds({ x, y }) {
    return { x: Math.max(minX, Math.min(maxX, x)), y: Math.max(minY, Math.min(maxY, y)) };
  }
  ids.forEach(id => current.set(id, withinBounds(points.get(id))));

  function movementWeight(id) {
    if (id === anchor) return 10000;
    // Dragging a loose card earlier shouldn't pull the established tree
    // across the board when the player inserts that card into it.
    if (nestedPair && id === branch[0]) return 1;
    if (manualIds.has(id)) return 48;
    if (nestedPair && id === branch[1]) return 8;
    return !joined.has(id) ? 4 : 1;
  }

  function score() {
    let cost = 0;
    const centers = new Map();
    const entries = Array.from(current);
    entries.forEach(([id, point], index) => {
      centers.set(id, { x: point.x, y: point.y + cardHeight / 2 });
      if (affected.has(id)) {
        const original = targets.get(id);
        const distanceSquared = (point.x - original.x) ** 2 + (point.y - original.y) ** 2;
        cost += movementWeight(id) * distanceSquared;
        // Also charge for total travel so several small pushes don't look
        // artificially cheap compared with moving a single card.
        if (nestedPair) cost += cardHeight * Math.sqrt(distanceSquared);
      }
      for (let i = index + 1; i < entries.length; i++) {
        const [other, neighbor] = entries[i];
        if (!affected.has(id) && !affected.has(other)) continue;
        const width = Math.max(0, cardWidth - Math.abs(point.x - neighbor.x));
        const height = Math.max(0, cardHeight - Math.abs(point.y - neighbor.y));
        cost += 72 * width * height;
      }
    });
    return [layoutConflictCount(forest, centers, cardWidth, cardHeight, branchWidth), cost];
  }

  const better = (a, b) => a[0] < b[0] || (a[0] === b[0] && a[1] < b[1] - 0.000001);
  // Newly joined automatic siblings share a lane; a manual sibling anchors it.
  function align(node) {
    if (typeof node === 'string') return;
    node.forEach(align);
    if (!alignPair || !node.every(child => typeof child === 'string')) return;
    if (node.every(id => manualIds.has(id))) return;
    const fixed = node.find(id => id === anchor || manualIds.has(id)) || node[nestedPair ? 1 : 0];
    const moving = node.find(id => id !== fixed);
    current.set(moving, withinBounds({ ...current.get(moving), x: current.get(fixed).x }));
  }
  align(branch);
  if (component === branch) current.forEach((p, id) => targets.set(id, p));
  let bestScore = score();
  const rowGap = cardHeight + clearance;
  const columnGap = cardWidth + clearance;
  const sideGap = columnGap + branchWidth + bracketClearance;
  const depths = new Map();
  function measureDepth(node, depth) {
    if (Array.isArray(node)) node.forEach(child => measureDepth(child, depth + 1));
    else depths.set(node, depth);
  }
  measureDepth(component, 0);

  // Try inserting on both sides of the target. A clear row on the far
  // side can cost more travel than opening a gap between existing cards.
  if (nestedPair) {
    const [source, target] = branch;
    const initial = new Map(current);
    let best = initial;
    const destination = points.get(target);
    const start = points.get(source);
    const insertions = new Set([start.y, destination.y - rowGap, destination.y + rowGap]);
    const rows = new Set(insertions);
    current.forEach((point, id) => {
      if (!joined.has(id)) rows.add(point.y - rowGap).add(point.y + rowGap);
    });
    const neighbors = ids.filter(id => !joined.has(id))
      .sort((a, b) => Math.abs(points.get(a).y - destination.y) - Math.abs(points.get(b).y - destination.y));

    // A deeper pair can sit behind a shallower card, with room for its
    // bracket and dot. Base the column on the blocking card's actual edge.
    const rightColumns = new Set();
    for (const id of neighbors) {
      if (depths.get(id) >= depths.get(target)) continue;
      const neighbor = points.get(id);
      const dx = neighbor.x + sideGap - destination.x;
      if (dx > 0 && dx <= 2 * columnGap && Math.abs(neighbor.y - destination.y) <= 2 * rowGap) {
        rightColumns.add(dx);
      }
    }

    // Sweep away from the target. Only propagate a push when the previous
    // card runs into another one, and stop as soon as there's enough slack.
    function makeRoom(inserted, direction) {
      const pushed = [inserted];
      for (const id of neighbors) {
        const point = initial.get(id);
        if (direction * (point.y - destination.y) <= 0) continue;
        let y = point.y;
        for (const obstacle of pushed) {
          if (Math.abs(obstacle.x - point.x) >= columnGap) continue;
          const limit = obstacle.y + direction * rowGap;
          if (direction * (limit - y) > 0) y = limit;
        }
        if (y === point.y) continue;
        if (y < minY || y > maxY || id === anchor) return false;
        const moved = { x: point.x, y };
        current.set(id, moved);
        pushed.push(moved);
      }
      return pushed.length > 1;
    }
    // Prefer the side column when stacking would make the cards occupy
    // more height than they did before the connection.
    function height(map) {
      const ys = ids.map(id => map.get(id).y);
      return Math.max(...ys) - Math.min(...ys);
    }
    const oldHeight = height(points);
    function rankPair(cost) {
      if (!rightColumns.size) return cost;
      const growth = Math.max(0, height(current) - oldHeight);
      return [cost[0], cost[1] + 12 * growth ** 2];
    }
    let bestRank = rankPair(bestScore);
    function considerPair() {
      const cost = score();
      const rank = rankPair(cost);
      if (better(rank, bestRank)) {
        bestRank = rank;
        bestScore = cost;
        best = new Map(current);
      }
    }
    // A full stack can be cheaper to bypass in a neighboring column than
    // to push through. Allow enough space for the new bracket as well.
    const nudges = manualIds.has(target) ? [0] : [0, 8, -8, 20, -20, branchWidth, -branchWidth];
    if (!manualIds.has(target) && bestScore[0]) {
      for (const gap of [columnGap + branchWidth, columnGap + 2 * branchWidth]) nudges.push(gap, -gap);
    }
    if (bestScore[0] || !manualIds.has(target)) nudges.push(...rightColumns);
    for (const dx of nudges) {
      for (const y of rows) {
        if (Math.abs(y - destination.y) < cardHeight || y < minY || y > maxY) continue;
        current.set(target, withinBounds({ x: destination.x + dx, y: destination.y }));
        const inserted = withinBounds({ x: destination.x + dx, y });
        current.set(source, inserted);
        considerPair();
        if (insertions.has(y)) {
          if (makeRoom(inserted, Math.sign(y - destination.y))) considerPair();
          neighbors.forEach(id => current.set(id, initial.get(id)));
        }
      }
    }
    current.clear();
    best.forEach((point, id) => current.set(id, point));
  }

  // Walk outward from both edges of the sibling subtree. A bracket can clear
  // at a smaller gap than a full card when the route has enough horizontal room.
  if (bestScore[0] && Array.isArray(branch)) {
    const leaf = branch.find(child => typeof child === 'string');
    const sibling = branch.find(Array.isArray);
    if (leaf && sibling && leaf !== anchor) {
      const point = current.get(leaf);
      const members = leafIds(sibling).map(id => current.get(id));
      const lane = Math.min(...members.map(member => member.x));
      const top = Math.min(...members.map(member => member.y));
      const bottom = Math.max(...members.map(member => member.y));
      const baseX = !manualIds.has(leaf) && Math.abs(point.x - lane) > columnGap ? lane : point.x;
      const xs = new Set([baseX, point.x]);
      if (baseX !== point.x) {
        const towardSibling = Math.sign(baseX - point.x);
        for (const step of [clearance, 2 * clearance, branchWidth]) xs.add(point.x + towardSibling * step);
      }
      const rows = new Set([point.y, top - clearance, bottom + clearance, top - rowGap, bottom + rowGap]);
      current.forEach(neighbor => {
        for (const x of [neighbor.x - columnGap, neighbor.x + columnGap]) {
          if (Math.abs(baseX - x) <= columnGap) xs.add(x);
        }
        for (const gap of [clearance, cardHeight / 2 + clearance, rowGap]) {
          rows.add(neighbor.y - gap).add(neighbor.y + gap);
        }
      });
      let best = point;
      function routeScore(cost, candidate) {
        const arm = baseX === point.x ? 0 : (candidate.x - baseX) ** 2 / 24;
        return [cost[0], cost[1] + arm];
      }
      let bestRouteScore = routeScore(bestScore, point);
      let clearSide = null;
      const routes = Array.from(rows).filter(y => y <= top - clearance || y >= bottom + clearance)
        .filter(y => y >= minY && y <= maxY)
        .sort((a, b) => Math.abs(a - point.y) - Math.abs(b - point.y));
      for (const y of routes) {
        const side = y < top ? -1 : 1;
        if (clearSide !== null && side !== clearSide) continue;
        for (const x of xs) {
          const candidate = withinBounds({ x, y });
          current.set(leaf, candidate);
          const cost = score();
          const ranked = routeScore(cost, candidate);
          if (better(ranked, bestRouteScore)) {
            best = candidate;
            bestScore = cost;
            bestRouteScore = ranked;
            if (cost[0] === 0) clearSide = side;
          }
        }
      }
      current.set(leaf, best);
    }
  }

  const order = ids.filter(id => id !== anchor)
    .sort((a, b) => Number(manualIds.has(a)) - Number(manualIds.has(b)));
  function improve(diagonal) {
    let changed = false;
    for (const id of order) {
      const point = current.get(id);
      const original = targets.get(id);
      const xs = new Set([original.x, point.x - 8, point.x + 8, point.x - 20, point.x + 20]);
      const ys = new Set([original.y, point.y - 8, point.y + 8, point.y - 20, point.y + 20]);
      current.forEach((neighbor, other) => {
        if (other === id) return;
        xs.add(neighbor.x).add(neighbor.x - branchWidth).add(neighbor.x - columnGap).add(neighbor.x + columnGap);
        ys.add(neighbor.y - rowGap).add(neighbor.y + rowGap);
      });
      let best = point;
      function consider(x, y) {
        const position = withinBounds({ x, y });
        current.set(id, position);
        const cost = score();
        if (better(cost, bestScore)) {
          bestScore = cost;
          best = position;
        }
      }
      if (diagonal) {
        for (const x of xs) for (const y of ys) consider(x, y);
      } else {
        for (const x of xs) consider(x, point.y);
        for (const y of ys) consider(point.x, y);
      }
      current.set(id, best);
      changed = changed || best !== point;
    }
    return changed;
  }
  for (let pass = 0; pass < 4 && bestScore[0] > 0; pass++) {
    if (!improve(false)) break;
  }

  function separateChildren(tree) {
    if (!Array.isArray(tree) || bestScore[0] === 0) return;
    for (const index of [0, 1]) {
      const group = leafIds(tree[index]);
      if (group.includes(anchor)) continue;
      const original = group.map(id => current.get(id));
      const other = leafIds(tree[1 - index]).map(id => current.get(id));
      const top = Math.min(...original.map(point => point.y));
      const bottom = Math.max(...original.map(point => point.y));
      const above = Math.min(...other.map(point => point.y)) - rowGap - bottom;
      const below = Math.max(...other.map(point => point.y)) + rowGap - top;
      const offsets = new Set([above, below]);
      current.forEach((point, id) => {
        if (group.includes(id)) return;
        const higher = point.y - rowGap - bottom;
        const lower = point.y + rowGap - top;
        if (higher < above && higher >= above - 2 * rowGap) offsets.add(higher);
        if (lower > below && lower <= below + 2 * rowGap) offsets.add(lower);
      });
      let bestOffset = 0;
      for (const offset of offsets) {
        if (top + offset < minY || bottom + offset > maxY) continue;
        group.forEach((id, i) => current.set(id, { x: original[i].x, y: original[i].y + offset }));
        const cost = score();
        if (better(cost, bestScore)) {
          bestOffset = offset;
          bestScore = cost;
        }
      }
      group.forEach((id, i) => current.set(id, { x: original[i].x, y: original[i].y + bestOffset }));
    }
    tree.forEach(separateChildren);
  }

  separateChildren(component);
  if (bestScore[0] > 0) improve(true);

  // If local moves failed, try splitting the ordered tree at each depth.
  // Deeper leaves go on the right, so neighboring columns can share height.
  // Reserve the single-column fallback for trees that still don't fit.
  if (bestScore[0] > 0) {
    const ordered = Array.from(untangleCards([component], current, rowGap, minY).keys());
    const anchorIndex = ordered.indexOf(anchor);
    const original = ordered.map(id => current.get(id));
    const levels = ordered.map(id => depths.get(id));
    let split;
    for (const level of new Set(levels)) {
      if (level === Math.min(...levels)) continue;
      let y = 0;
      const offsets = levels.map((depth, i) => {
        const right = depth >= level;
        if (i) y += rowGap * (right === (levels[i - 1] >= level) ? 1 : 0.5);
        return { x: right ? sideGap : 0, y };
      });
      if (sideGap > maxX - minX || y > maxY - minY) continue;
      function origin(axis, min, max) {
        const starts = ordered.map((id, i) => points.get(id)[axis] - offsets[i][axis]);
        if (anchorIndex >= 0) return starts[anchorIndex];
        return Math.max(min, Math.min(max, starts.reduce((sum, value) => sum + value, 0) / starts.length));
      }
      const left = origin('x', minX, maxX - sideGap);
      const top = origin('y', minY, maxY - y);
      if (left < minX || left + sideGap > maxX || top < minY || top + y > maxY) continue;
      ordered.forEach((id, i) => current.set(id, id === anchor ? original[i]
        : { x: left + offsets[i].x, y: top + offsets[i].y }));
      const cost = score();
      if (cost[0] === 0 && better(cost, bestScore)) {
        bestScore = cost;
        split = new Map(current);
      }
    }
    if (split) return finish(split);

    const span = (ordered.length - 1) * rowGap;
    const outside = Array.from(current).filter(([id]) => !affected.has(id)).map(([, point]) => point);
    const xs = new Set(original.map(point => point.x));
    const ys = new Set([original.reduce((sum, point, i) => sum + point.y - i * rowGap, 0) / original.length]);
    outside.forEach(point => {
      const branchRoom = forest.length > 1 ? current.size * branchWidth : 0;
      xs.add(point.x - columnGap - branchRoom).add(point.x + columnGap + branchRoom);
      ys.add(point.y - rowGap - span).add(point.y + rowGap);
    });
    if (outside.length) {
      ys.add(Math.min(...outside.map(point => point.y)) - rowGap - span);
      ys.add(Math.max(...outside.map(point => point.y)) + rowGap);
    }
    const columns = anchorIndex < 0 ? xs : [original[anchorIndex].x];
    const starts = anchorIndex < 0 ? ys : [original[anchorIndex].y - anchorIndex * rowGap];
    let best = original;
    for (const column of columns) {
      for (const start of starts) {
        if (anchorIndex >= 0 && (start < minY || start + span > maxY)) continue;
        const x = Math.max(minX, Math.min(maxX, column));
        const y = Math.max(minY, Math.min(maxY - span, start));
        const candidate = ordered.map((id, i) => ({ x, y: y + i * rowGap }));
        ordered.forEach((id, i) => current.set(id, candidate[i]));
        const cost = score();
        if (better(cost, bestScore)) {
          bestScore = cost;
          best = candidate;
        }
      }
    }
    ordered.forEach((id, i) => current.set(id, best[i]));
  }
  return finish(current);

  function finish(positions) {
    if (alignPair && !anchor && !bestScore[0] && ids.length >= 6) {
      balanceHeight(positions, points, manualIds, {
        ids, depths, component, forest, cardWidth, cardHeight, branchWidth, rowGap, sideGap,
        minX, minY, maxX, maxY, aspectRatio: layout.aspectRatio,
      });
    }
    return new Map(ids.map(id => [id, positions.get(id)]));
  }
}
