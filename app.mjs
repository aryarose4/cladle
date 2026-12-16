import { cladeKey, leafIds, scoreTree } from './tree.mjs';
import { puzzles } from './puzzles.mjs';
import { photos } from './photos.mjs';
import { createBoard } from './board.mjs';

const limit = 6;
const dayLength = 86400000;
const startDay = Date.UTC(2026, 11, 16) / dayLength;
const now = new Date();
const day = Math.floor(now.getTime() / dayLength);
const offset = day - startDay;
const dailyIndex = ((offset % puzzles.length) + puzzles.length) % puzzles.length;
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
let selection = [];

function validForest(value) {
  if (!Array.isArray(value) || !value.length) return false;
  const ids = value.flatMap(leafIds);
  return ids.length === species.size && new Set(ids).size === species.size
    && ids.every(id => species.has(id));
}

const board = createBoard($('tree-board'), $('tree-lines'), $('board-items'), {
  select(tree) {
    selection = selection.includes(tree)
      ? selection.filter(item => item !== tree)
      : [...selection.slice(-1), tree];
    render();
    board.focus(tree);
  },
  join(a, b) {
    const [left, right] = [forest.indexOf(a), forest.indexOf(b)].sort((m, n) => m - n);
    if (left < 0 || left === right) return;
    const next = forest.slice();
    const branch = [forest[left], forest[right]];
    next[left] = branch;
    next.splice(right, 1);
    edit(next, branch);
  },
  moved: save
});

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

function diagram(tree, matched, isRoot = true) {
  if (typeof tree === 'string') return node('span', 'tip', species.get(tree).common);
  const branch = node('div', 'branch');
  if (!isRoot && matched && matched.includes(cladeKey(tree))) {
    branch.classList.add('matched');
    const badge = node('span', 'match-mark', '✓');
    badge.setAttribute('role', 'img');
    badge.setAttribute('aria-label', 'Correct clade');
    branch.append(badge);
  }
  const children = node('ul', 'branches');
  for (const child of tree) {
    const item = node('li');
    item.append(diagram(child, matched, false));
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

function render() {
  const score = lastScore();
  const finished = won(score) || guesses.length === limit;
  $('attempts').textContent = `${guesses.length} / ${limit} attempts`;
  let instructions = 'Drag the cards to arrange them. Click a + to connect two cards or brackets.';
  if (finished) instructions = 'Your final submission';
  else if (forest.length === 1) instructions = 'Submit your tree, or select its center dot to split it.';
  else if (selection.length === 1) instructions = 'Select another card or bracket to connect it.';
  else if (selection.length === 2) instructions = 'Click the + between the selected points to connect them.';
  $('instructions').textContent = instructions;
  board.render({ roster, names, positions, forest, selection, finished, matched: score ? score.matched : [] });
  $('edit-actions').hidden = finished;
  $('split').disabled = selection.length !== 1 || !Array.isArray(selection[0]);
  $('undo').disabled = undoStack.length === 0;
  $('reset').disabled = forest.every(tree => typeof tree === 'string');
  $('submit').disabled = forest.length !== 1;
  $('submit').hidden = finished;
  $('result').hidden = !finished;
  $('history').hidden = guesses.length === 0;
  if (finished) {
    $('solution').replaceChildren(diagram(puzzle.answer));
    $('explanation').textContent = puzzle.explanation;
    $('source').href = puzzle.source.url;
    $('source').textContent = puzzle.source.label;
  }
  renderHistory();
}

function renderHistory() {
  $('guesses').replaceChildren();
  guesses.forEach((guess, index) => {
    const score = scoreTree(guess, puzzle.answer);
    const details = node('details');
    details.append(node('summary', '', `Attempt ${index + 1} · ${score.correct} of ${score.total} clades correct`),
      diagram(guess, score.matched));
    $('guesses').append(details);
  });
}

function edit(next, focus = next[0]) {
  undoStack.push(forest);
  forest = next;
  selection = [];
  save();
  render();
  board.focus(focus);
}

$('split').addEventListener('click', () => {
  const next = forest.slice();
  const [group] = selection;
  next.splice(forest.indexOf(group), 1, ...group);
  edit(next, group[0]);
});
$('reset').addEventListener('click', () => edit(initialForest()));
$('undo').addEventListener('click', () => {
  forest = undoStack.pop();
  selection = [];
  save();
  render();
  board.focus(forest[0]);
});
$('submit').addEventListener('click', () => {
  guesses.push(forest[0]);
  const score = lastScore();
  selection = [];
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
    : `${score.correct} of ${score.total} clades correct.${guesses.length === limit ? ' All six attempts used.' : ''}`;
}

$('share').addEventListener('click', async () => {
  const score = lastScore();
  const rows = guesses.map(guess => {
    const result = scoreTree(guess, puzzle.answer);
    return '🟩'.repeat(result.correct) + '⬜'.repeat(result.total - result.correct);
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

function openPuzzle(index, isPractice) {
  puzzle = puzzles[index];
  practice = isPractice;
  key = `cladle:v1:${day}:${puzzle.id}`;
  roster = puzzle.species.map(entry => ({ ...entry, photo: photos[entry.id] }));
  species = new Map(roster.map(entry => [entry.id, entry]));
  names = new Map(roster.map(entry => [entry.id, entry.common]));
  forest = initialForest();
  positions = Object.create(null);
  guesses = [];
  selection = [];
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
  openPuzzle((puzzles.indexOf(puzzle) + 1) % puzzles.length, true);
  $('status').textContent = `Practice puzzle loaded. ${puzzle.title}.`;
});
$('daily-puzzle').addEventListener('click', () => {
  openPuzzle(dailyIndex, false);
  $('new-puzzle').focus();
});
openPuzzle(dailyIndex, false);
