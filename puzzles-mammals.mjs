const platypus = { id: 'mammal-platypus', common: 'Platypus', scientific: 'Ornithorhynchus anatinus' };
const echidna = { id: 'mammal-echidna', common: 'Short-beaked echidna', scientific: 'Tachyglossus aculeatus' };
const elephant = { id: 'mammal-elephant', common: 'African bush elephant', scientific: 'Loxodonta africana' };
const manatee = { id: 'mammal-manatee', common: 'West Indian manatee', scientific: 'Trichechus manatus' };
const horse = { id: 'mammal-horse', common: 'Domestic horse', scientific: 'Equus caballus' };
const rhino = { id: 'mammal-rhino', common: 'White rhinoceros', scientific: 'Ceratotherium simum' };
const cattle = { id: 'cattle', common: 'Domestic cattle', scientific: 'Bos taurus' };
const hippo = { id: 'hippo', common: 'Pygmy hippopotamus', scientific: 'Choeropsis liberiensis' };
const dolphin = { id: 'dolphin', common: 'Common bottlenose dolphin', scientific: 'Tursiops truncatus' };
const cat = { id: 'cat', common: 'Domestic cat', scientific: 'Felis catus' };
const lion = { id: 'lion', common: 'Lion', scientific: 'Panthera leo' };
const koala = { id: 'koala', common: 'Koala', scientific: 'Phascolarctos cinereus' };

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
const felidSource = {
  label: 'Li et al. (2016), nuclear genomes of living cats, figure 1',
  url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC4691742/',
};

export const mammalPuzzles = [
  {
    id: 'mammal-odd-and-even',
    title: 'Horses, rhinos, and even-toed relatives',
    species: [hippo, horse, dolphin, rhino, cattle],
    answer: [['mammal-horse', 'mammal-rhino'], ['cattle', ['hippo', 'dolphin']]],
    explanation: 'Horses and rhinos are odd-toed ungulates. The dolphin belongs to the even-toed ungulate branch, where it shares a more recent ancestor with the hippo than either species shares with cattle.',
    source: placentalSource,
    sources: [cetaceanSource],
  },
  {
    id: 'mammal-small-cat-lineages',
    title: 'Domestic cats, cheetahs, and big cats',
    species: [
      { id: 'puma', common: 'Puma', scientific: 'Puma concolor' },
      lion,
      { id: 'tiger', common: 'Tiger', scientific: 'Panthera tigris' },
      cat,
      { id: 'cheetah', common: 'Cheetah', scientific: 'Acinonyx jubatus' },
    ],
    answer: [['lion', 'tiger'], ['cat', ['cheetah', 'puma']]],
    explanation: 'Lions and tigers belong to the genus Panthera. Domestic cats, pumas, and cheetahs share the other major branch of living cats. Among those three, pumas and cheetahs share the most recent common ancestor.',
    source: felidSource,
  },
  {
    id: 'mammal-cats-horses-rhinos',
    title: 'Cats, horses, rhinos, and cattle',
    species: [rhino, lion, cattle, horse, cat],
    answer: ['cattle', [['lion', 'cat'], ['mammal-horse', 'mammal-rhino']]],
    explanation: 'The lion and domestic cat belong to Carnivora. The horse and rhino are odd-toed ungulates. In the genome-based tree used here, these two groups share a more recent ancestor with each other than either shares with cattle, an even-toed ungulate.',
    source: placentalSource,
    sources: [felidSource],
  },
  {
    id: 'mammal-egg-laying',
    broad: true,
    title: 'Egg-laying mammals and their relatives',
    species: [cat, echidna, koala, platypus, cattle],
    answer: [['mammal-platypus', 'mammal-echidna'], ['koala', ['cat', 'cattle']]],
    explanation: 'The platypus and echidna belong to the egg-laying mammal branch, the monotremes. The koala is a marsupial and shares a more recent ancestor with the placental mammals, represented here by the cat and cattle.',
    source: monotremeSource,
  },
  {
    id: 'mammal-elephants-and-manatees',
    broad: true,
    title: 'Elephants, manatees, and land mammals',
    species: [horse, elephant, cattle, manatee, rhino],
    answer: [['mammal-elephant', 'mammal-manatee'], ['cattle', ['mammal-horse', 'mammal-rhino']]],
    explanation: 'The elephant and manatee share a branch called Afrotheria. Horses, rhinos, and cattle share another major placental branch, Laurasiatheria. Of those three, horses and rhinos are closer relatives and both belong to the odd-toed ungulates.',
    source: placentalSource,
  },
  {
    id: 'mammal-swimmers',
    broad: true,
    title: 'Mammals that spend time in water',
    species: [dolphin, platypus, hippo, manatee, elephant],
    answer: ['mammal-platypus', [['mammal-elephant', 'mammal-manatee'], ['hippo', 'dolphin']]],
    explanation: 'The egg-laying platypus branches off before the split among these placental mammals. The manatee shares a branch with the elephant, and the dolphin shares a branch with the hippo. The manatee and dolphin evolved their flippers independently.',
    source: monotremeSource,
    sources: [placentalSource, cetaceanSource],
  },
];
