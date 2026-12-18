export const bracketClearance = 10;

// Standalone leaves float over the drawing and never divert a branch.
export function connectedCards(forest, points) {
  const loose = forest.filter(tree => typeof tree === 'string');
  if (!loose.length) return points;
  const connected = new Map(points);
  loose.forEach(id => connected.delete(id));
  return connected;
}

export function cardBoxes(points, width, height) {
  return Array.from(points.values(), point => ({
    point, left: point.x, right: point.x + width,
    top: point.y - height / 2, bottom: point.y + height / 2,
  })).sort((a, b) => b.left - a.left);
}

export function bracketPoint(a, b, boxes, spacing) {
  const y = (a.y + b.y) / 2;
  let x = Math.min(a.x, b.x) - spacing;
  // Keep the attachment dot clear of a card even when branches cross behind it.
  for (const box of boxes) {
    if (y >= box.top - bracketClearance && y <= box.bottom + bracketClearance
        && x >= box.left - bracketClearance && x <= box.right + bracketClearance) x = box.left - spacing;
  }
  return { x, y };
}

function intersection(a, b) {
  const area = {
    left: Math.max(a.left, b.left), right: Math.min(a.right, b.right),
    top: Math.max(a.top, b.top), bottom: Math.min(a.bottom, b.bottom),
  };
  return area.right >= area.left && area.bottom >= area.top ? area : null;
}

function onlyAt(area, point) {
  return area.left === point.x && area.right === point.x
    && area.top === point.y && area.bottom === point.y;
}

/** Ignore the shared endpoint between a parent and its child. */
export function layoutOverlaps(forest, points, width, height, spacing) {
  return countConflicts(forest, points, width, height, spacing, true) > 0;
}

export function layoutConflictCount(forest, points, width, height, spacing) {
  return countConflicts(forest, points, width, height, spacing, false);
}

function countConflicts(forest, points, width, height, spacing, stopAtFirst) {
  const boxes = cardBoxes(connectedCards(forest, points), width, height);
  const branches = [];
  let count = 0;
  function recordConflict() {
    count++;
    return stopAtFirst;
  }
  function trace(tree) {
    if (typeof tree === 'string') return points.get(tree);
    const [a, b] = tree.map(trace);
    const point = bracketPoint(a, b, boxes, spacing);
    const segments = [
      { left: point.x, right: a.x, top: a.y, bottom: a.y },
      { left: point.x, right: b.x, top: b.y, bottom: b.y },
      { left: point.x, right: point.x, top: Math.min(a.y, b.y), bottom: Math.max(a.y, b.y) },
    ];
    branches.push({ point, children: [a, b], segments });
    return point;
  }
  forest.forEach(trace);

  for (let i = 0; i < boxes.length; i++) {
    for (let j = i + 1; j < boxes.length; j++) {
      const area = intersection(boxes[i], boxes[j]);
      if (area && area.left < area.right && area.top < area.bottom && recordConflict()) return count;
    }
  }

  for (let i = 0; i < branches.length; i++) {
    const branch = branches[i];
    if ((branch.point.x < 0 || branch.children[0].y === branch.children[1].y) && recordConflict()) return count;
    for (const segment of branch.segments) {
      for (const box of boxes) {
        const area = intersection(segment, box);
        if (area && !(branch.children.includes(box.point) && onlyAt(area, box.point)) && recordConflict()) return count;
      }
      for (let j = 0; j < i; j++) {
        const other = branches[j];
        for (const otherSegment of other.segments) {
          const area = intersection(segment, otherSegment);
          if (area && !(branch.children.includes(other.point) && onlyAt(area, other.point)) && recordConflict()) return count;
        }
      }
    }
  }
  return count;
}
