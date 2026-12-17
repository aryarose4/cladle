import { extinctMammalPuzzles } from './extinct-mammal-puzzles.mjs';
import { extinctMammalPhotos, extinctMammalGalleries, extinctMammalFraming } from './extinct-mammal-media.mjs';
import { dinosaurPuzzles } from './extinct-dinosaur-puzzles.mjs';
import { dinosaurPhotos, dinosaurGalleries, dinosaurFraming } from './extinct-dinosaur-media.mjs';
import { standardFossilPuzzles } from './puzzles-standard-fossils.mjs';
import { standardFossilPhotos, standardFossilGalleries, standardFossilFraming } from './media-standard-fossils.mjs';

const dinosaurs = dinosaurPuzzles.map(puzzle => ({
  ...puzzle,
  species: puzzle.species.map(entry => ({ ...entry, extinct: true })),
}));

export const deepTimePuzzles = dinosaurs
  .flatMap((puzzle, index) => [puzzle, extinctMammalPuzzles[index]].filter(Boolean))
  .concat(extinctMammalPuzzles.slice(dinosaurs.length), standardFossilPuzzles);
export const deepTimePhotos = { ...dinosaurPhotos, ...extinctMammalPhotos, ...standardFossilPhotos };
export const deepTimeGalleries = { ...dinosaurGalleries, ...extinctMammalGalleries, ...standardFossilGalleries };
export const deepTimeFraming = { ...dinosaurFraming, ...extinctMammalFraming, ...standardFossilFraming };
