import { cladeKey, leafIds, topologyKey } from './tree.mjs';
import { bracketPoint, cardBoxes, connectedCards, layoutOverlaps } from './board-geometry.mjs';
import { untangleCards } from './untangle.mjs';
import { clamp, createCamera } from './board-camera.mjs';
import { arrangeConnection } from './connection-layout.mjs';

const svgNamespace = 'http://www.w3.org/2000/svg';
const padding = 12;

function element(tag, className, text) {
  const item = document.createElement(tag);
  item.className = className;
  if (text) item.textContent = text;
  return item;
}

function svgElement(tag, attributes) {
  const item = document.createElementNS(svgNamespace, tag);
  Object.entries(attributes).forEach(([name, value]) => item.setAttribute(name, value));
  return item;
}

function place(item, x, y) {
  item.style.left = `${x}px`;
  item.style.top = `${y}px`;
}

function ringRadii(points, preferredX, cardWidth, cardHeight) {
  let ratio = 0;
  for (let i = 0; i < points.length; i++) {
    for (let j = i + 1; j < points.length; j++) {
      const dx = Math.abs(points[i].x - points[j].x);
      const dy = Math.abs(points[i].y - points[j].y);
      ratio = Math.max(ratio, 1 / Math.max(dx, dy));
    }
  }
  const radiusX = Math.max(preferredX, ratio * (cardWidth + padding));
  let radiusY = Math.min(radiusX, 225);
  for (let i = 0; i < points.length; i++) {
    for (let j = i + 1; j < points.length; j++) {
      if (Math.abs(points[i].x - points[j].x) * radiusX >= cardWidth + padding - 0.001) continue;
      radiusY = Math.max(radiusY, (cardHeight + padding) / Math.abs(points[i].y - points[j].y));
    }
  }
  return { radiusX, radiusY };
}

function panDuringDrag(viewport, camera, getPointer, update) {
  const margin = 64;
  let frame;
  function edgeStep(value, low, high) {
    if (high <= low) return 0;
    const inset = Math.min(margin, (high - low) / 3);
    if (value < low + inset) return -clamp((low + inset - value) / 3, 0, 22);
    if (value > high - inset) return clamp((value - high + inset) / 3, 0, 22);
    return 0;
  }
  function step() {
    const { clientX, clientY } = getPointer();
    const bounds = viewport.getBoundingClientRect();
    const dx = edgeStep(clientX, bounds.left, bounds.right);
    const dy = edgeStep(clientY, Math.max(0, bounds.top), Math.min(window.innerHeight, bounds.bottom));
    if (dx || dy) {
      const before = camera.get();
      camera.translate(-dx, -dy);
      const after = camera.get();
      if (before.x !== after.x || before.y !== after.y) update();
    }
    frame = requestAnimationFrame(step);
  }
  frame = requestAnimationFrame(step);
  return () => cancelAnimationFrame(frame);
}

function treeDepth(tree) {
  return Array.isArray(tree) ? 1 + Math.max(...tree.map(treeDepth)) : 0;
}

export function createBoard({ viewport, surface, lines, items }, callbacks) {
  const cards = new Map();
  const controls = element('div', 'board-controls');
  items.append(controls);
  const dotTrees = new Map();
  let state;
  let connection;
  let lastTap;
  let ringPoints = [];
  let overview = true;
  let savedViews = {};
  let finishCardDrag;
  let animation;
  let morphForest;
  let pendingFocus;
  let bounds;
  let world;
  const camera = createCamera(viewport, surface, {
    editing: () => Boolean(connection || finishCardDrag),
    interrupt() {
      stopAnimation();
      clearConnection();
      if (finishCardDrag) finishCardDrag();
      overview = false;
    },
    changed: callbacks.zoomed,
    world: () => world,
  });

  function dimensions() {
    const visibleWidth = viewport.clientWidth;
    const compact = visibleWidth < 420;
    const card = cards.values().next().value;
    const cardWidth = card.offsetWidth;
    const cardHeight = card.offsetHeight;
    const branchWidth = compact ? 12 : 23;
    const margin = branchWidth * (state.roster.length - 1) + padding;
    const preferredX = Math.min(225 + Math.max(0, ringPoints.length - 6) * 24,
      (visibleWidth - cardWidth - 2 * margin) / 2);
    const { radiusX, radiusY } = ringRadii(ringPoints, preferredX, cardWidth, cardHeight);
    const width = state.solution ? visibleWidth : Math.max(visibleWidth, 2 * radiusX + cardWidth + 2 * margin);
    const extent = Math.max(1, width - cardWidth - 2 * margin);
    const size = cardWidth * 100;
    const origin = size / 2 - width / 2;
    const originY = size / 2 - radiusY - cardHeight / 2 - padding;
    return {
      width, cardWidth, cardHeight, branchWidth, margin, extent, radiusX, radiusY, origin, originY,
      world: { left: 0, top: 0, right: size, bottom: size },
      minX: margin, minY: padding, maxX: size - cardWidth - padding, maxY: size - cardHeight - padding,
    };
  }

  function initialPosition(index, layout) {
    const point = ringPoints[index];
    return { x: 0.5 + point.x * layout.radiusX / layout.extent, y: padding + (1 + point.y) * layout.radiusY };
  }

  function cardPosition(id, index, layout = dimensions()) {
    const point = state.positions[id] || initialPosition(index, layout);
    return {
      x: clamp(layout.origin + layout.margin + point.x * layout.extent + (point.extraX || 0), layout.minX, layout.maxX),
      y: clamp(layout.originY + point.y, layout.minY, layout.maxY),
    };
  }

  function moveCard(id, x, y) {
    const layout = dimensions();
    state.positions[id] = savedPosition(x, y, layout, true);
    draw(false);
  }

  function savedPosition(x, y, layout, manual = false) {
    const localX = clamp(x, layout.minX, layout.maxX) - layout.origin - layout.margin;
    const fraction = clamp(localX / layout.extent, 0, 1);
    return {
      x: fraction,
      extraX: localX - fraction * layout.extent,
      y: clamp(y, layout.minY, layout.maxY) - layout.originY,
      manual,
    };
  }

  function layoutConnection(branch, forest, anchor = null) {
    const layout = dimensions();
    const points = cardPositions(layout);
    const manualIds = new Set(Object.keys(state.positions).filter(id => state.positions[id].manual));
    const [first] = leafIds(branch);
    const component = forest.find(tree => leafIds(tree).includes(first));
    const arranged = arrangeConnection(branch, points, manualIds, {
      ...layout, forest, component, anchor, alignPair: anchor === null,
      aspectRatio: viewport.clientWidth / viewport.clientHeight,
    });
    let updated = state.positions;
    arranged.forEach((point, id) => {
      const previous = points.get(id);
      if (Math.abs(point.x - previous.x) < 0.01 && Math.abs(point.y - previous.y) < 0.01) return;
      if (updated === state.positions) updated = Object.assign(Object.create(null), state.positions);
      updated[id] = savedPosition(point.x, point.y, layout, manualIds.has(id));
    });
    return updated;
  }

  function untangle() {
    const layout = dimensions();
    const { cardWidth, cardHeight, branchWidth } = layout;
    const forest = state.forest.filter(Array.isArray);
    const points = connectedCards(state.forest, cardPositions(layout));
    function overlaps(forest, positions) {
      const centers = new Map(Array.from(positions, ([id, point]) => [
        id, { x: point.x, y: point.y + cardHeight / 2 },
      ]));
      return layoutOverlaps(forest, centers, cardWidth, cardHeight, branchWidth);
    }
    if (!overlaps(forest, points)) return null;

    const rowGap = cardHeight + 8;
    const top = clamp(Math.min(...Array.from(points.values(), p => p.y)),
      layout.minY, layout.maxY - (points.size - 1) * rowGap);
    let ordered = untangleCards(Array.from(points.keys()), points, rowGap, top, layout.maxY);
    const cladeLayout = untangleCards(forest, points, rowGap, top, layout.maxY);
    if (overlaps(forest, ordered)) {
      ordered = cladeLayout;
      for (const tree of forest) {
        if (typeof tree === 'string') continue;
        const component = new Map(leafIds(tree).map(id => [id, ordered.get(id)]));
        if (!overlaps([tree], component)) continue;
        // Line up just this clade if its original x positions still cause crossings.
        const xValues = Array.from(component.values(), point => point.x).sort((a, b) => a - b);
        const x = xValues[Math.floor(xValues.length / 2)];
        for (const point of component.values()) point.x = x;
      }
    }

    const columns = Array.from(points.values(), p => p.x);
    const centerX = (Math.min(...columns) + Math.max(...columns)) / 2;
    const leftX = Math.max(layout.margin, centerX - (cardWidth + 8) / 2);
    const rightX = leftX + cardWidth + 8;
    const staggered = new Map(Array.from(cladeLayout.keys(), (id, index) => [id, {
      x: index % 2 ? rightX : leftX,
      y: top + index * cardHeight * 0.64,
    }]));
    function fittedScale(candidate) {
      const entries = Array.from(candidate.values());
      const xs = entries.map(point => point.x);
      const ys = entries.map(point => point.y);
      return camera.fit({
        left: Math.min(...xs) - branchWidth * Math.max(...forest.map(treeDepth)),
        right: Math.max(...xs) + cardWidth,
        top: Math.min(...ys), bottom: Math.max(...ys) + cardHeight,
      }).scale;
    }
    const tangled = overlaps(forest, ordered);
    if ((tangled || fittedScale(staggered) > fittedScale(ordered) * 1.08)
        && !overlaps(forest, staggered)) {
      ordered = staggered;
    } else if (tangled) {
      const x = Math.max(layout.margin, centerX);
      ordered = new Map(Array.from(cladeLayout.keys(), (id, index) => [id, { x, y: top + index * rowGap }]));
    }

    const xs = Array.from(ordered.values(), point => point.x);
    const ys = Array.from(ordered.values(), point => point.y);
    const dx = clamp(0, layout.minX - Math.min(...xs), layout.maxX - Math.max(...xs));
    const dy = clamp(0, layout.minY - Math.min(...ys), layout.maxY - Math.max(...ys));
    const updated = Object.assign(Object.create(null), state.positions);
    for (const [id, point] of ordered) {
      const original = points.get(id);
      if (point.x + dx !== original.x || point.y + dy !== original.y) {
        updated[id] = savedPosition(point.x + dx, point.y + dy, layout, state.positions[id] && state.positions[id].manual);
      }
    }
    return updated;
  }

  function cardPositions(layout = dimensions()) {
    return new Map(state.roster.map(({ id }, index) => [id, cardPosition(id, index, layout)]));
  }

  function displayedPositions() {
    return new Map(Array.from(cards, ([id, card]) => [id, {
      x: parseFloat(card.style.left),
      y: parseFloat(card.style.top),
    }]));
  }

  function solutionLayout(layout) {
    const root = state.forest[0];
    const depth = treeDepth(root);
    const diagramWidth = Math.min(layout.width, layout.cardWidth + 2 * padding + depth * 96);
    const x = layout.origin + (layout.width + diagramWidth) / 2 - layout.cardWidth - padding;
    const ids = leafIds(root);
    const rowHeight = layout.cardHeight + 26;
    const y = (layout.world.bottom - (ids.length - 1) * rowHeight - layout.cardHeight) / 2;
    return {
      branchWidth: (diagramWidth - layout.cardWidth - 2 * padding) / depth,
      positions: new Map(ids.map((id, index) => [id, { x, y: y + index * rowHeight }])),
    };
  }

  function makeCard(entry, index) {
    const card = element('div', 'tree-card');
    card.dataset.leaf = entry.id;
    const handle = element('button', 'card-move');
    handle.type = 'button';
    card.append(handle);
    if (entry.photo) {
      const image = element('img', 'species-photo');
      image.src = entry.photo.src;
      image.alt = '';
      image.draggable = false;
      if (entry.framing) {
        if (entry.framing.position) image.style.objectPosition = entry.framing.position;
        if (entry.framing.fit) image.style.objectFit = entry.framing.fit;
      }
      const zoom = element('button', 'photo-zoom');
      zoom.type = 'button';
      zoom.setAttribute('aria-label', `Enlarge photo of ${entry.common}`);
      zoom.setAttribute('aria-haspopup', 'dialog');
      const icon = svgElement('svg', { viewBox: '0 0 24 24', width: '17', height: '17', 'aria-hidden': 'true' });
      icon.append(svgElement('circle', { cx: 10, cy: 10, r: 5.5 }),
        svgElement('path', { d: 'M 14 14 L 20 20' }));
      zoom.append(icon);
      zoom.addEventListener('click', () => callbacks.showPhoto(entry));
      image.addEventListener('error', () => {
        image.remove();
        zoom.remove();
      });
      handle.append(image);
      card.append(zoom);
    }
    const name = element('span', 'card-name');
    const title = element('strong', '', entry.common);
    if (entry.extinct) {
      const mark = element('span', 'extinct-mark', ' †');
      mark.title = 'Extinct';
      mark.setAttribute('aria-hidden', 'true');
      handle.setAttribute('aria-label', `${entry.common}, ${entry.scientific}, extinct`);
      title.append(mark);
    }
    name.append(title, element('i', '', entry.scientific));
    handle.append(name);

    let drag;
    function followCard() {
      const cursor = camera.worldPoint(drag);
      moveCard(entry.id, drag.point.x + cursor.x - drag.origin.x, drag.point.y + cursor.y - drag.origin.y);
    }
    handle.addEventListener('pointerdown', event => {
      if (state.finished || !event.isPrimary || event.button !== 0 || drag) return;
      stopAnimation();
      const point = cardPosition(entry.id, index);
      overview = false;
      drag = { pointer: event.pointerId, x: event.clientX, y: event.clientY, point, origin: camera.worldPoint(event) };
      finishCardDrag = finishDrag;
      handle.setPointerCapture(event.pointerId);
    });
    handle.addEventListener('pointermove', event => {
      if (!drag || event.pointerId !== drag.pointer) return;
      drag.clientX = event.clientX;
      drag.clientY = event.clientY;
      if (!drag.stopScroll) {
        if (Math.hypot(drag.clientX - drag.x, drag.clientY - drag.y) < 5) return;
        drag.stopScroll = panDuringDrag(viewport, camera, () => drag, followCard);
      }
      followCard();
    });
    function finishDrag(repair = false) {
      const stopScroll = drag.stopScroll;
      if (stopScroll) stopScroll();
      drag = null;
      finishCardDrag = null;
      if (stopScroll) {
        draw();
        callbacks.moved(repair ? entry.id : null);
      }
    }
    function release(event) {
      if (drag && event.pointerId === drag.pointer) finishDrag(event.type === 'pointerup');
    }
    handle.addEventListener('pointerup', release);
    handle.addEventListener('pointercancel', release);
    handle.addEventListener('lostpointercapture', release);
    handle.addEventListener('keydown', event => {
      if (state.finished) return;
      const directions = { ArrowUp: [0, -16], ArrowDown: [0, 16], ArrowLeft: [-16, 0], ArrowRight: [16, 0] };
      const direction = directions[event.key];
      if (!direction) return;
      event.preventDefault();
      stopAnimation();
      overview = false;
      const point = cardPosition(entry.id, index);
      moveCard(entry.id, point.x + direction[0], point.y + direction[1]);
      draw();
      callbacks.moved(entry.id);
    });
    return card;
  }

  function nameOf(tree) {
    return leafIds(tree).map(id => state.names.get(id)).join(', ');
  }

  function clearConnection() {
    if (!connection) return;
    connection.line.remove();
    if (connection.stopScroll) connection.stopScroll();
    if (connection.target) connection.target.classList.remove('drop-target');
    connection.source.classList.remove('connecting');
    connection = null;
  }

  function portFor(tree) {
    for (const [dot, node] of dotTrees) if (node === tree) return dot;
  }

  function addDot({ tree, x, y, mark, confirmed }) {
    const isBracket = Array.isArray(tree);
    const canDisconnect = isBracket || !state.forest.includes(tree);
    const dot = element('button', 'tree-port');
    if (!isBracket && (morphForest || state.forest).includes(tree)) dot.classList.add('loose-port');
    if (confirmed) dot.classList.add('confirmed-subtree');
    if (mark === 'partial') dot.classList.add('partial');
    dot.type = 'button';
    dot.dataset.port = cladeKey(tree);
    dot.dataset.kind = isBracket ? 'bracket' : 'card';
    const hint = mark === 'partial' ? ', right species, check the splits'
      : confirmed ? ', in a correct clade' : '';
    dot.setAttribute('aria-label', `${isBracket ? 'Bracket' : 'Card'} connection for ${nameOf(tree)}${hint}`);
    dot.setAttribute('aria-pressed', state.selection === tree);
    dotTrees.set(dot, tree);
    place(dot, x, y);
    controls.append(dot);

    dot.addEventListener('pointerdown', event => {
      if (!event.isPrimary || event.button !== 0 || connection) return;
      // Interrupting a morph replaces the old tree's controls. Capture on
      // the corresponding live port so the next drag uses the settled tree.
      stopAnimation();
      const source = portFor(tree);
      if (!source) return;
      source.setPointerCapture(event.pointerId);
      const line = svgElement('path', { class: 'connection-preview' });
      lines.append(line);
      connection = {
        pointer: event.pointerId, source, line, target: null, moved: false,
        startX: event.clientX, startY: event.clientY
      };
    });
    function targetAt(event) {
      const hit = document.elementFromPoint(event.clientX, event.clientY);
      const target = hit && hit.closest('.tree-port');
      if (dotTrees.has(target)) return target === dot ? null : target;
      if (!hit || !viewport.contains(hit) || hit.closest('.board-zoom, .auto-untangle')) return null;
      let nearest = null;
      let radius = 20;
      for (const candidate of dotTrees.keys()) {
        if (candidate === dot) continue;
        const rect = candidate.getBoundingClientRect();
        const distance = Math.hypot(event.clientX - rect.left - rect.width / 2,
          event.clientY - rect.top - rect.height / 2);
        if (distance < radius) {
          nearest = candidate;
          radius = distance;
        }
      }
      return nearest;
    }
    function followConnection() {
      dot.classList.add('connecting');
      const target = targetAt(connection);
      if (connection.target) connection.target.classList.remove('drop-target');
      connection.target = target;
      if (target) target.classList.add('drop-target');
      const cursor = camera.worldPoint(connection);
      const endX = target ? parseFloat(target.style.left) : cursor.x;
      const endY = target ? parseFloat(target.style.top) : cursor.y;
      connection.line.setAttribute('d', `M ${x} ${y} L ${endX} ${endY}`);
    }
    dot.addEventListener('pointermove', event => {
      if (!connection || event.pointerId !== connection.pointer) return;
      connection.clientX = event.clientX;
      connection.clientY = event.clientY;
      if (!connection.moved) {
        if (Math.hypot(event.clientX - connection.startX, event.clientY - connection.startY) < 5) return;
        connection.moved = true;
        connection.stopScroll = panDuringDrag(viewport, camera, () => connection, () => {
          overview = false;
          followConnection();
        });
      }
      followConnection();
    });
    dot.addEventListener('pointerup', event => {
      if (!connection || event.pointerId !== connection.pointer) return;
      const moved = connection.moved;
      const target = moved && targetAt(event);
      clearConnection();
      if (moved) {
        lastTap = null;
        if (target) callbacks.join(tree, dotTrees.get(target));
      } else if (event.pointerType === 'touch' && canDisconnect && document.elementFromPoint(event.clientX, event.clientY) === dot) {
        const now = performance.now();
        if (lastTap && lastTap.dot === dot && now - lastTap.time < 400) {
          lastTap = null;
          callbacks.disconnect(tree);
        } else lastTap = { dot, time: now };
      }
    });
    for (const eventType of ['pointercancel', 'lostpointercapture']) {
      dot.addEventListener(eventType, event => {
        if (connection && connection.pointer === event.pointerId) clearConnection();
      });
    }
    dot.addEventListener('dblclick', () => {
      if (canDisconnect && dot.isConnected) callbacks.disconnect(tree);
    });
    dot.addEventListener('click', event => {
      if (event.detail === 0 && dot.isConnected) callbacks.select(tree);
    });
    dot.addEventListener('keydown', event => {
      if (canDisconnect && (event.key === 'Delete' || event.key === 'Backspace')) {
        event.preventDefault();
        callbacks.disconnect(tree);
      }
    });
  }

  function draw(updateControls = true, preview, solutionProgress = 1) {
    if (!state) return;
    clearConnection();
    surface.toggleAttribute('data-solution', state.solution);
    const layout = dimensions();
    world = layout.world;
    const solution = state.solution ? solutionLayout(layout) : null;
    const positions = preview || (solution ? solution.positions : cardPositions(layout));
    bounds = { left: Infinity, right: -Infinity, top: Infinity, bottom: -Infinity };
    const leafPoints = new Map();
    state.roster.forEach(entry => {
      const card = cards.get(entry.id);
      const point = positions.get(entry.id);
      card.classList.toggle('loose-card', (morphForest || state.forest).includes(entry.id));
      place(card, point.x, point.y);
      bounds.left = Math.min(bounds.left, point.x);
      bounds.right = Math.max(bounds.right, point.x + layout.cardWidth);
      bounds.top = Math.min(bounds.top, point.y);
      bounds.bottom = Math.max(bounds.bottom, point.y + layout.cardHeight);
      const y = point.y + layout.cardHeight / 2;
      leafPoints.set(entry.id, { x: point.x, y, firstY: y, lastY: y });
      card.querySelector('.card-move').disabled = state.finished;
    });
    lines.replaceChildren();
    const boxesFor = forest => cardBoxes(connectedCards(forest, leafPoints), layout.cardWidth, layout.cardHeight);
    let boxes = boxesFor(morphForest || state.forest);
    const dots = [];
    const labels = [];
    let measuring = morphForest && !preview;
    function trace(tree, confirmed = false) {
      if (typeof tree === 'string') {
        const point = leafPoints.get(tree);
        point.confirmed = confirmed;
        return point;
      }
      const mark = !state.solution && state.feedback.get(topologyKey(tree));
      confirmed = confirmed || mark === 'complete';
      const [a, b] = tree.map(child => trace(child, confirmed));
      const point = solution
        ? { x: Math.min(a.x, b.x) - solution.branchWidth, y: (a.lastY + b.firstY) / 2, firstY: a.firstY, lastY: b.lastY }
        : bracketPoint(a, b, boxes, layout.branchWidth);
      if (state.solution && preview) {
        const start = bracketPoint(a, b, boxes, layout.branchWidth);
        point.x = start.x + (point.x - start.x) * solutionProgress;
        point.y = start.y + (point.y - start.y) * solutionProgress;
      }
      bounds.left = Math.min(bounds.left, point.x);
      if (measuring) return point;
      const high = Math.min(a.y, b.y);
      const low = Math.max(a.y, b.y);
      const bracket = svgElement('path', {
        class: `tree-line${state.finished ? '' : ' editable'}${confirmed ? ' confirmed-subtree' : ''}`,
        d: `M ${a.x} ${a.y} H ${point.x} M ${point.x} ${high} V ${low} M ${point.x} ${b.y} H ${b.x}`
      });
      if (!state.finished) bracket.addEventListener('dblclick', () => callbacks.disconnect(tree));
      lines.append(bracket);
      if (state.finished && mark === 'partial') {
        lines.append(svgElement('circle', {
          class: `tree-ring ${mark}`, cx: point.x, cy: point.y, r: 9
        }));
      }
      if (state.finished) {
        lines.append(svgElement('circle', {
          class: confirmed ? 'tree-dot confirmed-subtree' : 'tree-dot', cx: point.x, cy: point.y, r: 4
        }));
        const name = state.solution && state.labels.get(cladeKey(tree));
        if (name) labels.push({ name, ...point });
      } else dots.push({ tree, ...point, mark, confirmed });
      return point;
    }

    // Include the final bracket in the camera fit without painting it yet.
    if (measuring) {
      const visibleBoxes = boxes;
      boxes = boxesFor(state.forest);
      state.forest.forEach(tree => trace(tree));
      boxes = visibleBoxes;
      measuring = false;
    }
    (morphForest || state.forest).forEach(tree => trace(tree));
    if (state.finished && !state.solution) {
      leafPoints.forEach(point => {
        if (point.confirmed) lines.append(svgElement('circle', {
          class: 'tree-dot confirmed-subtree', cx: point.x, cy: point.y, r: 4
        }));
      });
    }
    surface.style.width = `${layout.world.right}px`;
    surface.style.height = `${layout.world.bottom}px`;
    if (preview) {
      const points = new Map(leafPoints);
      dots.forEach(point => points.set(point.tree, point));
      dotTrees.forEach((tree, dot) => {
        const point = points.get(tree);
        if (point) place(dot, point.x, point.y);
      });
      return;
    }
    if (!updateControls) {
      controls.hidden = true;
      return;
    }
    controls.replaceChildren();
    dotTrees.clear();
    lastTap = null;
    controls.hidden = false;
    if (state.solution) controls.setAttribute('aria-hidden', 'true');
    else controls.removeAttribute('aria-hidden');
    for (const { name, x, y } of labels) {
      const label = element('span', 'clade-label', name);
      place(label, x + 7, y);
      label.style.maxWidth = `${layout.origin + layout.width - x - 10}px`;
      controls.append(label);
    }
    if (state.finished) return;

    leafPoints.forEach((point, tree) => addDot({ tree, ...point }));
    dots.forEach(addDot);
  }

  function stopAnimation() {
    if (!animation) return;
    cancelAnimationFrame(animation);
    animation = null;
    morphForest = null;
    pendingFocus = null;
    controls.classList.remove('revealing-solution');
    draw();
  }

  function animateLayout(from, movingTree) {
    const to = state.solution ? solutionLayout(dimensions()).positions : cardPositions();
    const startView = camera.get();
    const endView = movingTree ? (overview ? camera.reveal(bounds) : startView)
      : camera.fit(bounds, Math.max(1, startView.scale));
    const travel = Math.max(...Array.from(to, ([id, goal]) => {
      const start = from.get(id);
      return Math.hypot(goal.x - start.x, goal.y - start.y);
    })) * startView.scale;
    const duration = movingTree ? clamp(720 + travel - 64, 720, 1150) : 380;
    if (!movingTree) overview = true;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      if (morphForest) {
        morphForest = null;
        draw();
      }
      camera.set(endView);
      return;
    }
    if (state.solution) controls.classList.add('revealing-solution');

    const started = performance.now();
    function frame(now) {
      const elapsed = Math.min(1, (now - started) / duration);
      const progress = elapsed * elapsed * (3 - 2 * elapsed);
      const mix = (a, b) => a + (b - a) * progress;
      if (elapsed === 1) {
        animation = null;
        morphForest = null;
        if (state.solution) {
          draw(false, to);
          controls.classList.remove('revealing-solution');
        } else draw();
        camera.set(endView);
        if (pendingFocus) {
          const candidate = portFor(pendingFocus);
          pendingFocus = null;
          if (candidate) candidate.focus({ preventScroll: true });
        }
        return;
      }
      const preview = new Map(Array.from(to, ([id, goal]) => {
        const start = from.get(id);
        return [id, { x: mix(start.x, goal.x), y: mix(start.y, goal.y) }];
      }));
      draw(false, preview, progress);
      // Interpolate the viewport edges in board coordinates to keep the cards framed.
      const scale = 1 / mix(1 / startView.scale, 1 / endView.scale);
      camera.set({
        x: scale * mix(startView.x / startView.scale, endView.x / endView.scale),
        y: scale * mix(startView.y / startView.scale, endView.y / endView.scale),
        scale,
      });
      animation = requestAnimationFrame(frame);
    }
    frame(started);
  }

  let lastWidth;
  let lastHeight;
  new ResizeObserver(() => {
    const width = viewport.clientWidth;
    const height = viewport.clientHeight;
    if (!state || !width || (width === lastWidth && height === lastHeight)) return;
    stopAnimation();
    draw();
    if (overview || lastWidth === undefined) camera.set(camera.fit(bounds));
    else camera.translate((width - lastWidth) / 2, (height - lastHeight) / 2);
    lastWidth = width;
    lastHeight = height;
  }).observe(viewport);

  surface.addEventListener('focusin', event => {
    if (animation || !event.target.matches(':focus-visible')) return;
    const frame = viewport.getBoundingClientRect();
    const target = event.target.getBoundingClientRect();
    const inset = 8;
    const dx = Math.max(0, frame.left + inset - target.left) - Math.max(0, target.right - frame.right + inset);
    const dy = Math.max(0, frame.top + inset - target.top) - Math.max(0, target.bottom - frame.bottom + inset);
    if (dx || dy) {
      overview = false;
      camera.translate(dx, dy);
    }
  });

  return {
    untangle,
    layoutConnection,
    frame() {
      stopAnimation();
      animateLayout(cardPositions());
    },
    render(next, resetView = false, animate = false, movingTree = null) {
      const changedRoster = !state || state.roster !== next.roster;
      const changedView = !changedRoster && state.solution !== next.solution;
      const from = animate && !changedRoster ? displayedPositions() : null;
      stopAnimation();
      morphForest = from && movingTree && state.forest !== next.forest ? state.forest : null;
      if (changedView && !resetView) savedViews[Number(state.solution)] = { view: camera.get(), overview };
      state = next;
      if (changedRoster || resetView) savedViews = {};
      if (changedRoster) {
        ringPoints = state.roster.map((_, i) => {
          const angle = -5 * Math.PI / 12 + i * 2 * Math.PI / state.roster.length;
          return { x: Math.cos(angle), y: Math.sin(angle) };
        });
        cards.forEach(card => card.remove());
        cards.clear();
        state.roster.forEach((entry, index) => {
          const card = makeCard(entry, index);
          cards.set(entry.id, card);
          items.insertBefore(card, controls);
        });
      }
      draw();
      if (!from && (changedRoster || changedView || resetView)) {
        const previous = savedViews[Number(state.solution)];
        overview = previous ? previous.overview : true;
        camera.set(overview ? camera.fit(bounds) : previous.view);
      }
      if (from) animateLayout(from, movingTree);
    },
    zoomBy: camera.zoomBy,
    focus(tree) {
      if (animation && morphForest) { pendingFocus = tree; return; }
      const candidate = portFor(tree);
      if (candidate) candidate.focus({ preventScroll: true });
    }
  };
}
