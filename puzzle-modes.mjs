import { puzzles } from './puzzles.mjs';
import { deepTimePuzzles } from './deep-time.mjs';
import { standardExpansion, expertExpansion } from './puzzles-expansion.mjs';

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
const catalog = [...puzzles, ...deepTimePuzzles];
export const puzzleCatalog = [...catalog, ...standardExpansion, ...expertExpansion];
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
export const puzzleModes = {
  standard: { label: 'Standard', deck: standard.concat(newStandard), practice: newStandard.concat(standard) },
  expert: { label: 'Expert', deck: expert.concat(newExpert), practice: newExpert.concat(expert) },
};

export function dailyPuzzle(mode, offset) {
  const { deck } = puzzleModes[mode];
  return deck[((offset % deck.length) + deck.length) % deck.length];
}
