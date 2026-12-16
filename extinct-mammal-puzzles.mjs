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
];
