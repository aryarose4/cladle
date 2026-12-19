export const extinctMammalPuzzles = [
  {
    id: 'dt-mammal-elephant-relatives',
    title: 'Mammoths, mastodons, and living relatives',
    species: [
      { id: 'dt-mammal-mastodon', common: 'American mastodon', scientific: 'Mammut americanum', extinct: true },
      { id: 'mammal-asian-elephant', common: 'Asian elephant', scientific: 'Elephas maximus' },
      { id: 'dt-mammal-columbian', common: 'Columbian mammoth', scientific: 'Mammuthus columbi', extinct: true },
      { id: 'mammal-manatee', common: 'West Indian manatee', scientific: 'Trichechus manatus' },
      { id: 'mammal-elephant', common: 'African bush elephant', scientific: 'Loxodonta africana' },
      { id: 'dt-mammal-woolly', common: 'Woolly mammoth', scientific: 'Mammuthus primigenius', extinct: true },
    ],
    answer: [
      'mammal-manatee',
      ['dt-mammal-mastodon', ['mammal-elephant', ['mammal-asian-elephant', ['dt-mammal-columbian', 'dt-mammal-woolly']]]],
    ],
    explanation: 'Manatees sit outside the proboscidean branch that includes mastodons, mammoths, and elephants. Mastodons diverged before the elephant family split into the African elephant branch and the branch containing Asian elephants and mammoths. Both mammoths belong to Mammuthus. Ancient DNA shows that the Columbian mammoth arose through hybridization between a lineage related to woolly mammoths and another ancient mammoth lineage, an event a branching tree leaves out.',
    source: {
      label: 'Palkopoulou et al. (2018), genomes of extinct and living elephants, Figure 1',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC5856550/',
    },
    sources: [
      {
        label: 'van der Valk et al. (2021), Columbian mammoth hybrid ancestry',
        url: 'https://www.nature.com/articles/s41586-021-03224-9',
      },
      {
        label: 'Christmas et al. (2023), placental mammal phylogeny, Figure 1B',
        url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10250106/',
      },
    ],
  },
  {
    id: 'dt-mammal-ground-sloths',
    title: 'Ground sloths and their living cousins',
    species: [
      { id: 'dt-mammal-shasta-sloth', common: 'Shasta ground sloth', scientific: 'Nothrotheriops shastensis', extinct: true },
      { id: 'dt-mammal-hoffmann-sloth', common: 'Hoffmann’s two-toed sloth', scientific: 'Choloepus hoffmanni' },
      { id: 'dt-mammal-giant-anteater', common: 'Giant anteater', scientific: 'Myrmecophaga tridactyla' },
      { id: 'dt-mammal-megatherium', common: 'Giant ground sloth', scientific: 'Megatherium americanum', extinct: true },
      { id: 'dt-mammal-brown-throated-sloth', common: 'Brown-throated sloth', scientific: 'Bradypus variegatus' },
      { id: 'dt-mammal-mylodon', common: 'Darwin’s ground sloth', scientific: 'Mylodon darwinii', extinct: true },
    ],
    answer: [
      'dt-mammal-giant-anteater',
      [
        ['dt-mammal-hoffmann-sloth', 'dt-mammal-mylodon'],
        ['dt-mammal-brown-throated-sloth', ['dt-mammal-megatherium', 'dt-mammal-shasta-sloth']],
      ],
    ],
    explanation: 'Anteaters and sloths are the two living branches of Pilosa. Ancient mitochondrial DNA and fossil collagen place two-toed sloths on the same branch as Darwin’s ground sloth. This puzzle follows the fossil collagen tree of Presslee and colleagues, in which the giant and Shasta ground sloths share a more recent ancestor with each other than with three-toed sloths. A mitochondrial DNA study instead groups the Shasta ground sloth with the three-toed sloth among these three species.',
    source: {
      label: 'Presslee et al. (2019), sloth relationships from ancient collagen',
      url: 'https://www.nature.com/articles/s41559-019-0909-z',
    },
    sources: [
      {
        label: 'Delsuc et al. (2019), sloth evolutionary history from ancient mitochondrial genomes',
        url: 'https://pubmed.ncbi.nlm.nih.gov/31178321/',
      },
    ],
  },
];
