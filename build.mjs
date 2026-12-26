import { build } from 'esbuild';
import { createHash } from 'node:crypto';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { puzzleModes } from './puzzle-modes.mjs';
import { photos } from './photos.mjs';
import { photoFraming } from './photo-framing.mjs';
import { deepTimePhotos, deepTimeFraming } from './deep-time.mjs';
import { galleries } from './galleries.mjs';
import { cladeLabels } from './clade-labels.mjs';
import { fullPhotos } from './full-photos.mjs';

const check = process.argv.includes('--check');
const files = new Map();
const manifest = {};
for (const [mode, { label, practice }] of Object.entries(puzzleModes)) {
  manifest[mode] = { label, practice: practice.map(compile) };
}

function compile(puzzle) {
  const { id, title } = puzzle;
  const species = puzzle.species.map(entry => {
    const source = deepTimePhotos[entry.id] || photos[entry.id];
    const photo = source && { kind: 'Photo', ...source };
    if (/^[ov]-/.test(entry.id)) {
      photo.thumbnail = `./assets/photos/cards/${entry.id}.webp`;
      photo.changes = 'Resized for the card';
    }
    const images = [photo, ...(galleries[entry.id] || [])].filter(Boolean)
      .map(image => ({ ...image, full: fullPhotos[image.src] }));
    return { ...entry, images, framing: deepTimeFraming[entry.id] || photoFraming[entry.id] };
  });
  const data = JSON.stringify({ ...puzzle, species, labels: cladeLabels[id] || [] });
  files.set(`play/${id}.json`, data);
  return { id, title, version: createHash('sha256').update(data).digest('hex').slice(0, 12) };
}

const result = await build({
  entryPoints: ['app.mjs'], bundle: true, format: 'esm', minify: true, write: false,
  define: { CLADLE_MODES: JSON.stringify(manifest) },
});
files.set('play/app.js', result.outputFiles[0].text);
if (!check) await mkdir('play', { recursive: true });
for (const [path, contents] of files) {
  if (check) {
    if (await readFile(path, 'utf8') !== contents) {
      throw new Error(`${path} is stale. Run npm run build.`);
    }
  } else {
    await writeFile(path, contents);
  }
}
console.log(`${check ? 'Verified' : 'Built'} browser bundle and ${files.size - 1} puzzles.`);
