import { releaseQueue } from './release-queue.mjs';
import { scheduledPuzzle, pastPuzzles, pacificDate } from './daily-schedule.mjs';
import { cladeKey, leafIds, retainedFeedback, scoreTree, submittedFeedback, topologyKey } from './tree.mjs';
import { createBoard } from './board.mjs';
import { connect, detach, disconnect } from './tree-edits.mjs';
import { enablePhotoHover } from './photo-hover.mjs';

// build.mjs embeds only titles, IDs and content versions.
const puzzleModes = CLADLE_MODES;
const limit = 6;
// Scheduled dates are calendar labels, so format the ISO date itself.
const dateFormat = new Intl.DateTimeFormat('en', {
  dateStyle: 'medium', timeZone: 'UTC',
});
const displayDate = date => dateFormat.format(new Date(date));
const workspace = document.querySelector('.workspace');
const embedded = window.parent !== window;
const viewKey = embedded ? 'cladle:embedded-view' : 'cladle:standalone-view';
let today = pacificDate();
let selectedDate = today;
const devMode = new URLSearchParams(location.search).get('dev') === '1';
const practicePicker = document.getElementById('practice-picker');
function rotateIndex(index, count) {
  return ((index % count) + count) % count;
}

let mode = 'standard';
let puzzle;
let species;
let roster;
let names;
let positions;
let practice = false;
const memory = new Map();
let key;
const initialForest = () => puzzle.species.map(entry => entry.id);
const $ = id => document.getElementById(id);
const hidePhotoHover = enablePhotoHover($('board-items'), $('hover-preview'), $('tree-viewport'));
let forest = [];
let guesses = [];
let undoStack = [];
let selection = null;
let showingSolution = true;
let solutionLabels = new Map();

let connectionHintTimer;
let hasConnected = false;
const connectionHint = document.createElement('p');
connectionHint.className = 'connection-hint';
connectionHint.setAttribute('role', 'status');
connectionHint.hidden = true;
connectionHint.textContent = 'Drag between the dots to connect species.';
$('tree-viewport').append(connectionHint);
function hideConnectionHint() {
  clearTimeout(connectionHintTimer);
  connectionHint.hidden = true;
  $('tree-viewport').classList.remove('show-connection-hint');
}
function startConnectionHint() {
  hideConnectionHint();
  if (!puzzle || hasConnected) return;
  connectionHintTimer = setTimeout(() => {
    connectionHint.hidden = false;
    $('tree-viewport').classList.add('show-connection-hint');
  }, 20000);
}

function validForest(value) {
  if (!Array.isArray(value) || !value.length) return false;
  const ids = value.flatMap(leafIds);
  return ids.length === species.size && new Set(ids).size === species.size
    && ids.every(id => species.has(id));
}

const board = createBoard({
  viewport: $('tree-viewport'), surface: $('tree-board'),
  lines: $('tree-lines'), items: $('board-items'),
}, {
  select(tree) {
    if (selection !== null && selection !== tree) {
      joinTrees(selection, tree);
      return;
    }
    selection = selection === tree ? null : tree;
    render();
    board.focus(tree);
  },
  join: joinTrees,
  disconnect: removeConnection,
  showPhoto,
  moved: repairMovedCard,
  zoomed(atMinimum, atMaximum) {
    hidePhotoHover();
    $('zoom-out').disabled = atMinimum;
    $('zoom-in').disabled = atMaximum;
  },
});

$('zoom-in').addEventListener('click', () => board.zoomBy(1));
$('zoom-out').addEventListener('click', () => board.zoomBy(-1));

const viewport = $('tree-viewport');
const fullscreen = $('fullscreen');
function setExpanded(active) {
  hidePhotoHover();
  viewport.classList.toggle('expanded', active);
  fullscreen.title = active ? 'Exit fullscreen' : 'Enter fullscreen';
  fullscreen.setAttribute('aria-label', fullscreen.title);
  // Native fullscreen only displays descendants of the fullscreen element.
  (active ? viewport : document.body).append($('hover-preview'));
}
document.addEventListener('fullscreenchange', () => {
  setExpanded(document.fullscreenElement === viewport);
});
fullscreen.addEventListener('click', async () => {
  if (document.fullscreenElement === viewport) {
    await document.exitFullscreen();
  } else if (viewport.classList.contains('expanded')) {
    setExpanded(false);
  } else {
    try {
      await viewport.requestFullscreen();
    } catch {
      // Fill the available window when the browser or iframe disallows fullscreen.
      setExpanded(true);
    }
  }
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && !document.fullscreenElement &&
      viewport.classList.contains('expanded') && !document.querySelector('dialog[open]')) {
    setExpanded(false);
  }
});

const photoDialog = $('photo-dialog');
let pressedBackdrop = false;
let slides = [];
let photoIndex = 0;
let photoRequest = 0;

function showPhoto(entry) {
  hidePhotoHover();
  slides = entry.images.map(image => ({ species: entry, image }));
  photoIndex = 0;
  if (!slides.length) return;
  renderPhoto();
  photoDialog.showModal();
}

function renderPhoto() {
  const { species, image } = slides[photoIndex];
  const request = ++photoRequest;
  $('photo-title').textContent = species.common;
  $('photo-scientific').textContent = species.scientific;
  $('photo-preview').alt = image.caption || `${image.kind} of ${species.common}`;
  $('photo-preview').src = image.src;
  if (image.full) {
    const detailedImage = new Image();
    detailedImage.addEventListener('load', () => {
      if (request === photoRequest && photoDialog.open) $('photo-preview').src = detailedImage.src;
    });
    detailedImage.src = image.full;
  }
  $('photo-detail').textContent = [`${photoIndex + 1} of ${slides.length}`, image.kind, image.caption]
    .filter(Boolean).join(' · ');
  $('photo-credit').replaceChildren(...mediaCredit(image));
  $('photo-prev').hidden = slides.length < 2;
  $('photo-next').hidden = slides.length < 2;
}

function changePhoto(step) {
  if (!photoDialog.open || slides.length < 2) return;
  photoIndex = rotateIndex(photoIndex + step, slides.length);
  renderPhoto();
}
$('photo-prev').addEventListener('click', () => changePhoto(-1));
$('photo-next').addEventListener('click', () => changePhoto(1));
photoDialog.addEventListener('keydown', event => {
  if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
    event.preventDefault();
    changePhoto(event.key === 'ArrowLeft' ? -1 : 1);
  }
});
photoDialog.addEventListener('pointerdown', event => {
  pressedBackdrop = event.target === photoDialog;
});
photoDialog.addEventListener('click', event => {
  if (pressedBackdrop && event.target === photoDialog) photoDialog.close();
  pressedBackdrop = false;
});
photoDialog.addEventListener('close', () => {
  pressedBackdrop = false;
  if (!photoDialog.open) {
    photoRequest++;
    $('photo-preview').removeAttribute('src');
  }
});

function joinTrees(source, target) {
  const result = connect(forest, source, target);
  if (result) {
    hasConnected = true;
    hideConnectionHint();
    const nextPositions = $('auto-untangle').checked
      ? board.layoutConnection(result.branch, result.forest) : positions;
    edit(result.forest, result.branch, nextPositions, result.branch);
  } else {
    selection = null;
    render();
    board.focus(target);
    $('status').textContent = 'That connection does not change the tree. Choose another dot.';
  }
}

function removeConnection(tree) {
  const isBracket = Array.isArray(tree);
  const next = isBracket ? disconnect(forest, tree) : detach(forest, tree);
  if (next) edit(next, isBracket ? tree[0] : tree);
}

function repairMovedCard(id) {
  const branch = id && forest.find(tree => Array.isArray(tree) && leafIds(tree).includes(id));
  if (branch && $('auto-untangle').checked) {
    const next = board.layoutConnection(branch, forest, id);
    if (next !== positions) {
      edit(forest, null, next, branch);
      return;
    }
  }
  save();
}

function save() {
  if (practice) return;
  const progress = JSON.stringify({ forest, guesses, positions, hasConnected });
  memory.set(key, progress);
  try {
    localStorage.setItem(key, progress);
  } catch {
    // The current puzzle still works when storage is unavailable.
  }
}

function node(tag, className, content) {
  const element = document.createElement(tag);
  if (className) element.className = className;
  if (content) element.textContent = content;
  return element;
}

function link(text, href) {
  const anchor = node('a', '', text);
  anchor.href = href;
  return anchor;
}

function mediaCredit(image, label = 'Image source') {
  const credit = [link(label, image.url), ` by ${image.creator} · `,
    image.licenseUrl ? link(image.license, image.licenseUrl) : image.license];
  if (image.changes) credit.push(` · ${image.changes}`);
  return credit;
}

function renderCredits() {
  $('credit-list').replaceChildren();
  for (const entry of roster) {
    if (!entry.photo) continue;
    const credit = node('li');
    credit.append(...mediaCredit(entry.photo, entry.common));
    $('credit-list').append(credit);
  }
  $('credits').hidden = !$('credit-list').childElementCount;
}

function diagram(tree, feedback, labels) {
  if (typeof tree === 'string') return node('span', 'tip', species.get(tree).common);
  const branch = node('div', 'branch');
  const name = labels && labels.get(cladeKey(tree));
  if (name) branch.append(node('span', '', name));
  const mark = feedback && feedback.get(topologyKey(tree));
  if (mark === 'complete') branch.classList.add('confirmed-subtree');
  if (mark) {
    const badge = node('span', `match-mark ${mark}`, mark === 'complete' ? '✓' : '•');
    badge.setAttribute('role', 'img');
    badge.setAttribute('aria-label', mark === 'complete' ? 'Correct clade' : 'Right species, different splits');
    branch.append(badge);
  }
  const children = node('ul', 'branches');
  for (const child of tree) {
    const item = node('li');
    item.append(diagram(child, feedback, labels));
    children.append(item);
  }
  branch.append(children);
  return branch;
}

function lastScore() {
  return guesses.length ? scoreTree(guesses[guesses.length - 1], puzzle.answer) : null;
}

function won(score) {
  return score && score.correct === score.total;
}

function describeScore(score) {
  const full = `${score.complete.length} of ${score.total} clades fully correct`;
  return score.partial.length ? `${full}, ${score.partial.length} with the right species` : full;
}

function render(resetView = false, animateLayout = false, movingTree = null) {
  const score = lastScore();
  const finished = won(score) || guesses.length === limit;
  const solution = finished && showingSolution;
  $('attempts').textContent = `${guesses.length} / ${limit} attempts`;
  let instructions = 'Drag between dots to connect species. Double-click to delete connections.';
  if (finished) instructions = solution ? 'Solution' : 'Your final arrangement';
  $('instructions').textContent = instructions;
  const feedback = solution ? new Map() : retainedFeedback(forest, guesses, puzzle.answer);
  const viewport = $('tree-viewport');
  viewport.setAttribute('aria-label', solution ? 'Solution tree' : 'Tree view');
  board.render({
    roster, names, positions, forest: solution ? [puzzle.answer] : forest,
    selection, finished, feedback, solution, labels: solutionLabels,
  }, resetView, animateLayout, movingTree);
  const toggle = $('tree-view-toggle');
  toggle.hidden = !finished;
  toggle.textContent = solution ? 'Show My Arrangement' : 'Show Solution';
  const accessibleSolution = $('accessible-solution');
  accessibleSolution.hidden = !solution;
  accessibleSolution.replaceChildren();
  if (solution) accessibleSolution.append(diagram(puzzle.answer, null, solutionLabels));
  $('feedback-key').hidden = !score || solution;
  $('undo').hidden = finished;
  $('auto-untangle').disabled = finished;
  $('undo').disabled = undoStack.length === 0;
  $('submit').disabled = forest.length !== 1;
  $('submit').hidden = finished;
  $('result').hidden = !finished;
  $('history').hidden = guesses.length === 0;
  if (finished) {
    $('result-title').textContent = puzzle.title;
    $('explanation').textContent = puzzle.explanation;
    const sources = [puzzle.source, ...(puzzle.sources || [])];
    $('sources').replaceChildren(...sources.map(source => {
      const item = node('li');
      item.append(link(source.label, source.url));
      return item;
    }));
  }
  renderAttempts($('guesses'), guesses, puzzle.answer);
}

function renderAttempts(list, attempts, answer) {
  list.replaceChildren();
  attempts.forEach((guess, index) => {
    const score = scoreTree(guess, answer);
    const details = node('details');
    details.append(node('summary', '', `Attempt ${index + 1} · ${describeScore(score)}`),
      diagram(guess, submittedFeedback(guess, score)));
    list.append(details);
  });
}

// Expanded archive puzzles keep the original score and guesses available
// without interpreting an old tree as a submission for the larger roster.
function showOriginalAttempts(originalKey) {
  const section = $('original-round');
  section.hidden = true;
  section.open = false;
  if (practice || !puzzle.previousAnswer) return;
  try {
    const saved = JSON.parse(localStorage.getItem(originalKey));
    if (!saved?.guesses?.length) return;
    const size = leafIds(puzzle.previousAnswer).length;
    const solved = won(scoreTree(saved.guesses.at(-1), puzzle.previousAnswer));
    const result = solved ? 'Solved' : 'Attempts';
    $('original-summary').textContent = `Original ${size}-species puzzle · ${result} ${saved.guesses.length}/${limit}`;
    renderAttempts($('original-guesses'), saved.guesses, puzzle.previousAnswer);
    section.hidden = false;
  } catch {
    // An inaccessible or invalid earlier save must not prevent play.
  }
}

function edit(next, focus = next[0], nextPositions = positions, movingTree = null) {
  const layoutChanged = nextPositions !== positions;
  undoStack.push(layoutChanged ? { forest, positions } : { forest });
  forest = next;
  positions = nextPositions;
  selection = null;
  $('status').textContent = '';
  save();
  render(false, layoutChanged, movingTree);
  if (focus !== null) board.focus(focus);
}

function clearSolvedToast() {
  const toast = document.querySelector('.solved-toast');
  if (toast) toast.remove();
}

function showSolvedToast() {
  clearSolvedToast();
  const toast = document.createElement('div');
  toast.className = 'solved-toast';
  toast.textContent = 'Solved!';
  toast.setAttribute('aria-hidden', 'true');
  toast.addEventListener('animationend', () => toast.remove(), { once: true });
  document.body.append(toast);
}

function clearProgress() {
  forest = initialForest();
  positions = Object.create(null);
  guesses = [];
  selection = null;
  undoStack = [];
  showingSolution = true;
  const shareText = $('share-text');
  if (shareText) shareText.remove();
}

$('reset').addEventListener('click', () => {
  clearSolvedToast();
  forest = initialForest();
  positions = Object.create(null);
  selection = null;
  undoStack = [];
  showingSolution = false;
  save();
  render(true);
  $('status').textContent = 'Board reset.';
});
$('tree-view-toggle').addEventListener('click', () => {
  showingSolution = !showingSolution;
  render();
});
$('undo').addEventListener('click', () => {
  const previous = undoStack.pop();
  forest = previous.forest;
  if (previous.positions) positions = previous.positions;
  selection = null;
  save();
  render();
  board.focus(forest[0]);
});
$('submit').addEventListener('click', () => {
  guesses.push(forest[0]);
  const score = lastScore();
  const solved = won(score);
  selection = null;
  showingSolution = true;
  save();
  render(false, solved);
  if (solved) showSolvedToast();
  if (solved || guesses.length === limit) $('tree-view-toggle').focus();
  else board.focus(forest[0]);
  announceScore(score);
});

function announceScore(score) {
  if (!score) return;
  $('status').textContent = won(score)
    ? `Tree solved in ${guesses.length} ${guesses.length === 1 ? 'attempt' : 'attempts'}.`
    : `${describeScore(score)}.${guesses.length === limit ? ' All six attempts used.' : ''}`;
}

$('share').addEventListener('click', async () => {
  const score = lastScore();
  const rows = guesses.map(guess => {
    const result = scoreTree(guess, puzzle.answer);
    return '🟩'.repeat(result.complete.length) + '🟨'.repeat(result.partial.length)
      + '⬜'.repeat(result.total - result.correct);
  });
  const label = practice ? 'Practice' : selectedDate;
  const heading = `Cladle · ${puzzleModes[mode].label} · ${label} · ${won(score) ? guesses.length : 'X'}/${limit}`;
  try {
    await navigator.clipboard.writeText([heading, ...rows].join('\n'));
    $('status').textContent = 'Result copied.';
  } catch {
    let field = $('share-text');
    if (!field) {
      field = node('textarea', 'share-text');
      field.id = 'share-text';
      field.readOnly = true;
      field.setAttribute('aria-label', 'Shareable result');
      $('result').append(field);
    }
    field.value = [heading, ...rows].join('\n');
    field.focus();
    field.select();
  }
});
$('help-button').addEventListener('click', () => $('help').showModal());
let pending;
let selectedRound;
async function openPuzzle(nextPuzzle, isPractice, resetSaved = false) {
  pending?.abort();
  const request = pending = new AbortController();
  selectedRound = nextPuzzle;
  practice = isPractice;
  workspace.hidden = true;
  $('credits').hidden = true;
  $('retry').hidden = true;
  hidePhotoHover();
  hideConnectionHint();
  clearSolvedToast();
  hasConnected = false;
  if (devMode) practicePicker.value = isPractice ? nextPuzzle.id : '';
  try {
    sessionStorage.setItem(viewKey, JSON.stringify({
      mode, date: selectedDate, practiceId: isPractice ? nextPuzzle.id : null,
      daily: !isPractice && selectedDate === today,
    }));
  } catch {
    // Game selection still works without session storage.
  }
  $('daily-puzzle').hidden = selectedDate === today && !isPractice;
  if (!nextPuzzle) {
    puzzle = null;
    practice = false;
    $('date').textContent = selectedDate === today
      ? 'No puzzle scheduled today. Try Past Puzzles.'
      : `No ${puzzleModes[mode].label} puzzle for ${displayDate(selectedDate)}.`;
    return;
  }
  $('date').textContent = 'Loading puzzle…';
  try {
    const { id, version } = nextPuzzle;
    const response = await fetch(`./play/${id}.json?v=${version}`, { signal: request.signal });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const data = await response.json();
    if (request.signal.aborted) return;
    if (data.id !== id) throw new Error('Unexpected puzzle ID');
    puzzle = data;
  } catch (error) {
    if (request.signal.aborted) return;
    console.error('Could not load puzzle', error);
    $('date').textContent = 'Could not load puzzle.';
    $('retry').hidden = false;
    $('retry').onclick = () => openPuzzle(nextPuzzle, isPractice, resetSaved);
    return;
  }
  workspace.hidden = false;
  const originalKey = `cladle:v1:${Date.parse(selectedDate) / 86400000}:${puzzle.id}`;
  key = puzzle.previousAnswer ? originalKey + ':expanded' : originalKey;
  roster = puzzle.species.map(entry => ({ ...entry, photo: entry.images[0] }));
  species = new Map(roster.map(entry => [entry.id, entry]));
  names = new Map(roster.map(entry => [entry.id, entry.common]));
  showOriginalAttempts(originalKey);
  clearProgress();
  solutionLabels = new Map(puzzle.labels
    .map(({ members, name }) => [JSON.stringify(members.slice().sort()), name]));
  if (resetSaved) {
    save();
  } else if (!practice) {
    try {
      const saved = JSON.parse(memory.get(key) || localStorage.getItem(key));
      if (saved && validForest(saved.forest) && Array.isArray(saved.guesses)
          && saved.guesses.length <= limit) {
        saved.guesses.forEach(guess => scoreTree(guess, puzzle.answer));
        hasConnected = saved.hasConnected === true || saved.guesses.length > 0
          || saved.forest.some(Array.isArray);
        forest = saved.forest;
        guesses = saved.guesses;
        if (saved.positions && typeof saved.positions === 'object') {
          for (const { id } of roster) {
            const point = saved.positions[id];
            if (point && Number.isFinite(point.x) && point.x >= 0 && point.x <= 1
                && Number.isFinite(point.y)) {
              positions[id] = {
                x: point.x,
                y: point.y,
                extraX: Number.isFinite(point.extraX) ? point.extraX : 0,
                manual: point.manual !== false,
              };
            }
          }
        }
      }
    } catch {
      // Storage can be unavailable or contain data from an old build.
    }
  }
  startConnectionHint();
  $('extinct-key').hidden = !roster.some(entry => entry.extinct);
  $('date').textContent = practice ? 'Practice' : displayDate(selectedDate);
  $('status').textContent = '';
  renderCredits();
  render();
  announceScore(lastScore());
}

$('new-puzzle').addEventListener('click', () => {
  if (!devMode) return;
  const rounds = puzzleModes[mode].practice;
  const nextIndex = practice ? (rounds.indexOf(selectedRound) + 1) % rounds.length : 0;
  const index = rounds[nextIndex] === selectedRound ? (nextIndex + 1) % rounds.length : nextIndex;
  openPuzzle(rounds[index], true);
});
$('daily-puzzle').addEventListener('click', () => {
  selectedDate = today;
  openScheduled(selectedDate);
  $('past-puzzles').focus();
});
const modePicker = $('puzzle-mode');
function isReload() {
  const reloaded = frame => frame.performance.getEntriesByType('navigation').some(entry => entry.type === 'reload');
  if (reloaded(window)) return true;
  try {
    return embedded && reloaded(window.parent);
  } catch {
    return false;
  }
}
function renderPracticePicker() {
  if (!devMode) return;
  const rounds = puzzleModes[mode].practice;
  const options = rounds.map(round => {
    const option = node('option', '', round.title);
    option.value = round.id;
    return option;
  });
  practicePicker.replaceChildren(node('option', '', 'Choose a practice puzzle'), ...options);
  practicePicker.firstElementChild.value = '';
  practicePicker.hidden = false;
}
const reload = isReload();
let previousView = {};
try {
  if (localStorage.getItem('cladle:mode') === 'expert') mode = 'expert';
} catch {
  // Use the default mode when storage is unavailable.
}
if (reload) {
  try {
    previousView = JSON.parse(sessionStorage.getItem(viewKey)) || {};
  } catch {
    // Start with the current daily round if the active view is unavailable.
  }
  if (previousView.mode === 'standard' || previousView.mode === 'expert') mode = previousView.mode;
  if (previousView.daily !== true &&
      releaseQueue.some(row => row.date === previousView.date && row.date <= today)) {
    selectedDate = previousView.date;
  }
}
modePicker.value = mode;
renderPracticePicker();
practicePicker.addEventListener('change', () => {
  if (!devMode) return;
  const round = puzzleModes[mode].practice.find(item => item.id === practicePicker.value);
  if (round) openPuzzle(round, true);
  else openScheduled(selectedDate);
});
modePicker.addEventListener('change', () => {
  mode = modePicker.value;
  try {
    localStorage.setItem('cladle:mode', mode);
  } catch {
    // Switching modes still works without storage.
  }
  renderPracticePicker();
  openScheduled(selectedDate);
});
function openScheduled(date, resetSaved = false) {
  selectedDate = date;
  openPuzzle(scheduledPuzzle(releaseQueue, puzzleModes[mode].practice, mode, date, today), false, resetSaved);
}
const previousPractice = devMode && previousView.practiceId
  && puzzleModes[mode].practice.find(round => round.id === previousView.practiceId);
if (previousPractice) openPuzzle(previousPractice, true);
else {
  const newDay = previousView.daily === true && previousView.date !== today;
  openScheduled(selectedDate, reload && !newDay);
}
$('new-puzzle').hidden = !devMode;
if (devMode) {
  const meta = document.createElement('meta');
  meta.name = 'robots';
  meta.content = 'noindex';
  document.head.append(meta);
}

function renderArchive() {
  $('archive-mode').textContent = puzzleModes[mode].label;
  const list = $('archive-list');
  list.replaceChildren();
  for (const { date } of pastPuzzles(releaseQueue, mode, today)) {
    const button = node('button', 'quiet', displayDate(date));
    button.type = 'button';
    if (!practice && selectedDate === date) button.setAttribute('aria-current', 'date');
    button.addEventListener('click', () => {
      $('archive').close();
      openScheduled(date);
    });
    const item = node('li');
    item.append(button);
    list.append(item);
  }
  if (!list.children.length) list.append(node('li', '', 'No past puzzles yet.'));
}
$('past-puzzles').addEventListener('click', () => {
  renderArchive();
  $('archive').showModal();
});
function refreshDate() {
  const currentDate = pacificDate();
  if (currentDate === today) return;
  const viewingDaily = !practice && selectedDate === today;
  today = currentDate;
  if (viewingDaily) openScheduled(today);
  if ($('archive').open) renderArchive();
}
document.addEventListener('visibilitychange', refreshDate);
setInterval(refreshDate, 30000);
