import { extinctMammalPuzzles } from './extinct-mammal-puzzles.mjs';
import { extinctMammalPhotos, extinctMammalGalleries, extinctMammalFraming } from './extinct-mammal-media.mjs';
import { dinosaurPuzzles } from './extinct-dinosaur-puzzles.mjs';
import { dinosaurPhotos, dinosaurGalleries, dinosaurFraming } from './extinct-dinosaur-media.mjs';

const dinosaurs = dinosaurPuzzles.map(puzzle => ({
  ...puzzle,
  species: puzzle.species.map(entry => ({ ...entry, extinct: true })),
}));

export const deepTimePuzzles = [...dinosaurs, ...extinctMammalPuzzles];
export const deepTimePhotos = { ...dinosaurPhotos, ...extinctMammalPhotos };
export const deepTimeGalleries = { ...dinosaurGalleries, ...extinctMammalGalleries };
export const deepTimeFraming = { ...dinosaurFraming, ...extinctMammalFraming };
