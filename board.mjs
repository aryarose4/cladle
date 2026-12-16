import { cladeKey, leafIds } from './tree.mjs';

const svgNamespace = 'http://www.w3.org/2000/svg';
const cardWidth = 156;
const cardHeight = 64;
const sideMargin = 112;
const branchWidth = 21;
const rowHeight = 76;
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

function fork(a, b) {
  return { x: Math.min(a.x, b.x) - branchWidth, y: (a.y + b.y) / 2 };
}

function bindControl(button, activate) {
  button.addEventListener('click', () => {
    if (button.isConnected) activate();
  });
  button.addEventListener('touchend', event => {
    if (event.changedTouches.length !== 1 || event.touches.length) return;
    const { clientX, clientY } = event.changedTouches[0];
    if (button.isConnected && button.contains(document.elementFromPoint(clientX, clientY))) {
      event.preventDefault();
      activate();
    }
  }, { passive: false });
}

export function createBoard(surface, lines, items, callbacks) {
  const cards = new Map();
  const controls = element('div', 'board-controls');
  items.append(controls);
  let state;

  function extent() {
    return Math.max(0, surface.clientWidth - cardWidth - sideMargin - 8);
  }

  function cardPosition(id, index) {
    const point = state.positions[id] || { x: 0.7, y: padding + index * rowHeight };
    return {
      x: sideMargin + point.x * extent(),
      y: clamp(point.y, padding, surface.clientHeight - cardHeight - padding)
    };
  }

  function moveCard(id, x, y) {
    state.positions[id] = {
      x: extent() ? clamp((x - sideMargin) / extent(), 0, 1) : 1,
      y: clamp(y, padding, surface.clientHeight - cardHeight - padding)
    };
    draw(false);
  }

  function makeCard(entry, index) {
    const card = element('button', 'tree-card');
    card.type = 'button';
    card.dataset.leaf = entry.id;
    if (entry.photo) {
      const image = element('img', 'species-photo');
      image.src = entry.photo.src;
      image.alt = '';
      image.draggable = false;
      image.addEventListener('error', () => image.remove());
      card.append(image);
    }
    const name = element('span', 'card-name');
    name.append(element('strong', '', entry.common), element('i', '', entry.scientific));
    card.append(name);

    let drag;
    let suppressClick = false;
    card.addEventListener('pointerdown', event => {
      if (event.button !== 0 || drag) return;
      const point = cardPosition(entry.id, index);
      drag = { pointer: event.pointerId, x: event.clientX, y: event.clientY, point, moved: false };
      suppressClick = false;
      card.setPointerCapture(event.pointerId);
    });
    card.addEventListener('pointermove', event => {
      if (!drag || event.pointerId !== drag.pointer) return;
      const dx = event.clientX - drag.x;
      const dy = event.clientY - drag.y;
      if (!drag.moved && Math.hypot(dx, dy) < 5) return;
      drag.moved = true;
      moveCard(entry.id, drag.point.x + dx, drag.point.y + dy);
    });
    function release(event) {
      if (!drag || event.pointerId !== drag.pointer) return;
      suppressClick = drag.moved;
      drag = null;
      if (suppressClick) {
        draw();
        callbacks.moved();
      }
    }
    card.addEventListener('pointerup', release);
    card.addEventListener('pointercancel', release);
    card.addEventListener('lostpointercapture', release);
    card.addEventListener('click', event => {
      if (suppressClick && event.detail) {
        suppressClick = false;
        return;
      }
      if (state.forest.includes(entry.id) && !state.finished) callbacks.select(entry.id);
    });
    card.addEventListener('keydown', event => {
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

  function draw(updateControls = true) {
    if (!state) return;
    const leafPoints = new Map();
    state.roster.forEach((entry, index) => {
      const card = cards.get(entry.id);
      const point = cardPosition(entry.id, index);
      place(card, point.x, point.y);
      card.setAttribute('aria-pressed', state.selection.includes(entry.id));
      leafPoints.set(entry.id, { x: point.x, y: point.y + cardHeight / 2 });
    });
    lines.replaceChildren();
    const active = state.matched;

    function trace(tree, isRoot) {
      if (typeof tree === 'string') return leafPoints.get(tree);
      const [a, b] = tree.map(child => trace(child, false));
      const point = fork(a, b);
      const correct = active.includes(cladeKey(tree));
      const high = Math.min(a.y, b.y);
      const low = Math.max(a.y, b.y);
      lines.append(svgElement('path', {
        class: correct ? 'tree-line correct' : 'tree-line',
        d: `M ${a.x} ${a.y} H ${point.x} M ${point.x} ${high} V ${low} M ${point.x} ${b.y} H ${b.x}`
      }));
      if (!isRoot || state.finished) {
        lines.append(svgElement('circle', {
          class: correct ? 'tree-dot correct' : 'tree-dot',
          cx: point.x, cy: point.y, r: correct ? 5 : 3
        }));
      }
      return point;
    }

    const roots = state.forest.map(tree => ({ tree, ...trace(tree, true) }));
    if (!updateControls) {
      controls.hidden = true;
      return;
    }
    controls.replaceChildren();
    controls.hidden = false;
    if (state.finished) return;

    for (const endpoint of roots) {
      const { tree, x, y } = endpoint;
      if (typeof tree === 'string') continue;
      const correct = active.includes(cladeKey(tree));
      const port = element('button', correct ? 'tree-port correct' : 'tree-port', '●');
      port.type = 'button';
      port.dataset.port = cladeKey(tree);
      port.setAttribute('aria-label', `Select bracket for ${nameOf(tree)}${correct ? ', correct clade' : ''}`);
      port.setAttribute('aria-pressed', state.selection.includes(tree));
      bindControl(port, () => callbacks.select(tree));
      place(port, x, y);
      controls.append(port);
    }

    function addJoin(a, b) {
      const join = element('button', 'tree-join', '+');
      join.type = 'button';
      join.setAttribute('aria-label', `Join ${nameOf(a.tree)} with ${nameOf(b.tree)}`);
      join.title = join.getAttribute('aria-label');
      bindControl(join, () => callbacks.join(a.tree, b.tree));
      const point = fork(a, b);
      place(join, point.x, point.y);
      controls.append(join);
    }

    if (state.selection.length === 2) {
      const [a, b] = state.selection.map(tree => roots.find(root => root.tree === tree));
      addJoin(a, b);
    } else if (state.selection.length === 0) {
      roots.sort((a, b) => a.y - b.y || a.x - b.x);
      for (let i = 1; i < roots.length; i++) addJoin(roots[i - 1], roots[i]);
    }
  }

  new ResizeObserver(() => draw()).observe(surface);

  return {
    render(next) {
      const changedRoster = !state || state.roster !== next.roster;
      state = next;
      if (changedRoster) {
        cards.forEach(card => card.remove());
        cards.clear();
        surface.style.height = `${state.roster.length * rowHeight + 2 * padding}px`;
        state.roster.forEach((entry, index) => {
          const card = makeCard(entry, index);
          cards.set(entry.id, card);
          items.insertBefore(card, controls);
        });
      }
      draw();
    },
    focus(tree) {
      const candidate = typeof tree === 'string' ? cards.get(tree)
        : Array.from(controls.querySelectorAll('[data-port]'))
          .find(button => button.dataset.port === cladeKey(tree));
      if (candidate) candidate.focus({ preventScroll: true });
    }
  };
}
