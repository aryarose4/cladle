const maxScale = 3.2;
const gridStep = 30;
const gutter = 16;

export function clamp(value, min, max) {
  return Math.max(min, Math.min(max, value));
}

export function createCamera(viewport, surface, { editing, interrupt, changed, world }) {
  const zoomControls = viewport.querySelector('.board-zoom');
  const pointers = new Map();
  let panPointer;
  let pinching = false;
  let view = { x: 0, y: 0, scale: 1 };

  function minimumScale(bounds = world()) {
    if (!bounds) return 0.15;
    return Math.max(0.01, Math.min(1,
      (viewport.clientWidth - 2 * gutter) / (bounds.right - bounds.left),
      (zoomControls.offsetTop - 2 * gutter) / (bounds.bottom - bounds.top)));
  }

  function constrainOffset(offset, worldSize, viewportSize) {
    if (worldSize <= viewportSize) return (viewportSize - worldSize) / 2;
    return clamp(offset, viewportSize - worldSize, 0);
  }

  function set(next) {
    const bounds = world();
    const minimum = minimumScale(bounds);
    const actualScale = clamp(next.scale, minimum, maxScale);
    if (bounds) {
      const width = bounds.right * actualScale;
      const height = bounds.bottom * actualScale;
      view = {
        x: constrainOffset(next.x, width, viewport.clientWidth),
        y: constrainOffset(next.y, height, viewport.clientHeight),
        scale: actualScale,
      };
      viewport.style.setProperty('--world-size', `${width}px`);
    } else view = next;
    const { x, y, scale } = view;
    surface.style.transform = `translate(${x}px, ${y}px) scale(${scale})`;
    const spacing = gridStep * scale / 2 ** Math.floor(Math.log2(scale));
    const grid = viewport.style;
    grid.setProperty('--grid-x', `${x}px`);
    grid.setProperty('--grid-y', `${y}px`);
    grid.setProperty('--grid-step', `${spacing}px`);
    grid.setProperty('--grid-half-step', `${spacing / 2}px`);
    grid.setProperty('--grid-fade', (spacing - gridStep) / gridStep);
    changed(scale <= minimum, scale >= maxScale);
  }

  function translate(dx, dy) {
    set({ ...view, x: view.x + dx, y: view.y + dy });
  }

  function point(event) {
    const { left, top } = viewport.getBoundingClientRect();
    return { x: event.clientX - left, y: event.clientY - top };
  }

  function worldPoint(event) {
    const { x, y } = point(event);
    return { x: (x - view.x) / view.scale, y: (y - view.y) / view.scale };
  }

  function zoom(factor, from, to = from) {
    const scale = clamp(view.scale * factor, minimumScale(), maxScale);
    const ratio = scale / view.scale;
    set({ x: to.x - (from.x - view.x) * ratio, y: to.y - (from.y - view.y) * ratio, scale });
  }

  function zoomBy(step) {
    interrupt();
    zoom(1.25 ** step, { x: viewport.clientWidth / 2, y: viewport.clientHeight / 2 });
  }

  function fit(bounds, max = 1) {
    const height = zoomControls.offsetTop;
    const scale = clamp(Math.min(max,
      (viewport.clientWidth - 2 * gutter) / (bounds.right - bounds.left),
      (height - 2 * gutter) / (bounds.bottom - bounds.top)), minimumScale(), maxScale);
    return {
      x: (viewport.clientWidth - (bounds.left + bounds.right) * scale) / 2,
      y: (height - (bounds.top + bounds.bottom) * scale) / 2,
      scale,
    };
  }

  function reveal(bounds) {
    const fitted = fit(bounds, view.scale);
    if (fitted.scale < view.scale) return fitted;
    const inset = 16;
    return {
      scale: view.scale,
      x: clamp(view.x, inset - bounds.left * view.scale, viewport.clientWidth - inset - bounds.right * view.scale),
      y: clamp(view.y, inset - bounds.top * view.scale, zoomControls.offsetTop - inset - bounds.bottom * view.scale),
    };
  }

  viewport.addEventListener('wheel', event => {
    event.preventDefault();
    if (editing() || pinching) return;
    interrupt();
    const unit = event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? viewport.clientHeight : 1;
    zoom(Math.exp(clamp(-event.deltaY * unit * 0.0017, -1, 1)), point(event));
  }, { passive: false });

  function isControl(event) {
    return event.target.closest('button, .auto-untangle, .tree-card, .tree-line.editable');
  }

  function capture(id) {
    viewport.setPointerCapture(id);
    viewport.classList.add('panning');
  }

  viewport.addEventListener('pointerdown', event => {
    if (event.button !== 0 || event.target.closest('.auto-untangle')) return;
    if (event.pointerType === 'touch') {
      pointers.set(event.pointerId, point(event));
      if (pointers.size >= 2) {
        interrupt();
        pinching = true;
        panPointer = null;
        pointers.forEach((_, id) => capture(id));
        event.stopPropagation();
        return;
      }
    }
    if (!event.isPrimary || editing() || isControl(event)) return;
    interrupt();
    panPointer = { id: event.pointerId, ...point(event) };
    capture(event.pointerId);
  }, true);

  function pinchPoints() {
    const [a, b] = pointers.values();
    return { center: { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 }, distance: Math.hypot(a.x - b.x, a.y - b.y) };
  }

  viewport.addEventListener('pointermove', event => {
    if (pinching && pointers.has(event.pointerId)) {
      const previous = pinchPoints();
      pointers.set(event.pointerId, point(event));
      const next = pinchPoints();
      zoom(next.distance / Math.max(1, previous.distance), previous.center, next.center);
      return;
    }
    const next = point(event);
    if (pointers.has(event.pointerId)) pointers.set(event.pointerId, next);
    if (!panPointer || panPointer.id !== event.pointerId) return;
    translate(next.x - panPointer.x, next.y - panPointer.y);
    Object.assign(panPointer, next);
  });

  function release(event) {
    pointers.delete(event.pointerId);
    if (pinching && pointers.size === 1) {
      const [id, position] = pointers.entries().next().value;
      panPointer = { id, ...position };
    } else if (panPointer && panPointer.id === event.pointerId) {
      panPointer = null;
    }
    pinching = pointers.size >= 2 && pinching;
    if (!pinching && !panPointer) viewport.classList.remove('panning');
  }

  viewport.addEventListener('pointerup', release);
  viewport.addEventListener('pointercancel', release);
  viewport.addEventListener('lostpointercapture', event => {
    if (event.target === viewport) release(event);
  });

  viewport.addEventListener('keydown', event => {
    if (event.target !== viewport) return;
    const directions = { ArrowLeft: [48, 0], ArrowRight: [-48, 0], ArrowUp: [0, 48], ArrowDown: [0, -48] };
    const direction = directions[event.key];
    if (direction) {
      interrupt();
      translate(...direction);
    } else if (event.key === '+' || event.key === '=') zoomBy(1);
    else if (event.key === '-') zoomBy(-1);
    else return;
    event.preventDefault();
  });

  return { get: () => view, set, translate, worldPoint, fit, reveal, zoomBy };
}
