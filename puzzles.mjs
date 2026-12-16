export const puzzles = [
  {
    id: 'turtle-archosaurs',
    title: 'Birds, turtles, and their relatives',
    species: [
      { id: 'alligator', common: 'American alligator', scientific: 'Alligator mississippiensis' },
      { id: 'anole', common: 'Carolina anole', scientific: 'Anolis carolinensis' },
      { id: 'turtle', common: 'Painted turtle', scientific: 'Chrysemys picta' },
      { id: 'junglefowl', common: 'Red junglefowl', scientific: 'Gallus gallus' },
      { id: 'cat', common: 'Domestic cat', scientific: 'Felis catus' },
      { id: 'finch', common: 'Zebra finch', scientific: 'Taeniopygia guttata' },
    ],
    answer: ['cat', ['anole', ['turtle', ['alligator', ['junglefowl', 'finch']]]]],
    explanation: 'Birds and crocodilians are archosaurs. The painted turtle is closer to archosaurs than to the anole. The domestic cat represents the mammal branch, which split from the lineage leading to all five other species.',
    source: {
      label: 'Crawford et al. (2012), turtle phylogeny',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC3440978/',
    },
  },
  {
    id: 'great-apes',
    title: 'Great apes',
    species: [
      { id: 'human', common: 'Human', scientific: 'Homo sapiens' },
      { id: 'bonobo', common: 'Bonobo', scientific: 'Pan paniscus' },
      { id: 'orangutan', common: 'Bornean orangutan', scientific: 'Pongo pygmaeus' },
      { id: 'chimpanzee', common: 'Chimpanzee', scientific: 'Pan troglodytes' },
      { id: 'gorilla', common: 'Western gorilla', scientific: 'Gorilla gorilla' },
    ],
    answer: ['orangutan', ['gorilla', ['human', ['chimpanzee', 'bonobo']]]],
    explanation: 'Chimpanzees and bonobos share the most recent common ancestor in this group. Humans are equally closely related to both. The gorilla lineage diverged earlier, and the orangutan lineage diverged earlier still.',
    source: {
      label: 'Yoo et al. (2025), complete ape genomes',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC12058530/',
    },
  },
  {
    id: 'wild-cats',
    title: 'Wild cats',
    species: [
      { id: 'cheetah', common: 'Cheetah', scientific: 'Acinonyx jubatus' },
      { id: 'tiger', common: 'Tiger', scientific: 'Panthera tigris' },
      { id: 'lion', common: 'Lion', scientific: 'Panthera leo' },
      { id: 'lynx', common: 'Canada lynx', scientific: 'Lynx canadensis' },
      { id: 'leopard', common: 'Leopard', scientific: 'Panthera pardus' },
      { id: 'puma', common: 'Puma', scientific: 'Puma concolor' },
    ],
    answer: [['tiger', ['lion', 'leopard']], ['lynx', ['cheetah', 'puma']]],
    explanation: 'The lion, leopard, and tiger belong to the genus Panthera. Of those three, the lion and leopard share the most recent common ancestor. The cheetah and puma share a more recent ancestor with each other than either shares with the lynx.',
    source: {
      label: 'Armstrong et al. (2020), lion genome and felid phylogeny',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC6950864/',
    },
  },
  {
    id: 'whales-and-kin',
    title: 'Whales and their relatives',
    species: [
      { id: 'orca', common: 'Orca', scientific: 'Orcinus orca' },
      { id: 'cattle', common: 'Domestic cattle', scientific: 'Bos taurus' },
      { id: 'dolphin', common: 'Common bottlenose dolphin', scientific: 'Tursiops truncatus' },
      { id: 'hippo', common: 'Pygmy hippopotamus', scientific: 'Choeropsis liberiensis' },
      { id: 'blue-whale', common: 'Blue whale', scientific: 'Balaenoptera musculus' },
    ],
    answer: ['cattle', ['hippo', ['blue-whale', ['orca', 'dolphin']]]],
    explanation: 'Orcas and bottlenose dolphins are both members of the oceanic dolphin family. The blue whale belongs to the baleen whale branch. Hippos are the closest living relatives of cetaceans outside the cetacean group.',
    source: {
      label: 'McGowen et al. (2020), cetacean phylogeny',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC7164366/',
    },
  },
  {
    id: 'garden-crops',
    title: 'Food crops',
    species: [
      { id: 'tomato', common: 'Tomato', scientific: 'Solanum lycopersicum' },
      { id: 'rice', common: 'Asian rice', scientific: 'Oryza sativa' },
      { id: 'cabbage', common: 'Cabbage', scientific: 'Brassica oleracea' },
      { id: 'corn', common: 'Maize', scientific: 'Zea mays' },
      { id: 'potato', common: 'Potato', scientific: 'Solanum tuberosum' },
    ],
    answer: [['rice', 'corn'], ['cabbage', ['tomato', 'potato']]],
    explanation: 'Rice and maize are grasses in the monocot branch. Cabbage, tomato, and potato are eudicots. Tomato and potato both belong to the nightshade genus Solanum.',
    source: {
      label: 'Angiosperm Phylogeny Group (2016), flowering plant relationships',
      url: 'https://repository.naturalis.nl/pub/801236/APG-IV-A.pdf#page=4',
    },
  },
];
