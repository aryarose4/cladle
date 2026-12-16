import { leafIds, scoreTree, submittedFeedback, topologyKey } from './tree.mjs';
import { puzzles, starterPuzzles } from './puzzles.mjs';
import { photos } from './photos.mjs';
import { photoFraming } from './photo-framing.mjs';
import { createBoard } from './board.mjs';
import { connect, detach, disconnect } from './tree-edits.mjs';

const limit = 6;
const dayLength = 86400000;
const startDay = Date.UTC(2026, 11, 16) / dayLength;
const now = new Date();
const day = Math.floor(now.getTime() / dayLength);
const offset = day - startDay;
const starterWide = starterPuzzles.filter(entry => entry.broad);
const starterNarrow = starterPuzzles.filter(entry => !entry.broad);
const starterDaily = [starterNarrow[0], ...starterWide, ...starterNarrow.slice(1)];
const starterSet = new Set(starterPuzzles);
const additions = puzzles.filter(entry => !starterSet.has(entry));

function orderPractice(entries, previous = []) {
  const remaining = entries.slice();
  const ordered = [];
  while (remaining.length) {
    const recent = [...previous, ...ordered].slice(-3).reverse()
      .map(round => new Set(round.species.map(entry => entry.id)));
    const preferWide = ordered.length % 2 === 0;
    function cost(round) {
      const overlap = recent.reduce((sum, species, i) => sum + (3 - i)
        * round.species.filter(entry => species.has(entry.id)).length, 0);
      return overlap + (Boolean(round.broad) === preferWide ? 0 : 2);
    }
    const next = remaining.reduce((best, candidate) => cost(candidate) < cost(best) ? candidate : best);
    ordered.push(next);
    remaining.splice(remaining.indexOf(next), 1);
  }
  return ordered;
}

const newRounds = orderPractice(additions, starterDaily);
const practiceDeck = [...newRounds, ...orderPractice(starterPuzzles, newRounds)];
const dailyPuzzle = offset < starterDaily.length
  ? starterDaily[((offset % starterDaily.length) + starterDaily.length) % starterDaily.length]
  : practiceDeck[(offset - starterDaily.length) % practiceDeck.length];
let puzzle;
let species;
let roster;
let names;
let positions;
let practice = false;
let key;
const initialForest = () => puzzle.species.map(entry => entry.id);
const $ = id => document.getElementById(id);
let forest = [];
let guesses = [];
let undoStack = [];
let selection = null;

function validForest(value) {
  if (!Array.isArray(value) || !value.length) return false;
  const ids = value.flatMap(leafIds);
  return ids.length === species.size && new Set(ids).size === species.size
    && ids.every(id => species.has(id));
}

const board = createBoard($('tree-board'), $('tree-lines'), $('board-items'), {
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
  showPhoto(entry) {
    $('photo-title').textContent = entry.common;
    $('photo-scientific').textContent = entry.scientific;
    $('photo-preview').alt = entry.common;
    $('photo-preview').src = entry.photo.src;
    $('photo-dialog').showModal();
  },
  moved: save
});

const photoDialog = $('photo-dialog');
let pressedBackdrop = false;
photoDialog.addEventListener('pointerdown', event => {
  pressedBackdrop = event.target === photoDialog;
});
photoDialog.addEventListener('click', event => {
  if (pressedBackdrop && event.target === photoDialog) photoDialog.close();
  pressedBackdrop = false;
});
photoDialog.addEventListener('close', () => {
  pressedBackdrop = false;
  if (!photoDialog.open) $('photo-preview').removeAttribute('src');
});

function joinTrees(source, target) {
  const result = connect(forest, source, target);
  if (result) {
    edit(result.forest, result.branch);
  } else {
    selection = null;
    render();
    board.focus(target);
    $('status').textContent = 'Choose two separate branches that do not already share a bracket.';
  }
}

function removeConnection(tree) {
  const isBracket = Array.isArray(tree);
  const next = isBracket ? disconnect(forest, tree) : detach(forest, tree);
  if (next) edit(next, isBracket ? tree[0] : tree);
}

function save() {
  if (practice) return;
  try {
    localStorage.setItem(key, JSON.stringify({ forest, guesses, positions }));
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

function renderCredits() {
  $('credit-list').replaceChildren();
  for (const entry of puzzle.species) {
    const photo = photos[entry.id];
    if (photo) {
      const credit = node('li');
      credit.append(link(entry.common, photo.url), ` by ${photo.creator} · `,
        photo.licenseUrl ? link(photo.license, photo.licenseUrl) : photo.license);
      $('credit-list').append(credit);
    }
  }
  $('credits').hidden = !$('credit-list').childElementCount;
}

function diagram(tree, feedback) {
  if (typeof tree === 'string') return node('span', 'tip', species.get(tree).common);
  const branch = node('div', 'branch');
  const mark = feedback && feedback.get(topologyKey(tree));
  if (mark) {
    const badge = node('span', `match-mark ${mark}`, mark === 'complete' ? '✓' : '•');
    badge.setAttribute('role', 'img');
    badge.setAttribute('aria-label', mark === 'complete' ? 'Correct clade' : 'Right species, different splits');
    branch.append(badge);
  }
  const children = node('ul', 'branches');
  for (const child of tree) {
    const item = node('li');
    item.append(diagram(child, feedback));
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

function render() {
  const score = lastScore();
  const finished = won(score) || guesses.length === limit;
  $('attempts').textContent = `${guesses.length} / ${limit} attempts`;
  let instructions = 'Drag from one dot to another to connect them.';
  if (finished) instructions = 'Your final submission';
  else if (selection !== null) instructions = 'Activate another dot to connect it.';
  else if (forest.length === 1) instructions = 'Submit your tree or drag between dots to revise its branches.';
  $('instructions').textContent = instructions;
  const feedback = score ? submittedFeedback(guesses[guesses.length - 1], score) : new Map();
  board.render({ roster, names, positions, forest, selection, finished, feedback });
  $('feedback-key').hidden = !score;
  $('edit-actions').hidden = finished;
  $('undo').disabled = undoStack.length === 0;
  $('reset').disabled = forest.every(tree => typeof tree === 'string');
  $('submit').disabled = forest.length !== 1;
  $('submit').hidden = finished;
  $('result').hidden = !finished;
  $('history').hidden = guesses.length === 0;
  if (finished) {
    $('solution').replaceChildren(diagram(puzzle.answer));
    $('explanation').textContent = puzzle.explanation;
    const sources = [puzzle.source, ...(puzzle.sources || [])];
    $('sources').replaceChildren(...sources.map(source => {
      const item = node('li');
      item.append(link(source.label, source.url));
      return item;
    }));
  }
  renderHistory();
}

function renderHistory() {
  $('guesses').replaceChildren();
  guesses.forEach((guess, index) => {
    const score = scoreTree(guess, puzzle.answer);
    const details = node('details');
    details.append(node('summary', '', `Attempt ${index + 1} · ${describeScore(score)}`),
      diagram(guess, submittedFeedback(guess, score)));
    $('guesses').append(details);
  });
}

function edit(next, focus = next[0]) {
  undoStack.push(forest);
  forest = next;
  selection = null;
  $('status').textContent = '';
  save();
  render();
  board.focus(focus);
}

$('reset').addEventListener('click', () => edit(initialForest()));
$('undo').addEventListener('click', () => {
  forest = undoStack.pop();
  selection = null;
  save();
  render();
  board.focus(forest[0]);
});
$('submit').addEventListener('click', () => {
  guesses.push(forest[0]);
  const score = lastScore();
  selection = null;
  save();
  render();
  if (won(score) || guesses.length === limit) $('share').focus();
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
  const label = practice ? `Practice · ${puzzle.title}` : now.toISOString().slice(0, 10);
  const heading = `Cladle · ${label} · ${won(score) ? guesses.length : 'X'}/${limit}`;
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
const dateLabel = new Intl.DateTimeFormat('en', {
  month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC'
}).format(now);

function openPuzzle(nextPuzzle, isPractice) {
  puzzle = nextPuzzle;
  practice = isPractice;
  key = `cladle:v1:${day}:${puzzle.id}`;
  roster = puzzle.species.map(entry => ({
    ...entry,
    photo: photos[entry.id],
    framing: photoFraming[entry.id],
  }));
  species = new Map(roster.map(entry => [entry.id, entry]));
  names = new Map(roster.map(entry => [entry.id, entry.common]));
  forest = initialForest();
  positions = Object.create(null);
  guesses = [];
  selection = null;
  undoStack = [];
  if (!practice) {
    try {
      const saved = JSON.parse(localStorage.getItem(key));
      if (saved && validForest(saved.forest) && Array.isArray(saved.guesses)
          && saved.guesses.length <= limit) {
        saved.guesses.forEach(guess => scoreTree(guess, puzzle.answer));
        forest = saved.forest;
        guesses = saved.guesses;
        if (saved.positions && typeof saved.positions === 'object') {
          for (const { id } of roster) {
            const point = saved.positions[id];
            if (point && Number.isFinite(point.x) && point.x >= 0 && point.x <= 1
                && Number.isFinite(point.y)) positions[id] = point;
          }
        }
      }
    } catch {
      // Storage can be unavailable or contain data from an old build.
    }
  }
  $('title').textContent = puzzle.title;
  $('date').textContent = practice ? 'Practice' : dateLabel;
  $('daily-puzzle').hidden = !practice;
  $('status').textContent = '';
  $('credits').open = false;
  const shareText = $('share-text');
  if (shareText) shareText.remove();
  renderCredits();
  render();
  announceScore(lastScore());
}

$('new-puzzle').addEventListener('click', () => {
  const nextIndex = practice ? (practiceDeck.indexOf(puzzle) + 1) % practiceDeck.length : 0;
  openPuzzle(practiceDeck[nextIndex], true);
  $('status').textContent = `Practice puzzle loaded. ${puzzle.title}.`;
});
$('daily-puzzle').addEventListener('click', () => {
  openPuzzle(dailyPuzzle, false);
  $('new-puzzle').focus();
});
openPuzzle(dailyPuzzle, false);
