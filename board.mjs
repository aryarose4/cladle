import { cladeKey, leafIds, topologyKey } from './tree.mjs';

const svgNamespace = 'http://www.w3.org/2000/svg';
const padding = 12;

function clamp(value, min, max) {
  return Math.max(min, Math.min(max, value));
}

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

function ringRadius(points, radiusX, cardWidth, cardHeight) {
  let radiusY = Math.min(radiusX, 225);
  for (let i = 0; i < points.length; i++) {
    for (let j = i + 1; j < points.length; j++) {
      const dx = Math.abs(points[i].x - points[j].x) * radiusX;
      if (dx >= cardWidth + padding) continue;
      const dy = Math.abs(points[i].y - points[j].y);
      radiusY = Math.max(radiusY, (cardHeight + padding) / dy);
    }
  }
  return radiusY;
}

function scrollDuringDrag(getY, update) {
  const margin = 64;
  let frame;
  function scroll() {
    const y = getY();
    let step = 0;
    if (y < margin) step = -clamp((margin - y) / 3, 0, 22);
    else if (y > window.innerHeight - margin) step = clamp((y - window.innerHeight + margin) / 3, 0, 22);
    const before = window.scrollY;
    if (step) window.scrollBy(0, step);
    if (window.scrollY !== before) update();
    frame = requestAnimationFrame(scroll);
  }
  frame = requestAnimationFrame(scroll);
  return () => cancelAnimationFrame(frame);
}

function bracketPoint(a, b, boxes, spacing) {
  const y = (a.y + b.y) / 2;
  let x = Math.min(a.x, b.x) - spacing;
  // Keep the attachment dot clear of a card even when the branches cross behind it.
  for (const box of boxes) {
    if (y >= box.top - 10 && y <= box.bottom + 10
        && x >= box.left - 10 && x <= box.right + 10) x = box.left - spacing;
  }
  return { x, y };
}

export function createBoard(surface, lines, items, callbacks) {
  const cards = new Map();
  const controls = element('div', 'board-controls');
  items.append(controls);
  const dotTrees = new Map();
  let state;
  let connection;
  let lastTap;
  let ringPoints = [];

  function dimensions() {
    const width = surface.clientWidth;
    const compact = width < 420;
    const card = cards.values().next().value;
    const cardWidth = card.offsetWidth;
    const cardHeight = card.offsetHeight;
    const branchWidth = compact ? 12 : 23;
    const margin = branchWidth * (state.roster.length - 1) + padding;
    const extent = Math.max(0, width - cardWidth - margin - padding);
    const radiusX = Math.min(225 + Math.max(0, ringPoints.length - 6) * 20, extent / 2);
    const radiusY = ringRadius(ringPoints, radiusX, cardWidth, cardHeight);
    const crowded = compact || radiusY > 395;
    return { cardWidth, cardHeight, branchWidth, margin, extent, crowded, radiusX, radiusY, twoColumns: extent >= cardWidth + 8 };
  }

  function initialPosition(index, layout) {
    const point = ringPoints[index];
    const centerY = (surface.clientHeight - layout.cardHeight) / 2;
    const row = layout.cardHeight + 12;
    if (layout.crowded) {
      const onRight = i => ringPoints[i].x >= 0;
      const right = onRight(index);
      const order = state.roster.map((_, i) => i)
        .filter(i => !layout.twoColumns || onRight(i) === right)
        .sort((a, b) => ringPoints[a].y - ringPoints[b].y);
      const offset = layout.twoColumns ? (right ? -16 : 16) : 0;
      return { x: Number(right), y: centerY + (order.indexOf(index) - (order.length - 1) / 2) * row + offset };
    }
    return { x: 0.5 + point.x * layout.radiusX / layout.extent, y: centerY + point.y * layout.radiusY };
  }

  function cardPosition(id, index, layout = dimensions()) {
    const point = state.positions[id] || initialPosition(index, layout);
    return {
      x: layout.margin + point.x * layout.extent,
      y: clamp(point.y, padding, surface.clientHeight - layout.cardHeight - padding)
    };
  }

  function moveCard(id, x, y) {
    const layout = dimensions();
    state.positions[id] = {
      x: layout.extent ? clamp((x - layout.margin) / layout.extent, 0, 1) : 0.5,
      y: clamp(y, padding, surface.clientHeight - layout.cardHeight - padding)
    };
    draw(false);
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
    name.append(element('strong', '', entry.common), element('i', '', entry.scientific));
    handle.append(name);

    let drag;
    function followCard() {
      const dx = drag.clientX - drag.x;
      const dy = drag.clientY - drag.y + window.scrollY - drag.scrollY;
      moveCard(entry.id, drag.point.x + dx, drag.point.y + dy);
    }
    handle.addEventListener('pointerdown', event => {
      if (!event.isPrimary || event.button !== 0 || drag) return;
      const point = cardPosition(entry.id, index);
      drag = { pointer: event.pointerId, x: event.clientX, y: event.clientY, point, scrollY: window.scrollY };
      handle.setPointerCapture(event.pointerId);
    });
    handle.addEventListener('pointermove', event => {
      if (!drag || event.pointerId !== drag.pointer) return;
      drag.clientX = event.clientX;
      drag.clientY = event.clientY;
      if (!drag.stopScroll) {
        if (Math.hypot(drag.clientX - drag.x, drag.clientY - drag.y) < 5) return;
        drag.stopScroll = scrollDuringDrag(() => drag.clientY, followCard);
      }
      followCard();
    });
    function release(event) {
      if (!drag || event.pointerId !== drag.pointer) return;
      const stopScroll = drag.stopScroll;
      if (stopScroll) stopScroll();
      drag = null;
      if (stopScroll) {
        draw();
        callbacks.moved();
      }
    }
    handle.addEventListener('pointerup', release);
    handle.addEventListener('pointercancel', release);
    handle.addEventListener('lostpointercapture', release);
    handle.addEventListener('keydown', event => {
      const directions = { ArrowUp: [0, -16], ArrowDown: [0, 16], ArrowLeft: [-16, 0], ArrowRight: [16, 0] };
      const direction = directions[event.key];
      if (!direction) return;
      event.preventDefault();
      const point = cardPosition(entry.id, index);
      moveCard(entry.id, point.x + direction[0], point.y + direction[1]);
      draw();
      callbacks.moved();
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

  function addDot({ tree, x, y, mark }) {
    const isBracket = Array.isArray(tree);
    const canDisconnect = isBracket || !state.forest.includes(tree);
    const dot = element('button', mark ? `tree-port ${mark}` : 'tree-port');
    dot.type = 'button';
    dot.dataset.port = cladeKey(tree);
    dot.dataset.kind = isBracket ? 'bracket' : 'card';
    const hint = mark === 'complete' ? ', correct clade' : mark === 'partial' ? ', right species, different splits' : '';
    dot.setAttribute('aria-label', `${isBracket ? 'Bracket' : 'Card'} connection for ${nameOf(tree)}${hint}`);
    dot.setAttribute('aria-pressed', state.selection === tree);
    dotTrees.set(dot, tree);
    place(dot, x, y);
    controls.append(dot);

    dot.addEventListener('pointerdown', event => {
      if (!event.isPrimary || event.button !== 0 || connection) return;
      dot.setPointerCapture(event.pointerId);
      const line = svgElement('path', { class: 'connection-preview' });
      lines.append(line);
      connection = {
        pointer: event.pointerId, source: dot, line, target: null, moved: false,
        startX: event.clientX, startY: event.clientY
      };
    });
    function targetAt(event) {
      const hit = document.elementFromPoint(event.clientX, event.clientY);
      const target = hit && hit.closest('.tree-port');
      if (dotTrees.has(target)) return target === dot ? null : target;
      if (!hit || !surface.contains(hit)) return null;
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
      const rectangle = lines.getBoundingClientRect();
      const endX = target ? parseFloat(target.style.left) : connection.clientX - rectangle.left;
      const endY = target ? parseFloat(target.style.top) : connection.clientY - rectangle.top;
      connection.line.setAttribute('d', `M ${x} ${y} L ${endX} ${endY}`);
    }
    dot.addEventListener('pointermove', event => {
      if (!connection || event.pointerId !== connection.pointer) return;
      connection.clientX = event.clientX;
      connection.clientY = event.clientY;
      if (!connection.moved) {
        if (Math.hypot(event.clientX - connection.startX, event.clientY - connection.startY) < 5) return;
        connection.moved = true;
        connection.stopScroll = scrollDuringDrag(() => connection.clientY, followConnection);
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

  function draw(updateControls = true) {
    if (!state) return;
    clearConnection();
    const layout = dimensions();
    const count = state.roster.length;
    const rows = layout.twoColumns ? Math.ceil(count / 2) : count;
    const height = layout.crowded
      ? rows * (layout.cardHeight + 12) + (layout.twoColumns ? 48 : 16)
      : 2 * layout.radiusY + layout.cardHeight + 2 * padding;
    surface.style.height = `${height}px`;
    const leafPoints = new Map();
    state.roster.forEach((entry, index) => {
      const card = cards.get(entry.id);
      const point = cardPosition(entry.id, index, layout);
      place(card, point.x, point.y);
      leafPoints.set(entry.id, { x: point.x, y: point.y + layout.cardHeight / 2 });
    });
    lines.replaceChildren();
    const boxes = Array.from(leafPoints.values(), ({ x, y }) => ({
      left: x, right: x + layout.cardWidth,
      top: y - layout.cardHeight / 2, bottom: y + layout.cardHeight / 2
    })).sort((a, b) => b.left - a.left);
    const dots = [];
    function trace(tree) {
      if (typeof tree === 'string') return leafPoints.get(tree);
      const [a, b] = tree.map(trace);
      const point = bracketPoint(a, b, boxes, layout.branchWidth);
      const mark = state.feedback.get(topologyKey(tree));
      const high = Math.min(a.y, b.y);
      const low = Math.max(a.y, b.y);
      const bracket = svgElement('path', {
        class: state.finished ? 'tree-line' : 'tree-line editable',
        d: `M ${a.x} ${a.y} H ${point.x} M ${point.x} ${high} V ${low} M ${point.x} ${b.y} H ${b.x}`
      });
      if (!state.finished) bracket.addEventListener('dblclick', () => callbacks.disconnect(tree));
      lines.append(bracket);
      if (state.finished && mark) {
        lines.append(svgElement('circle', {
          class: `tree-ring ${mark}`, cx: point.x, cy: point.y, r: 9
        }));
      }
      if (state.finished) {
        lines.append(svgElement('circle', { class: 'tree-dot', cx: point.x, cy: point.y, r: 4 }));
      } else dots.push({ tree, ...point, mark });
      return point;
    }

    state.forest.forEach(trace);
    if (!updateControls) {
      controls.hidden = true;
      return;
    }
    controls.replaceChildren();
    dotTrees.clear();
    lastTap = null;
    controls.hidden = false;
    if (state.finished) return;

    leafPoints.forEach((point, tree) => addDot({ tree, ...point }));
    dots.forEach(addDot);
  }

  new ResizeObserver(() => draw()).observe(surface);

  return {
    render(next) {
      const changedRoster = !state || state.roster !== next.roster;
      state = next;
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
    },
    focus(tree) {
      const candidate = Array.from(dotTrees).find(([, value]) => value === tree);
      if (candidate) candidate[0].focus({ preventScroll: true });
    }
  };
}
