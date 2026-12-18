import { puzzles } from './puzzles.mjs';
import { deepTimePuzzles } from './deep-time.mjs';
import { standardExpansion, expertExpansion } from './puzzles-expansion.mjs';
import { hardExpertPuzzles } from './puzzles-hard-expert.mjs';
import { largerReplacements, largerStandard, largerExpert } from './puzzles-larger.mjs';
import { highThresholdPuzzles } from './puzzles-high-threshold.mjs';
import { createQueueExpansion } from './puzzles-queue-expansion.mjs';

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
const practiceOnly = new Set([
  'great-apes',
  'land-plant-lineages',
  'narrow-cereal-grasses',
  'narrow-nightshade-crops',
]);
const standardRoster = new Set([...standardIds, ...reclassifiedIds]);
const catalog = [...puzzles, ...deepTimePuzzles].map(round => largerReplacements.get(round.id) || round);
const standard = catalog.filter(round => standardRoster.has(round.id));
const expert = catalog.filter(round => !standardRoster.has(round.id));
const updated = rounds => rounds.map(round => largerReplacements.get(round.id) || round);
const baseStandard = [...largerStandard, ...updated(standardExpansion), ...standard];
const baseExpert = [...highThresholdPuzzles, ...largerExpert, ...updated(hardExpertPuzzles), ...updated(expertExpansion), ...expert];
const queueExpansion = createQueueExpansion([...baseStandard, ...baseExpert]);
const standardDeck = [...baseStandard, ...queueExpansion.standardQueueExpansion];
const expertPractice = [...baseExpert, ...queueExpansion.expertQueueExpansion];
const expertDeck = expertPractice.filter(round => !practiceOnly.has(round.id));

export const { queueCladeLabels, queueSplitEvidence } = queueExpansion;

export const puzzleModes = {
  standard: { label: 'Standard', deck: standardDeck, practice: standardDeck },
  expert: { label: 'Expert', deck: expertDeck, practice: expertPractice },
};
export const puzzleCatalog = [...standardDeck, ...expertPractice];
