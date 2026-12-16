const platypus = { id: 'mammal-platypus', common: 'Platypus', scientific: 'Ornithorhynchus anatinus' };
const echidna = { id: 'mammal-echidna', common: 'Short-beaked echidna', scientific: 'Tachyglossus aculeatus' };
const elephant = { id: 'mammal-elephant', common: 'African bush elephant', scientific: 'Loxodonta africana' };
const asianElephant = { id: 'mammal-asian-elephant', common: 'Asian elephant', scientific: 'Elephas maximus' };
const manatee = { id: 'mammal-manatee', common: 'West Indian manatee', scientific: 'Trichechus manatus' };
const horse = { id: 'mammal-horse', common: 'Domestic horse', scientific: 'Equus caballus' };
const zebra = { id: 'mammal-zebra', common: 'Plains zebra', scientific: 'Equus quagga' };
const rhino = { id: 'mammal-rhino', common: 'White rhinoceros', scientific: 'Ceratotherium simum' };
const sheep = { id: 'mammal-sheep', common: 'Domestic sheep', scientific: 'Ovis aries' };
const hippo = { id: 'hippo', common: 'Pygmy hippopotamus', scientific: 'Choeropsis liberiensis' };
const humpback = { id: 'mammal-humpback', common: 'Humpback whale', scientific: 'Megaptera novaeangliae' };
const fox = { id: 'mammal-fox', common: 'Red fox', scientific: 'Vulpes vulpes' };
const bear = { id: 'mammal-bear', common: 'Brown bear', scientific: 'Ursus arctos' };
const spottedHyena = { id: 'mammal-spotted', common: 'Spotted hyena', scientific: 'Crocuta crocuta' };
const stripedHyena = { id: 'mammal-striped', common: 'Striped hyena', scientific: 'Hyaena hyaena' };
const goat = { id: 'mammal-goat', common: 'Domestic goat', scientific: 'Capra hircus' };
const wolf = { id: 'mammal-gray-wolf', common: 'Gray wolf', scientific: 'Canis lupus' };
const otter = { id: 'mammal-sea-otter', common: 'Sea otter', scientific: 'Enhydra lutris' };
const seal = { id: 'mammal-harbor-seal', common: 'Harbor seal', scientific: 'Phoca vitulina' };
const tapir = { id: 'wide-tapir', common: 'South American tapir', scientific: 'Tapirus terrestris' };
const chimp = { id: 'chimpanzee', common: 'Chimpanzee', scientific: 'Pan troglodytes' };

const placentalSource = {
  label: 'Christmas et al. (2023), placental mammal phylogeny, figure 1B',
  url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10250106/',
};
const monotremeSource = {
  label: 'Zhou et al. (2021), platypus and echidna genomes, figure 1A',
  url: 'https://www.nature.com/articles/s41586-020-03039-0',
};
const cetaceanSource = {
  label: 'McGowen et al. (2020), cetacean phylogeny',
  url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC7164366/',
};
const carnivoranSource = {
  label: 'Eizirik et al. (2010), carnivoran phylogeny',
  url: 'https://doi.org/10.1016/j.ympev.2010.01.033',
};
const perissodactylSource = {
  label: 'Steiner and Ryder (2011), phylogeny of odd-toed ungulates',
  url: 'https://academic.oup.com/zoolinnean/article/163/4/1289/2626600',
};

export const mammalPuzzles = [
  {
    id: 'mammal-odd-and-even',
    title: 'Zebras, rhinos, and even-toed relatives',
    species: [hippo, zebra, humpback, goat, rhino, sheep],
    answer: [['mammal-zebra', 'mammal-rhino'], [['mammal-sheep', 'mammal-goat'], ['hippo', 'mammal-humpback']]],
    explanation: 'Zebras and rhinos are odd-toed ungulates. Whales descend from even-toed ungulates. The humpback shares a more recent ancestor with the hippo than either shares with sheep or goats, which are both bovids.',
    source: placentalSource,
    sources: [cetaceanSource],
  },
  {
    id: 'mammal-small-cat-lineages',
    title: 'Hyenas, cheetahs, foxes, and bears',
    species: [
      stripedHyena, bear,
      { id: 'cheetah', common: 'Cheetah', scientific: 'Acinonyx jubatus' },
      fox, spottedHyena, wolf,
    ],
    answer: [[['mammal-fox', 'mammal-gray-wolf'], 'mammal-bear'], ['cheetah', ['mammal-striped', 'mammal-spotted']]],
    explanation: 'The fox and wolf are both canids. They share the dog-like carnivoran branch, Caniformia, with the bear. Hyenas share the other major branch, Feliformia, with the cheetah. The striped and spotted hyenas are members of the same family.',
    source: carnivoranSource,
  },
  {
    id: 'mammal-cats-horses-rhinos',
    title: 'From horses to carnivorans',
    species: [zebra, tapir, bear, sheep, horse, fox],
    answer: ['mammal-sheep', [['mammal-fox', 'mammal-bear'], ['wide-tapir', ['mammal-horse', 'mammal-zebra']]]],
    explanation: 'The horse and zebra belong to the genus Equus. The tapir joins them among the odd-toed ungulates. The fox and bear belong to Carnivora. In this genome-based tree, the odd-toed ungulates and carnivorans share a more recent ancestor with each other than either shares with sheep.',
    source: placentalSource,
    sources: [perissodactylSource],
  },
  {
    id: 'mammal-egg-laying',
    broad: true,
    title: 'Egg-laying mammals and their relatives',
    species: [
      { id: 'puma', common: 'Puma', scientific: 'Puma concolor' },
      echidna,
      { id: 'koala', common: 'Koala', scientific: 'Phascolarctos cinereus' },
      platypus,
      { id: 'human', common: 'Human', scientific: 'Homo sapiens' },
      { id: 'sugar-glider', common: 'Sugar glider', scientific: 'Petaurus breviceps' },
      { id: 'cheetah', common: 'Cheetah', scientific: 'Acinonyx jubatus' },
      chimp,
    ],
    answer: [['mammal-platypus', 'mammal-echidna'], [['koala', 'sugar-glider'], [['puma', 'cheetah'], ['human', 'chimpanzee']]]],
    explanation: 'The platypus and echidna belong to the egg-laying mammal branch, the monotremes. The koala and sugar glider are marsupials. The two cats and two primates belong to separate branches of placental mammals.',
    source: monotremeSource,
    sources: [placentalSource],
  },
  {
    id: 'mammal-elephants-and-manatees',
    broad: true,
    title: 'Elephants, manatees, and land mammals',
    species: [horse, elephant, asianElephant, manatee, rhino, tapir,
      { id: 'flying-squirrel', common: 'Southern flying squirrel', scientific: 'Glaucomys volans' }],
    answer: [['mammal-manatee', ['mammal-elephant', 'mammal-asian-elephant']], ['flying-squirrel', ['mammal-horse', ['mammal-rhino', 'wide-tapir']]]],
    explanation: 'The two elephants share an older common ancestor with the manatee in Afrotheria. The flying squirrel represents the rodent branch. The horse, rhinoceros, and tapir are odd-toed ungulates, with the tapir and rhino closer to one another than either is to the horse.',
    source: placentalSource,
    sources: [{
      label: 'Palkopoulou et al. (2018), elephant genomes and relationships',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC5856550/',
    }, perissodactylSource],
  },
  {
    id: 'mammal-swimmers',
    broad: true,
    title: 'Mammals that spend time in water',
    species: [humpback, otter, platypus, hippo, seal, manatee, asianElephant, echidna,
      { id: 'orca', common: 'Orca', scientific: 'Orcinus orca' }],
    answer: [['mammal-platypus', 'mammal-echidna'], [['mammal-asian-elephant', 'mammal-manatee'], [['mammal-sea-otter', 'mammal-harbor-seal'], ['hippo', ['mammal-humpback', 'orca']]]]],
    explanation: 'The platypus and echidna are monotremes. Among the placental mammals here, the manatee groups with the elephant, the sea otter with the seal, and the orca and humpback with the hippo. These groups entered the water independently.',
    source: monotremeSource,
    sources: [placentalSource, cetaceanSource, carnivoranSource],
  },
];
