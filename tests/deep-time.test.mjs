import assert from 'assert';
import { statSync } from 'fs';
import { deepTimePhotos, deepTimePuzzles } from '../deep-time.mjs';
import { galleries } from '../galleries.mjs';
import { photos } from '../photos.mjs';
import { puzzleCatalog } from '../puzzle-modes.mjs';
import { puzzles } from '../puzzles.mjs';
import { leafIds } from '../tree.mjs';

function checkImage(image) {
  assert(image && image.creator && image.license && image.licenseUrl && image.url);
  assert(image.src.startsWith('./assets/photos/'));
  assert(statSync(new URL(`../${image.src}`, import.meta.url)).size > 0);
}

const puzzleIds = new Set(puzzles.map(puzzle => puzzle.id));
const knownSpecies = new Set(puzzleCatalog.flatMap(puzzle => puzzle.species.map(entry => entry.id)));
assert(deepTimePuzzles.length >= 2);
for (const puzzle of deepTimePuzzles) {
  assert(!puzzleIds.has(puzzle.id));
  puzzleIds.add(puzzle.id);
  assert(puzzle.source.url.startsWith('https://'));
  assert(puzzle.species.length >= 6 && puzzle.species.length <= 10);
  assert(puzzle.species.some(entry => entry.extinct));
  assert.deepStrictEqual(leafIds(puzzle.answer).sort(), puzzle.species.map(entry => entry.id).sort());
  for (const entry of puzzle.species) {
    knownSpecies.add(entry.id);
    const main = deepTimePhotos[entry.id] || photos[entry.id];
    checkImage(main);
    if (entry.extinct) assert.strictEqual(main.kind, 'Reconstruction', entry.id);
    else assert.notStrictEqual(main.kind, 'Fossil', entry.id);
  }
}

let fossils = 0;
for (const id of knownSpecies) {
  checkImage(deepTimePhotos[id] || photos[id]);
  assert(galleries[id] && galleries[id].length > 0, `Missing alternate image for ${id}`);
}
for (const [id, images] of Object.entries(galleries)) {
  assert(knownSpecies.has(id), id);
  const paths = new Set([(deepTimePhotos[id] || photos[id]).src]);
  for (const image of images) {
    checkImage(image);
    assert(!paths.has(image.src), image.src);
    paths.add(image.src);
    if (image.kind === 'Fossil') fossils++;
  }
}
assert(fossils > 0);
console.log('Deep Time roster and gallery tests passed');
