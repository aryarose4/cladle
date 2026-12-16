import { mammalPuzzles } from './puzzles-mammals.mjs';
import { amphibianPuzzles } from './puzzles-amphibians.mjs';
import { narrowPuzzles } from './puzzles-narrow.mjs';
import { widePuzzles } from './puzzles-wide.mjs';

export const starterPuzzles = [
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
  {
    id: 'mammal-gliders',
    broad: true,
    title: 'Gliding mammals',
    species: [
      { id: 'sugar-glider', common: 'Sugar glider', scientific: 'Petaurus breviceps' },
      { id: 'flying-squirrel', common: 'Southern flying squirrel', scientific: 'Glaucomys volans' },
      { id: 'koala', common: 'Koala', scientific: 'Phascolarctos cinereus' },
      { id: 'human', common: 'Human', scientific: 'Homo sapiens' },
      { id: 'blue-whale', common: 'Blue whale', scientific: 'Balaenoptera musculus' },
      { id: 'cat', common: 'Domestic cat', scientific: 'Felis catus' },
    ],
    answer: [['koala', 'sugar-glider'], [['human', 'flying-squirrel'], ['cat', 'blue-whale']]],
    explanation: 'The sugar glider and flying squirrel evolved their gliding membranes independently. The sugar glider groups with the koala on the marsupial branch. Among the placental mammals shown, the flying squirrel and human share the primate and rodent branch, while the cat and blue whale share a branch called Laurasiatheria.',
    source: { label: 'Meredith et al. (2011), mammal phylogeny, figure 1', url: 'https://xiangyu-hao.github.io/links/Meredith_2011_Science.pdf#page=1' },
    sources: [
      { label: 'Feigin et al. (2023), independent origins of gliding membranes', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10038344/' },
    ],
  },
  {
    id: 'land-plant-lineages',
    broad: true,
    title: 'Liverworts, ferns, and seed plants',
    species: [
      { id: 'ginkgo', common: 'Ginkgo', scientific: 'Ginkgo biloba' },
      { id: 'corn', common: 'Maize', scientific: 'Zea mays' },
      { id: 'liverwort', common: 'Common liverwort', scientific: 'Marchantia polymorpha' },
      { id: 'tomato', common: 'Tomato', scientific: 'Solanum lycopersicum' },
      { id: 'bracken', common: 'Common bracken', scientific: 'Pteridium aquilinum' },
      { id: 'cabbage', common: 'Cabbage', scientific: 'Brassica oleracea' },
    ],
    answer: ['liverwort', ['bracken', ['ginkgo', ['corn', ['tomato', 'cabbage']]]]],
    explanation: 'The liverwort represents a bryophyte lineage outside the vascular plants. Bracken is a vascular plant that reproduces by spores. Ginkgo and the three flowering plants belong to the seed plant branch. Among the flowering plants shown, tomato and cabbage are both eudicots.',
    source: { label: 'One Thousand Plant Transcriptomes Initiative (2019), green plant phylogeny', url: 'https://www.nature.com/articles/s41586-019-1693-2' },
    sources: [
      { label: 'Ran et al. (2018), seed plant phylogeny', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC6030518/' },
      { label: 'Angiosperm Phylogeny Group (2016), flowering plant relationships', url: 'https://repository.naturalis.nl/pub/801236/APG-IV-A.pdf#page=4' },
    ],
  },
  {
    id: 'animal-body-plans',
    broad: true,
    title: 'Jellies, mollusks, insects, and vertebrates',
    species: [
      { id: 'octopus', common: 'Common octopus', scientific: 'Octopus vulgaris' },
      { id: 'junglefowl', common: 'Red junglefowl', scientific: 'Gallus gallus' },
      { id: 'jelly', common: 'Moon jelly', scientific: 'Aurelia aurita' },
      { id: 'monarch', common: 'Monarch butterfly', scientific: 'Danaus plexippus' },
      { id: 'alligator', common: 'American alligator', scientific: 'Alligator mississippiensis' },
    ],
    answer: ['jelly', [['octopus', 'monarch'], ['alligator', 'junglefowl']]],
    explanation: 'The moon jelly is a cnidarian and the other four species are bilaterians. The octopus belongs to the mollusk lineage and the monarch to the arthropod lineage. Both of those lineages are protostomes. The alligator and junglefowl are vertebrates within the archosaur branch.',
    source: { label: 'Gold et al. (2019), moon jelly genome and animal relationships', url: 'https://www.nature.com/articles/s41559-018-0719-8' },
    sources: [
      { label: 'Lartillot and Philippe (2008), bilaterian phylogeny', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC2615818/' },
      { label: 'Crawford et al. (2012), turtle and archosaur relationships', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC3440978/' },
    ],
  },
  {
    id: 'wings-and-flippers',
    broad: true,
    title: 'Wings and flippers',
    species: [
      { id: 'orca', common: 'Orca', scientific: 'Orcinus orca' },
      { id: 'finch', common: 'Zebra finch', scientific: 'Taeniopygia guttata' },
      { id: 'octopus', common: 'Common octopus', scientific: 'Octopus vulgaris' },
      { id: 'monarch', common: 'Monarch butterfly', scientific: 'Danaus plexippus' },
      { id: 'blue-whale', common: 'Blue whale', scientific: 'Balaenoptera musculus' },
      { id: 'junglefowl', common: 'Red junglefowl', scientific: 'Gallus gallus' },
    ],
    answer: [['octopus', 'monarch'], [['orca', 'blue-whale'], ['finch', 'junglefowl']]],
    explanation: 'The monarch and the two birds fly, but insect and bird wings evolved independently. The orca and blue whale share the cetacean branch within mammals. The octopus groups with the monarch here because mollusks and insects are both protostomes.',
    source: { label: 'Lartillot and Philippe (2008), bilaterian phylogeny', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC2615818/' },
    sources: [
      { label: 'Crawford et al. (2012), turtle and archosaur relationships', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC3440978/' },
      { label: 'McGowen et al. (2020), cetacean phylogeny', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC7164366/' },
    ],
  },
];

export const puzzles = [...starterPuzzles, ...widePuzzles, ...narrowPuzzles, ...amphibianPuzzles, ...mammalPuzzles];
