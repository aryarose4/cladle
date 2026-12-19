import { puzzles } from './puzzles.mjs';
import { deepTimePuzzles } from './deep-time.mjs';

const catalog = new Map([...puzzles, ...deepTimePuzzles].map(round => [round.id, round]));
const speciesById = new Map([...catalog.values()].flatMap(round => round.species.map(entry => [entry.id, entry])));
const bird = 'narrow-bird-branches';
const croc = 'narrow-crocodilians';
const turtle = 'turtle-archosaurs';
const monotreme = 'mammal-egg-laying';
const carnivore = 'mammal-small-cat-lineages';
const hoof = 'mammal-odd-and-even';
const whale = 'whales-and-kin';
const fish = {
  label: 'Betancur-R et al. (2017), bony fish phylogeny',
  url: 'https://doi.org/10.1186/s12862-017-0958-3',
};
const animal = 'animal-body-plans';
const jawedVertebrates = {
  label: 'Meyer et al. (2021), jawed vertebrate phylogeny',
  url: 'https://doi.org/10.1038/s41586-021-03198-8',
};
const amphibians = {
  label: 'Hime et al. (2021), amphibian phylogenomics',
  url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC7823230/',
};
const marsupials = {
  label: 'Meredith et al. (2009), diprotodontian marsupial phylogeny',
  url: 'https://pubmed.ncbi.nlm.nih.gov/19249373/',
};
const currentWaterfowl = {
  label: 'Wang et al. (2026), waterfowl genome phylogeny',
  url: 'https://doi.org/10.1093/molbev/msag018',
};
const placental = {
  label: 'Christmas et al. (2023), placental mammal relationships, figure 1',
  url: 'https://doi.org/10.1126/science.abn3943',
};
const plants = 'land-plant-lineages';
const crops = 'garden-crops';
const theropod = 'sf-theropods';
const elephant = 'dt-mammal-elephant-relatives';
const sloth = 'dt-mammal-ground-sloths';
const shorebird = 'xb-shorebirds';

// A branch lists its clade name followed by its two children. Tips use catalog IDs.
// Source keys reference the rounds that already credit the underlying phylogenies.
const standard = [
  ['farmyard', 'The farmyard family tree', [hoof, bird],
    'Red junglefowl and turkeys are closer to ducks than to any of the hoofed mammals. On the mammal branch, cattle and goats share a more recent ancestor than either does with horses.',
    ['Amniota', ['Galloanserae', 'narrow-mallard', ['Phasianidae', 'junglefowl', 'narrow-turkey']],
      ['Laurasiatheria', 'mammal-horse', ['Bovidae', 'cattle', 'mammal-goat']]]],
  ['predator-faces', 'Cats, hyenas, and dog-like carnivorans', [carnivore, 'wild-cats'],
    'A hyena shares a more recent ancestor with a lion or tiger than with a wolf. The harbor seal joins the wolf and fox on the other major branch of Carnivora.',
    ['Carnivora', ['Caniformia', 'mammal-harbor-seal', ['Canidae', 'mammal-gray-wolf', 'mammal-fox']],
      ['Feliformia', 'mammal-spotted', ['Panthera', 'lion', 'tiger']]]],
  ['horse-hooves', 'Horse, zebra, and other hoofed mammals', [hoof, { label: 'Steiner and Ryder (2011), phylogeny of odd-toed ungulates',
      url: 'https://academic.oup.com/zoolinnean/article/163/4/1289/2626600' }],
    'Horses and zebras belong to the same genus. Rhinoceroses are closer to both than cattle, sheep, or goats are.',
    ['Laurasiatheria', ['Perissodactyla', 'mammal-rhino', ['Equus', 'mammal-horse', 'mammal-zebra']],
      ['Bovidae', 'cattle', ['Caprinae', 'mammal-sheep', 'mammal-goat']]]],
  ['marine-giants', 'Large marine animals across the tree', [jawedVertebrates, whale, placental],
    'Whales and manatees breathe air and are more closely related to each other than either is to the shark or ray. Orcas are toothed whales, while blue and humpback whales have baleen.',
    ['Gnathostomata', ['Chondrichthyes', 'wide-shark', 'wide-stingray'],
      ['Osteichthyes', 'wide-tuna', ['Placentalia', 'mammal-manatee',
        ['Cetacea', 'orca', ['Balaenopteridae', 'blue-whale', 'mammal-humpback']]]]]],
  ['shore-and-reef', 'Shells and tentacles in the ocean', [animal, jawedVertebrates, fish],
    'Jellies and anemones form one branch. Octopus and nautilus share a cephalopod ancestor, and the shark and tuna share a vertebrate ancestor.',
    ['Eumetazoa', ['Cnidaria', 'jelly', 'wide-anemone'],
      ['Bilateria', ['Cephalopoda', 'octopus', 'wide-nautilus'], ['Gnathostomata', 'wide-shark', 'wide-tuna']]]],
  ['pond-life', 'Pond animals and a river fish', [jawedVertebrates, amphibians, turtle],
    'Frogs and toads are on the same branch of amphibians. The axolotl is a salamander, and the turtle and mallard share a more recent ancestor with each other than either does with amphibians.',
    ['Osteichthyes', 'wide-salmon', ['Tetrapoda', ['Lissamphibia', 'amp-axolotl', ['Anura', 'amp-frog', 'amp-toad']],
      ['Archelosauria', 'turtle', 'narrow-mallard']]]],
  ['bird-like-dinosaurs', 'From T. rex to birds in the farmyard', [theropod, bird],
    'Velociraptor is closer to birds than T. rex is. Among the living birds shown, turkeys and red junglefowl share a more recent ancestor than either does with the mallard or ostrich.',
    ['Coelurosauria', 'dt-dino-tyrannosaurus', ['Paraves', 'sf-velociraptor',
      ['Aves', 'narrow-ostrich', ['Galloanserae', 'narrow-mallard', ['Phasianidae', 'junglefowl', 'narrow-turkey']]]]]],
  ['reptile-and-dinosaur', 'Living reptiles and two fossil dinosaurs', [turtle, croc, theropod],
    'Crocodiles and alligators share a more recent ancestor with dinosaurs, including birds, than with turtles or lizards. Velociraptor is closer to the red junglefowl than T. rex is.',
    ['Sauropsida', 'anole', ['Archelosauria', 'turtle', ['Archosauria',
      ['Crocodylia', 'alligator', 'narrow-crocodile'],
      ['Coelurosauria', 'dt-dino-tyrannosaurus', ['Paraves', 'sf-velociraptor', 'junglefowl']]]]]],
  ['elephants-and-apes', 'Apes and elephants across deep time', [placental, elephant, 'great-apes'],
    'The mammoth shares a more recent ancestor with the Asian elephant than with the African elephant. Humans, chimpanzees, and gorillas form a separate branch of placental mammals.',
    ['Placentalia', ['Elephantidae', 'mammal-elephant', ['Elephantini', 'mammal-asian-elephant', 'dt-mammal-woolly']],
      ['Homininae', 'gorilla', [null, 'human', 'chimpanzee']]]],
  ['tree-climbers', 'Tree-climbing mammals and their relatives', [monotreme, marsupials, placental, 'great-apes'],
    'Koalas and sugar gliders are marsupials. The flying squirrel belongs with the primates on a separate branch, and the echidna is the only egg-laying mammal shown.',
    ['Mammalia', 'mammal-echidna', ['Theria', ['Diprotodontia', 'koala', 'sugar-glider'],
      ['Euarchontoglires', 'flying-squirrel', ['Hominidae', 'orangutan', [null, 'human', 'chimpanzee']]]]]],
  ['feathers-and-flight', 'Flight on three animal branches', [animal, turtle, bird],
    'The butterfly and mantis are insects. The flying fox is a mammal, and the flightless ostrich is closer to a flying duck or falcon than to any of the other animals shown.',
    ['Bilateria', ['Insecta', 'monarch', 'wide-mantis'],
      ['Amniota', 'wide-flying-fox', ['Aves', 'narrow-ostrich', ['Neognathae', 'narrow-mallard', 'narrow-peregrine']]]]],
  ['cold-coasts', 'Animals of cold coasts and seas', [jawedVertebrates, bird, carnivore, whale, placental],
    'The penguin is the only bird shown. The sea otter and harbor seal are both carnivorans, whereas the orca shares a more recent ancestor with the humpback whale.',
    ['Osteichthyes', 'wide-salmon', ['Amniota', 'ss-emperor-penguin',
      ['Laurasiatheria', ['Caniformia', 'mammal-sea-otter', 'mammal-harbor-seal'], ['Cetacea', 'orca', 'mammal-humpback']]]]],
  ['woodland-vertebrates', 'Birds and mammals of North American woods', [bird, carnivore],
    'The bald eagle and red-tailed hawk share a family. The wolf and bear sit on one branch of Carnivora, while the lynx belongs on the cat branch.',
    ['Amniota', ['Neognathae', 'wide-wood-duck', ['Telluraves', 'narrow-chickadee', ['Accipitridae', 'narrow-eagle', 'narrow-hawk']]],
      ['Carnivora', 'lynx', ['Caniformia', 'mammal-bear', 'mammal-gray-wolf']]]],
  ['wild-geese', 'Water birds and their dry-land cousins', [bird, currentWaterfowl],
    'The swan and goose share a more recent ancestor with each other than either does with the mallard. Turkeys and red junglefowl together form the other major branch of the group that includes ducks and landfowl.',
    ['Aves', 'narrow-ostrich', ['Galloanserae', ['Phasianidae', 'junglefowl', 'narrow-turkey'],
      ['Anatidae', 'narrow-mallard', ['Anserinae', 'xb-canada-goose', 'xb-black-swan']]]]],
  ['familiar-streams', 'From oceans and rivers to land vertebrates', [jawedVertebrates, amphibians, turtle, monotreme],
    'Salmon are more closely related to the tetrapods shown than to the shark. Among tetrapods, the axolotl branches off before the split between the turtle and the two egg-laying mammals.',
    ['Gnathostomata', 'wide-shark', ['Osteichthyes', 'wide-salmon',
      ['Tetrapoda', 'amp-axolotl', ['Amniota', 'turtle', ['Monotremata', 'mammal-platypus', 'mammal-echidna']]]]]],
  ['australian-branches', 'Australian mammals, reptiles, and birds', [monotreme, marsupials, turtle],
    'The platypus and echidna form the egg-laying mammal branch, while the koala and sugar glider are marsupials. The saltwater crocodile is a closer relative of the budgerigar than of any mammal here.',
    ['Amniota', ['Mammalia', ['Monotremata', 'mammal-platypus', 'mammal-echidna'], ['Diprotodontia', 'koala', 'sugar-glider']],
      ['Archosauria', 'narrow-crocodile', 'narrow-budgerigar']]],
  ['grocery-grains', 'Breakfast grains and vegetables', [crops, 'narrow-cereal-grasses', 'narrow-nightshade-crops'],
    'Rice, oats, wheat, and maize are grasses. Tomato and bell pepper sit together on the other branch, with cabbage as their more distant relative.',
    ['Angiospermae', ['Poaceae', 'corn', ['BOP clade', 'rice', ['Pooideae', 'sn-oat', 'narrow-wheat']]],
      ['Pentapetalae', 'cabbage', ['Solanaceae', 'tomato', 'narrow-pepper']]]],
  ['spores-seeds-pine', 'Spores, cones, and flowers', [plants, 'wide-seed-packaging', crops],
    'The fern lineage branches off before the seed plants. Pine and ginkgo are gymnosperms, while maize, tomato, and cabbage are flowering plants.',
    ['Euphyllophyta', 'bracken', ['Spermatophyta', ['Gymnospermae', 'wide-pine', 'ginkgo'],
      ['Angiospermae', 'corn', ['Pentapetalae', 'tomato', 'cabbage']]]]],
  ['long-snouts', 'Long snouts on different branches', [turtle, croc, placental, whale],
    'Crocodiles and alligators are closer to each other than to a turtle. Among the mammals, the hippo shares a more recent ancestor with the dolphin than with the rhinoceros.',
    ['Amniota', ['Archelosauria', 'turtle', ['Crocodylia', 'narrow-crocodile', 'alligator']],
      ['Laurasiatheria', 'mammal-rhino', ['Whippomorpha', 'hippo', 'dolphin']]]],
];

const expert = [
  ['guano-and-grazers', 'Bats, hoofed mammals, and carnivorans', [placental, carnivore],
    'In the genome-based tree of Christmas and colleagues, the flying fox branches off before the split between the even-toed hoofed mammals and the sampled odd-toed mammals and carnivorans. Hyenas, bears, and foxes share a carnivoran ancestor.',
    ['Scrotifera', 'wide-flying-fox', ['Fereuungulata', 'mammal-goat',
      ['Zooamata', 'wide-tapir', ['Carnivora', 'mammal-striped', ['Caniformia', 'mammal-bear', 'mammal-fox']]]]]],
  ['frogs-and-newts', 'Frogs, toads, and salamanders', ['amp-frogs', 'amp-salamanders'],
    'The Japanese giant salamander branches off before the axolotl and newt split. On the frog branch, the fire-bellied toad is an earlier split than the common toad and tree frog.',
    ['Lissamphibia', ['Caudata', 'amp-giant', ['Salamandroidea', 'amp-axolotl', 'amp-newt']],
      ['Anura', 'amp-firebelly', ['Hyloidea', 'amp-toad', 'amp-treefrog']]]],
  ['two-toed-and-three-toed', 'Sloths and elephants across deep time', [sloth, placental, elephant],
    'The giant ground sloth shares a more recent ancestor with the brown-throated sloth than with Hoffmann’s two-toed sloth. On the other branch, the woolly mammoth and Asian elephant share a more recent ancestor with each other than either does with the manatee.',
    [null, ['Paenungulata', 'mammal-manatee', ['Elephantidae', 'mammal-asian-elephant', 'dt-mammal-woolly']],
      ['Pilosa', 'dt-mammal-giant-anteater',
        ['Folivora', 'dt-mammal-hoffmann-sloth', ['Megatherioidea', 'dt-mammal-brown-throated-sloth', 'dt-mammal-megatherium']]]]],
  ['duck-shorebird', 'Two routes to a life near water', [bird, currentWaterfowl, shorebird],
    'The mallard is closer to the Canada goose than to the whistling duck. These waterfowl are on a separate branch from the shorebirds. Among the shorebirds shown, the jacana and dunlin group together, as do the gull and puffin.',
    ['Neognathae', ['Anseriformes', 'xb-whistling-duck', ['Anatidae', 'narrow-mallard', 'xb-canada-goose']],
      [null, ['Scolopaci', 'xb-jacana', 'xb-dunlin'], ['Lari', 'xb-herring-gull', 'xb-puffin']]]],
  ['crocodilian-jaws', 'Two branches of crocodilian jaws', [croc, turtle],
    'The gharial and false gharial share a more recent ancestor than either does with the saltwater crocodile. The American alligator and spectacled caiman group together.',
    ['Archosauria', 'narrow-mallard', ['Crocodylia', ['Alligatoridae', 'alligator', 'narrow-caiman'],
      ['Longirostres', 'narrow-crocodile', ['Gavialidae', 'narrow-gharial', 'narrow-tomistoma']]]]],
  ['ancient-grains', 'Grain fields and nightshades', [crops, 'narrow-cereal-grasses', 'narrow-nightshade-crops'],
    'Maize and sorghum share a more recent ancestor with each other than either does with rice or barley. Tobacco and bell pepper are both nightshades, and together they share a more recent ancestor than either does with cabbage.',
    ['Angiospermae', ['Poaceae', ['Andropogoneae', 'corn', 'narrow-sorghum'],
      ['BOP clade', 'rice', 'narrow-barley']],
      ['Pentapetalae', 'cabbage', ['Solanaceae', 'sn-tobacco', 'narrow-pepper']]]],
];

const leaves = branch => typeof branch === 'string'
  ? [branch]
  : [...leaves(branch[1]), ...leaves(branch[2])];

function answerFor(branch) {
  return typeof branch === 'string' ? branch : branch.slice(1).map(answerFor);
}

function labelsFor(branch) {
  if (typeof branch === 'string') return [];
  const [name, left, right] = branch;
  const children = [...labelsFor(left), ...labelsFor(right)];
  return name ? [{ name, members: leaves(branch) }, ...children] : children;
}

// Give each round a stable starting order that is independent of its answer.
function rosterFor(slug, tree) {
  function order(id) {
    let hash = 2166136261;
    for (const char of slug + '/' + id) {
      hash = Math.imul(hash ^ char.charCodeAt(0), 16777619);
    }
    return hash >>> 0;
  }
  return leaves(tree).sort((a, b) => order(a) - order(b)).map(id => speciesById.get(id));
}

function makePuzzle([slug, title, sourceIds, explanation, tree]) {
  const [source, ...sources] = sourceIds.map(reference =>
    typeof reference === 'string' ? catalog.get(reference).source : reference,
  );
  return {
    id: 'exp-' + slug,
    title,
    species: rosterFor(slug, tree),
    answer: answerFor(tree),
    explanation,
    source,
    sources,
  };
}

export const standardExpansion = standard.map(makePuzzle);
export const expertExpansion = expert.map(makePuzzle);
export const expansionCladeLabels = Object.fromEntries(
  [...standard, ...expert].map(([slug, , , , tree]) => ['exp-' + slug, labelsFor(tree)]),
);
