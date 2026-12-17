import { puzzles } from './puzzles.mjs';
import { deepTimePuzzles } from './deep-time.mjs';
import { standardExpansion, expertExpansion } from './puzzles-expansion.mjs';
import { hardExpertPuzzles } from './puzzles-hard-expert.mjs';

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
const expertOpening = [
  'narrow-bird-branches',
  'dt-dino-tyrannosauroids',
  'xb-waterfowl',
  'dt-mammal-ground-sloths',
  'narrow-falcons-and-parrots',
  'dt-dino-ceratopsians',
  'xb-shorebirds',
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
const catalog = [...puzzles, ...deepTimePuzzles];
export const puzzleCatalog = [...catalog, ...standardExpansion, ...expertExpansion, ...hardExpertPuzzles];
const byId = new Map(catalog.map(round => [round.id, round]));
const standard = standardIds.map(id => byId.get(id));
const featured = expertOpening.map(id => byId.get(id));
const scheduled = new Set([...standard, ...featured]);

// Spread similar rosters apart without rerouting already scheduled daily puzzles.
function varyOrder(rounds, previous = []) {
  const ordered = [];
  const remaining = rounds.slice();
  while (remaining.length) {
    const recent = previous.concat(ordered).slice(-3).reverse()
      .map(round => new Set(round.species.map(entry => entry.id)));
    function overlap(round) {
      return recent.reduce((sum, species, i) => sum + (3 - i)
        * round.species.filter(entry => species.has(entry.id)).length, 0);
    }
    const next = remaining.reduce((best, candidate) => overlap(candidate) < overlap(best) ? candidate : best);
    ordered.push(next);
    remaining.splice(remaining.indexOf(next), 1);
  }
  return ordered;
}

const expert = featured.concat(varyOrder(catalog.filter(round => !scheduled.has(round)), featured));
const newStandard = varyOrder(standardExpansion, standard);
const newExpert = varyOrder(expertExpansion, expert);
const previousExpertDeck = expert.concat(newExpert);
const previousStandardDeck = standard.concat(newStandard);
const reclassified = varyOrder(previousExpertDeck.filter(round => reclassifiedIds.has(round.id)), previousStandardDeck);
const harder = varyOrder(hardExpertPuzzles, previousExpertDeck);
const replacements = harder.slice();
// Reuse vacated Expert positions so retained rounds keep their positions in the daily rotation.
const expertDeck = previousExpertDeck.map(round => reclassifiedIds.has(round.id)
  ? replacements.shift() : round).filter(Boolean).concat(replacements);
export const puzzleModes = {
  standard: { label: 'Standard', deck: previousStandardDeck.concat(reclassified), practice: reclassified.concat(newStandard, standard) },
  expert: { label: 'Expert', deck: expertDeck, practice: harder.concat(newExpert, expert).filter(round => !reclassifiedIds.has(round.id)) },
};

export function dailyPuzzle(mode, offset) {
  const { deck } = puzzleModes[mode];
  return deck[((offset % deck.length) + deck.length) % deck.length];
}
