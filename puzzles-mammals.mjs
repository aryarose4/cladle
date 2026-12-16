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

export const mammalPuzzles = [
  {
    id: 'mammal-odd-and-even',
    title: 'Zebras, rhinos, and even-toed relatives',
    species: [hippo, zebra, humpback, rhino, sheep],
    answer: [['mammal-zebra', 'mammal-rhino'], ['mammal-sheep', ['hippo', 'mammal-humpback']]],
    explanation: 'Zebras and rhinos are odd-toed ungulates. Whales descend from even-toed ungulates, and the humpback shares a more recent ancestor with the hippo than either shares with sheep.',
    source: placentalSource,
    sources: [cetaceanSource],
  },
  {
    id: 'mammal-small-cat-lineages',
    title: 'Hyenas, cheetahs, foxes, and bears',
    species: [
      stripedHyena, bear,
      { id: 'cheetah', common: 'Cheetah', scientific: 'Acinonyx jubatus' },
      fox, spottedHyena,
    ],
    answer: [['mammal-fox', 'mammal-bear'], ['cheetah', ['mammal-striped', 'mammal-spotted']]],
    explanation: 'Foxes and bears belong to Caniformia, the dog-like carnivorans. Hyenas share the other major branch, Feliformia, with the cheetah. The striped and spotted hyenas are members of the same family.',
    source: {
      label: 'Eizirik et al. (2010), carnivoran phylogeny',
      url: 'https://doi.org/10.1016/j.ympev.2010.01.033',
    },
  },
  {
    id: 'mammal-cats-horses-rhinos',
    title: 'From horses to carnivorans',
    species: [zebra, bear, sheep, horse, fox],
    answer: ['mammal-sheep', [['mammal-fox', 'mammal-bear'], ['mammal-horse', 'mammal-zebra']]],
    explanation: 'The horse and zebra belong to the genus Equus, and the fox and bear belong to Carnivora. In this genome-based tree, these groups share a more recent ancestor with each other than either shares with sheep.',
    source: placentalSource,
    sources: [{ label: 'Orlando et al. (2013), evolution of Equus', url: 'https://www.nature.com/articles/nature12323' }],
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
    ],
    answer: [['mammal-platypus', 'mammal-echidna'], ['koala', ['puma', 'human']]],
    explanation: 'The platypus and echidna belong to the egg-laying mammal branch, the monotremes. The koala is a marsupial and shares a more recent ancestor with the placental mammals, represented here by the puma and human.',
    source: monotremeSource,
  },
  {
    id: 'mammal-elephants-and-manatees',
    broad: true,
    title: 'Elephants, manatees, and land mammals',
    species: [horse, elephant, asianElephant, manatee, rhino],
    answer: [['mammal-manatee', ['mammal-elephant', 'mammal-asian-elephant']], ['mammal-horse', 'mammal-rhino']],
    explanation: 'The African and Asian elephants are the closest pair on their branch. They share an older common ancestor with the manatee in Afrotheria. The horse and rhino are odd-toed ungulates on a separate major placental branch.',
    source: placentalSource,
    sources: [{
      label: 'Palkopoulou et al. (2018), elephant genomes and relationships',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC5856550/',
    }],
  },
  {
    id: 'mammal-swimmers',
    broad: true,
    title: 'Mammals that spend time in water',
    species: [humpback, platypus, hippo, manatee, asianElephant],
    answer: ['mammal-platypus', [['mammal-asian-elephant', 'mammal-manatee'], ['hippo', 'mammal-humpback']]],
    explanation: 'The egg-laying platypus branches off before the split among these placental mammals. The manatee shares a branch with the elephant, and the whale shares a branch with the hippo. Manatees and whales evolved their flippers independently.',
    source: monotremeSource,
    sources: [placentalSource, cetaceanSource],
  },
];
