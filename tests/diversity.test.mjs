import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { puzzleCatalog } from '../puzzle-modes.mjs';
import { photos } from '../photos.mjs';
import { galleries } from '../galleries.mjs';
import { evidence } from '../diversity-other.mjs';

const species = new Map();
const triples = new Map();
const credits = new Set();

// For every trio, record the species outside the closest pair. Reusing
// the same three species in another round should give the same result.
function checkSplits(tree, id) {
  if (typeof tree === 'string') return [tree];
  const left = checkSplits(tree[0], id);
  const right = checkSplits(tree[1], id);
  for (const [inside, outside] of [[left, right], [right, left]]) {
    for (let a = 0; a < inside.length; a++) {
      for (let b = a + 1; b < inside.length; b++) {
        for (const outgroup of outside) {
          const key = [inside[a], inside[b], outgroup].sort().join(',');
          const prior = triples.get(key);
          if (prior) assert.equal(outgroup, prior.outgroup, `${id} conflicts with ${prior.id} on ${key}`);
          else triples.set(key, { outgroup, id });
        }
      }
    }
  }
  return left.concat(right);
}

for (const puzzle of puzzleCatalog) {
  checkSplits(puzzle.answer, puzzle.id);
  for (const { id, scientific } of puzzle.species) {
    if (species.has(id)) assert.equal(species.get(id), scientific, id);
    species.set(id, scientific);
  }
  if (!/^[ov]-/.test(puzzle.id)) continue;
  assert(puzzle.title && puzzle.explanation.length > 80, puzzle.id);
  const sources = [puzzle.source, ...puzzle.sources];
  for (const source of sources) assert(source.label && /^https:\/\//.test(source.url), puzzle.id);
  if (puzzle.id.startsWith('o-')) {
    assert.equal(evidence[puzzle.id].length, puzzle.species.length - 1);
    const urls = new Set(sources.map(source => source.url));
    for (const split of evidence[puzzle.id]) assert(urls.has(split.source.url), puzzle.id);
  }
}
assert.equal(new Set(species.values()).size, species.size);
assert(species.size >= 380);
for (const id of species.keys()) {
  if (!/^[ov]-/.test(id)) continue;
  const card = readFileSync(new URL(`../assets/photos/cards/${id}.webp`, import.meta.url));
  assert.equal(card.toString('ascii', 8, 12), 'WEBP', id);
  for (const photo of [photos[id], ...galleries[id]]) {
    assert(!credits.has(photo.url), photo.url);
    credits.add(photo.url);
  }
}
console.log(`Verified ${species.size} species and ${triples.size} distinct three-species relationships.`);
