export const expertBirdPuzzles = [
  {
    id: 'xb-shorebirds',
    title: 'Shorebirds, gulls, and auks',
    species: [
      { id: 'xb-puffin', common: 'Atlantic puffin', scientific: 'Fratercula arctica' },
      { id: 'xb-avocet', common: 'Pied avocet', scientific: 'Recurvirostra avosetta' },
      { id: 'xb-jacana', common: 'African jacana', scientific: 'Actophilornis africanus' },
      { id: 'xb-herring-gull', common: 'European herring gull', scientific: 'Larus argentatus' },
      { id: 'xb-oystercatcher', common: 'American oystercatcher', scientific: 'Haematopus palliatus' },
      { id: 'xb-dunlin', common: 'Dunlin', scientific: 'Calidris alpina' },
    ],
    answer: [['xb-oystercatcher', 'xb-avocet'], [['xb-jacana', 'xb-dunlin'], ['xb-herring-gull', 'xb-puffin']]],
    explanation: 'All six birds belong to Charadriiformes. The oystercatcher and avocet represent Charadrii, which branches off first. The jacana and dunlin represent Scolopaci, the sister group of Lari. The gull and puffin both belong to Lari.',
    source: { label: 'Černý and Natale (2022), comprehensive shorebird phylogeny', url: 'https://doi.org/10.1016/j.ympev.2022.107620' },
    sources: [{ label: 'Baker et al. (2007), the three major shorebird clades', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC2375939/' }],
  },
  {
    id: 'xb-waterfowl',
    title: 'Ducks, geese, and swans',
    species: [
      { id: 'xb-canada-goose', common: 'Canada goose', scientific: 'Branta canadensis' },
      { id: 'narrow-mallard', common: 'Mallard', scientific: 'Anas platyrhynchos' },
      { id: 'xb-whistling-duck', common: 'Lesser whistling duck', scientific: 'Dendrocygna javanica' },
      { id: 'xb-black-swan', common: 'Black swan', scientific: 'Cygnus atratus' },
      { id: 'xb-gadwall', common: 'Gadwall', scientific: 'Mareca strepera' },
      { id: 'xb-greylag', common: 'Greylag goose', scientific: 'Anser anser' },
    ],
    answer: ['xb-whistling-duck', [['narrow-mallard', 'xb-gadwall'], ['xb-black-swan', ['xb-canada-goose', 'xb-greylag']]]],
    explanation: 'The whistling duck represents an early-diverging waterfowl lineage. The mallard and gadwall both belong to the dabbling-duck tribe Anatini. The two geese belong to Anserini and join the swan in Anserinae.',
    source: { label: 'Sun et al. (2017), waterfowl phylogeny', url: 'https://doi.org/10.1371/journal.pone.0184529' },
    sources: [
      { label: 'Waterfowl genome phylogeny (2026), including geese and swans', url: 'https://doi.org/10.1093/molbev/msag018' },
      { label: 'Gadwall mitogenome study (2019), figure 1', url: 'https://doi.org/10.1080/23802359.2019.1667277' },
    ],
  },
];