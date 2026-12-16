import { cladeKey, leafIds, scoreTree } from './tree.mjs';
import { puzzles } from './puzzles.mjs';
import { photos } from './photos.mjs';

const limit = 6;
const dayLength = 86400000;
const startDay = Date.UTC(2026, 11, 16) / dayLength;
const now = new Date();
const day = Math.floor(now.getTime() / dayLength);
const offset = day - startDay;
const puzzle = puzzles[((offset % puzzles.length) + puzzles.length) % puzzles.length];
const species = new Map(puzzle.species.map(entry => [entry.id, entry]));
const initialForest = () => puzzle.species.map(entry => entry.id);
const key = `cladle:v1:${day}:${puzzle.id}`;
const $ = id => document.getElementById(id);
let forest = initialForest();
let guesses = [];
let undoStack = [];
let selection = [];

function validForest(value) {
  if (!Array.isArray(value) || !value.length) return false;
  const ids = value.flatMap(leafIds);
  return ids.length === species.size && new Set(ids).size === species.size
    && ids.every(id => species.has(id));
}

try {
  const saved = JSON.parse(localStorage.getItem(key));
  if (saved && validForest(saved.forest) && Array.isArray(saved.guesses)
      && saved.guesses.length <= limit) {
    saved.guesses.forEach(guess => scoreTree(guess, puzzle.answer));
    forest = saved.forest;
    guesses = saved.guesses;
  }
} catch {
  // Storage can be unavailable or contain data from an old build.
}

function save() {
  try {
    localStorage.setItem(key, JSON.stringify({ forest, guesses }));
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

function renderSpecies() {
  for (const entry of puzzle.species) {
    const card = node('div', 'species-card');
    const photo = photos[entry.id];
    if (photo) {
      const img = node('img', 'species-photo');
      img.src = photo.src;
      img.alt = '';
      img.decoding = 'async';
      img.addEventListener('error', () => img.remove());
      card.append(img);

      const credit = node('li');
      credit.append(link(entry.common, photo.url), ` by ${photo.creator} · `,
        photo.licenseUrl ? link(photo.license, photo.licenseUrl) : photo.license);
      $('credit-list').append(credit);
      $('credits').hidden = false;
    }
    const name = node('div');
    name.append(node('strong', '', entry.common), node('i', '', entry.scientific));
    card.append(name);
    $('species').append(card);
  }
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
  $('instructions').textContent = finished
    ? 'Your final submission'
    : forest.length === 1
      ? 'Your tree is complete. Submit it or split a group to revise it.'
      : 'Select two species or groups to join.';
  $('forest').replaceChildren();
  forest.forEach((tree, index) => {
    const group = node('div', 'group');
    if (!finished) {
      const label = leafIds(tree).map(id => species.get(id).common).join(', ');
      const button = node('button', 'group-select', typeof tree === 'string'
        ? label : `Group of ${leafIds(tree).length} species`);
      button.type = 'button';
      button.dataset.group = index;
      button.setAttribute('aria-label', `Select ${label}`);
      button.setAttribute('aria-pressed', selection.includes(index));
      button.addEventListener('click', () => {
        if (selection.includes(index)) selection = selection.filter(value => value !== index);
        else selection = [...selection.slice(-1), index];
        render();
        $('forest').querySelector(`[data-group="${index}"]`).focus();
      });
      group.append(button);
    }
    if (typeof tree !== 'string' || finished) {
      group.append(diagram(tree, score && score.matched));
    }
    $('forest').append(group);
  });
  $('edit-actions').hidden = finished;
  $('join').disabled = selection.length !== 2;
  $('split').disabled = selection.length !== 1 || !Array.isArray(forest[selection[0]]);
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

function edit(next) {
  undoStack.push(forest);
  forest = next;
  selection = [];
  save();
  render();
  $('forest').querySelector('button').focus();
}

$('join').addEventListener('click', () => {
  const [left, right] = selection.slice().sort((a, b) => a - b);
  const next = forest.slice();
  next[left] = [forest[left], forest[right]];
  next.splice(right, 1);
  edit(next);
});
$('split').addEventListener('click', () => {
  const next = forest.slice();
  next.splice(selection[0], 1, ...forest[selection[0]]);
  edit(next);
});
$('reset').addEventListener('click', () => edit(initialForest()));
$('undo').addEventListener('click', () => {
  forest = undoStack.pop();
  selection = [];
  save();
  render();
  $('forest').querySelector('button').focus();
});
$('submit').addEventListener('click', () => {
  guesses.push(forest[0]);
  const score = lastScore();
  selection = [];
  save();
  render();
  if (won(score) || guesses.length === limit) $('share').focus();
  else $('forest').querySelector('button').focus();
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
  const heading = `Cladle · ${now.toISOString().slice(0, 10)} · ${won(score) ? guesses.length : 'X'}/${limit}`;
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
$('date').textContent = new Intl.DateTimeFormat('en', {
  month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC'
}).format(now);
$('species-title').textContent = puzzle.title;
renderSpecies();
render();
announceScore(lastScore());
