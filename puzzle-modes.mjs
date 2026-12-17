import { puzzles } from './puzzles.mjs';
import { deepTimePuzzles } from './deep-time.mjs';
import { standardExpansion, expertExpansion } from './puzzles-expansion.mjs';
import { hardExpertPuzzles } from './puzzles-hard-expert.mjs';
import { largerReplacements, largerStandard, largerExpert } from './puzzles-larger.mjs';

// Standard rounds use familiar common names and span more than one family.
// New rounds default to Expert until their roster has been reviewed.
const standardIds = [
  'turtle-archosaurs',
  'dt-mammal-elephant-relatives',
  'garden-crops',
  'sf-theropods',
  'whales-and-kin',
  'wings-and-flippers',
  'mammal-odd-and-even',
  'mammal-small-cat-lineages',
  'mammal-cats-horses-rhinos',
  'mammal-elephants-and-manatees',
  'mammal-swimmers',
];
const reclassifiedIds = new Set([
  'animal-body-plans',
  'mammal-egg-laying',
  'narrow-bird-branches',
  'narrow-falcons-and-parrots',
  'wide-eggs-and-young',
  'wide-eyes',
  'wide-flight',
  'wide-seed-packaging',
  'wide-swimmers',
  'wide-tentacles',
]);
const standardRoster = new Set([...standardIds, ...reclassifiedIds]);
const catalog = [...puzzles, ...deepTimePuzzles].map(round => largerReplacements.get(round.id) || round);
const standard = catalog.filter(round => standardRoster.has(round.id));
const expert = catalog.filter(round => !standardRoster.has(round.id));
const updated = rounds => rounds.map(round => largerReplacements.get(round.id) || round);
const standardDeck = [...largerStandard, ...updated(standardExpansion), ...standard];
const expertDeck = [...largerExpert, ...updated(hardExpertPuzzles), ...updated(expertExpansion), ...expert];

export const puzzleModes = {
  standard: { label: 'Standard', deck: standardDeck },
  expert: { label: 'Expert', deck: expertDeck },
};
export const puzzleCatalog = [...standardDeck, ...expertDeck];
