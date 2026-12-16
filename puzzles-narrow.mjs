const birdSource = { label: 'Stiller et al. (2024), bird family phylogeny, figure 1', url: 'https://www.nature.com/articles/s41586-024-07323-1#Fig1' };

export const narrowPuzzles = [
  {
    id: 'narrow-bird-branches',
    title: 'Ostriches, fowl, and landbirds',
    species: [
      { id: 'narrow-mallard', common: 'Mallard', scientific: 'Anas platyrhynchos' },
      { id: 'finch', common: 'Zebra finch', scientific: 'Taeniopygia guttata' },
      { id: 'narrow-ostrich', common: 'Common ostrich', scientific: 'Struthio camelus' },
      { id: 'narrow-turkey', common: 'Wild turkey', scientific: 'Meleagris gallopavo' },
      { id: 'narrow-peregrine', common: 'Peregrine falcon', scientific: 'Falco peregrinus' },
      { id: 'junglefowl', common: 'Red junglefowl', scientific: 'Gallus gallus' },
    ],
    answer: ['narrow-ostrich', [['narrow-mallard', ['junglefowl', 'narrow-turkey']], ['narrow-peregrine', 'finch']]],
    explanation: 'The ostrich is the only paleognath here. Among the remaining birds, the duck and the two landfowl form one branch, Galloanseres. Within that branch, the turkey and junglefowl are both galliforms. The falcon and finch represent Neoaves.',
    source: birdSource,
  },
  {
    id: 'narrow-falcons-and-parrots',
    title: 'Falcons, hawks, and parrots',
    species: [
      { id: 'narrow-peregrine', common: 'Peregrine falcon', scientific: 'Falco peregrinus' },
      { id: 'narrow-mallard', common: 'Mallard', scientific: 'Anas platyrhynchos' },
      { id: 'narrow-budgerigar', common: 'Budgerigar', scientific: 'Melopsittacus undulatus' },
      { id: 'narrow-chickadee', common: 'Black-capped chickadee', scientific: 'Poecile atricapillus' },
      { id: 'narrow-eagle', common: 'Bald eagle', scientific: 'Haliaeetus leucocephalus' },
      { id: 'narrow-hawk', common: 'Red-tailed hawk', scientific: 'Buteo jamaicensis' },
    ],
    answer: ['narrow-mallard', [['narrow-eagle', 'narrow-hawk'], ['narrow-peregrine', ['narrow-budgerigar', 'narrow-chickadee']]]],
    explanation: 'The mallard is the waterfowl outgroup. The hawk and eagle belong to the same family, Accipitridae. The falcon shares a more recent common ancestor with parrots and songbirds than it does with hawks. Among the three, parrots and songbirds are sister branches.',
    source: birdSource,
  },
  {
    id: 'narrow-crocodilians',
    title: 'Alligators, crocodiles, and gharials',
    species: [
      { id: 'narrow-gharial', common: 'Gharial', scientific: 'Gavialis gangeticus' },
      { id: 'narrow-chinese-alligator', common: 'Chinese alligator', scientific: 'Alligator sinensis' },
      { id: 'narrow-crocodile', common: 'Saltwater crocodile', scientific: 'Crocodylus porosus' },
      { id: 'narrow-caiman', common: 'Spectacled caiman', scientific: 'Caiman crocodilus' },
      { id: 'narrow-tomistoma', common: 'False gharial', scientific: 'Tomistoma schlegelii' },
      { id: 'narrow-ostrich', common: 'Common ostrich', scientific: 'Struthio camelus' },
    ],
    answer: ['narrow-ostrich', [['narrow-chinese-alligator', 'narrow-caiman'], ['narrow-crocodile', ['narrow-gharial', 'narrow-tomistoma']]]],
    explanation: 'The ostrich represents the bird branch outside Crocodylia. The alligator and caiman belong to Alligatoridae. The gharial and false gharial form a pair that shares a more recent common ancestor with the saltwater crocodile than with the alligator and caiman.',
    source: { label: 'Pan et al. (2021), mitogenome phylogeny of living crocodilians', url: 'https://academic.oup.com/zoolinnean/article-abstract/191/4/1075/5868621' },
    sources: [
      { label: 'Rio and Mannion (2021), the relationship of the two gharials', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC8428266/' },
      { label: 'Crawford et al. (2012), birds and crocodilians within Archosauria', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC3440978/' },
    ],
  },
  {
    id: 'narrow-cereal-grasses',
    title: 'Cereal grasses',
    species: [
      { id: 'corn', common: 'Maize', scientific: 'Zea mays' },
      { id: 'narrow-barley', common: 'Barley', scientific: 'Hordeum vulgare' },
      { id: 'rice', common: 'Asian rice', scientific: 'Oryza sativa' },
      { id: 'narrow-sorghum', common: 'Sorghum', scientific: 'Sorghum bicolor' },
      { id: 'narrow-wheat', common: 'Bread wheat', scientific: 'Triticum aestivum' },
    ],
    answer: [['corn', 'narrow-sorghum'], ['rice', ['narrow-barley', 'narrow-wheat']]],
    explanation: 'Maize and sorghum are members of the tribe Andropogoneae. Wheat and barley are members of the tribe Triticeae. Rice belongs to its own tribe, Oryzeae, within the same major branch of the grasses as wheat and barley.',
    source: { label: 'Grass Phylogeny Working Group III (2025), nuclear phylogeny of grasses', url: 'https://nph.onlinelibrary.wiley.com/doi/full/10.1111/nph.20263' },
    sources: [
      { label: 'Soreng et al. (2017), phylogenetic classification of grasses', url: 'https://onlinelibrary.wiley.com/doi/full/10.1111/jse.12262' },
    ],
  },
  {
    id: 'narrow-nightshade-crops',
    title: 'Nightshade crops',
    species: [
      { id: 'narrow-pepper', common: 'Bell pepper', scientific: 'Capsicum annuum' },
      { id: 'potato', common: 'Potato', scientific: 'Solanum tuberosum' },
      { id: 'cabbage', common: 'Cabbage', scientific: 'Brassica oleracea' },
      { id: 'narrow-eggplant', common: 'Eggplant', scientific: 'Solanum melongena' },
      { id: 'tomato', common: 'Tomato', scientific: 'Solanum lycopersicum' },
    ],
    answer: ['cabbage', ['narrow-pepper', ['narrow-eggplant', ['tomato', 'potato']]]],
    explanation: 'Cabbage belongs to the mustard family. The other crops are all nightshades. Pepper is in the genus Capsicum. Eggplant shares the genus Solanum with potato and tomato, and those last two share a more recent common ancestor among the species shown. Potato also carries ancestry from a wild Solanum lineage outside this roster.',
    source: { label: 'Deanna et al. (2026), phylogeny of the nightshade family', url: 'https://onlinelibrary.wiley.com/doi/full/10.1002/tax.70129' },
    sources: [
      { label: 'Messeder et al. (2024), nuclear phylogeny of Solanum', url: 'https://nph.onlinelibrary.wiley.com/doi/full/10.1111/nph.19849' },
      { label: 'Zhang et al. (2025), hybrid origin of the potato lineage', url: 'https://doi.org/10.1016/j.cell.2025.06.034' },
      { label: 'Angiosperm Phylogeny Group (2026), flowering plant classification', url: 'https://onlinelibrary.wiley.com/doi/10.1111/jse.70096' },
    ],
  },
];
