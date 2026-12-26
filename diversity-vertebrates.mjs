import { puzzles } from './puzzles.mjs';
import { queueSpecies } from './queue-species.mjs';
import { queueSources } from './queue-backbones.mjs';

const groupsBySection = {
  squirrels: 'mammals.rodents',
  marsupials: 'mammals.marsupials',
  pinnipeds: 'mammals.seals',
  ungulates: 'mammals.ungulates',
  raptors: 'birds.raptors',
  parrots: 'birds.parrots',
  gamebirds: 'birds.gamebirds',
  lizards: 'reptiles.lizards',
  snakes: 'reptiles.snakes',
  fish: 'fish.bonyFish',
  frogs: 'amphibians.frogs',
  sharks: 'fish.sharksAndRays',
};

const rows = `
squirrels
gray Eastern gray squirrel|Sciurus carolinensis
black Fox squirrel|Sciurus niger
red American red squirrel|Tamiasciurus hudsonicus
chip Eastern chipmunk|Tamias striatus
dog Black-tailed prairie dog|Cynomys ludovicianus
marmot Yellow-bellied marmot|Marmota flaviventris
wood Woodchuck|Marmota monax
ground California ground squirrel|Otospermophilus beecheyi
marsupials
roo Red kangaroo|Osphranter rufus
wall Red-necked wallaby|Notamacropus rufogriseus
quokka Quokka|Setonix brachyurus
wombat Common wombat|Vombatus ursinus
devil Tasmanian devil|Sarcophilus harrisii
quoll Spotted-tailed quoll|Dasyurus maculatus
possum Virginia opossum|Didelphis virginiana
brush Common brushtail possum|Trichosurus vulpecula
pinnipeds
walrus Walrus|Odobenus rosmarus
fur Northern fur seal|Callorhinus ursinus
cal California sea lion|Zalophus californianus
steller Steller sea lion|Eumetopias jubatus
elephant Northern elephant seal|Mirounga angustirostris
south Southern elephant seal|Mirounga leonina
grayseal Gray seal|Halichoerus grypus
leopard Leopard seal|Hydrurga leptonyx
ungulates
giraffe Giraffe|Giraffa camelopardalis
okapi Okapi|Okapia johnstoni
moose Moose|Alces alces
elk Elk|Cervus canadensis
fallow Fallow deer|Dama dama
bison American bison|Bos bison
pig Wild boar|Sus scrofa
camel Dromedary camel|Camelus dromedarius
raptors
gold Golden eagle|Aquila chrysaetos
kite Red kite|Milvus milvus
buzz Common buzzard|Buteo buteo
kestrel American kestrel|Falco sparverius
osprey Osprey|Pandion haliaetus
barn Barn owl|Tyto alba
snow Snowy owl|Bubo scandiacus
horn Great horned owl|Bubo virginianus
parrots
kea Kea|Nestor notabilis
kaka Kākā|Nestor meridionalis
sulphur Sulphur-crested cockatoo|Cacatua galerita
galah Galah|Eolophus roseicapilla
macaw Scarlet macaw|Ara macao
blue Blue-and-yellow macaw|Ara ararauna
monk Monk parakeet|Myiopsitta monachus
rainbow Rainbow lorikeet|Trichoglossus moluccanus
gamebirds
peacock Indian peafowl|Pavo cristatus
pheasant Ring-necked pheasant|Phasianus colchicus
grouse Ruffed grouse|Bonasa umbellus
ptarm Rock ptarmigan|Lagopus muta
quail California quail|Callipepla californica
gambel Gambel’s quail|Callipepla gambelii
bob Northern bobwhite|Colinus virginianus
guinea Helmeted guineafowl|Numida meleagris
lizards
iguana Green iguana|Iguana iguana
basilisk Brown basilisk|Basiliscus vittatus
jack Common collared lizard|Crotaphytus collaris
fence Western fence lizard|Sceloporus occidentalis
skink Common five-lined skink|Plestiodon fasciatus
gecko Common house gecko|Hemidactylus frenatus
day Gold dust day gecko|Phelsuma laticauda
dragon Eastern bearded dragon|Pogona barbata
snakes
boa Boa constrictor|Boa constrictor
python Burmese python|Python bivittatus
garter Common garter snake|Thamnophis sirtalis
water Common watersnake|Nerodia sipedon
corn Corn snake|Pantherophis guttatus
king California kingsnake|Lampropeltis californiae
rattle Western diamondback rattlesnake|Crotalus atrox
copper Eastern copperhead|Agkistrodon contortrix
fish
trout Rainbow trout|Oncorhynchus mykiss
sockeye Sockeye salmon|Oncorhynchus nerka
pike Northern pike|Esox lucius
carp Common carp|Cyprinus carpio
goldfish Goldfish|Carassius auratus
cat Channel catfish|Ictalurus punctatus
gar Longnose gar|Lepisosteus osseus
eel American eel|Anguilla rostrata
frogs
leopardfrog Northern leopard frog|Lithobates pipiens
green Green frog|Lithobates clamitans
spring Spring peeper|Pseudacris crucifer
chorus Boreal chorus frog|Pseudacris maculata
cane Cane toad|Rhinella marina
american American toad|Anaxyrus americanus
dart Dyeing poison dart frog|Dendrobates tinctorius
straw Strawberry poison frog|Oophaga pumilio
sharks
whale Whale shark|Rhincodon typus
nurse Nurse shark|Ginglymostoma cirratum
tiger Tiger shark|Galeocerdo cuvier
reef Blacktip reef shark|Carcharhinus melanopterus
hammer Scalloped hammerhead|Sphyrna lewini
lemon Lemon shark|Negaprion brevirostris
zebra Zebra shark|Stegostoma tigrinum
manta Giant oceanic manta ray|Mobula birostris
`;


export const groups = {};
const roster = new Map([...puzzles.flatMap(p => p.species), ...queueSpecies].map(s => [s.id, s]));
let section;
for (const row of rows.trim().split(/\r?\n/)) {
  if (groupsBySection[row]) {
    section = groupsBySection[row];
    continue;
  }
  const [description, scientific] = row.split('|');
  const [key, ...words] = description.split(' ');
  const genus = scientific.split(' ')[0];
  const id = 'v-' + key;
  groups[genus] = section;
  roster.set(key, { id, common: words.join(' '), scientific });
}

const refs = {
  ...queueSources,
  mammals: { label: 'Upham et al. (2019), species-level mammal trees', url: 'https://doi.org/10.1371/journal.pbio.3000494' },
  squirrels: { label: 'Herron et al. (2004), squirrel relationships', url: 'https://pubmed.ncbi.nlm.nih.gov/15120398/' },
  trees: { label: 'Abreu-Jr et al. (2020), tree squirrel mitogenomes', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC7320592/' },
  pouches: { label: 'Mitchell et al. (2014), marsupial relationships', url: 'https://pubmed.ncbi.nlm.nih.gov/24881050/' },
  seals: { label: 'Higdon et al. (2007), pinniped phylogeny', url: 'https://pubmed.ncbi.nlm.nih.gov/17996107/' },
  lions: { label: 'Lopes et al. (2021), sea lions and fur seals', url: 'https://pubmed.ncbi.nlm.nih.gov/33367817/' },
  deer: { label: 'Gilbert et al. (2006), deer phylogeny', url: 'https://pubmed.ncbi.nlm.nih.gov/16584894/' },
  hawks: { label: 'Catanach et al. (2024), hawks and eagles', url: 'https://academic.oup.com/biolinnean/article/144/2/blae028/7633854' },
  parrots: { label: 'Smith et al. (2023), world parrot phylogeny', url: 'https://pubmed.ncbi.nlm.nih.gov/35916751/' },
  landfowl: { label: 'Wang et al. (2013), multigene tree of landfowl', url: 'https://doi.org/10.1371/journal.pone.0064312' },
  squamates: { label: 'Pyron et al. (2013), lizard and snake phylogeny', url: 'https://doi.org/10.1186/1471-2148-13-93' },
  sharks: { label: 'VertLife, shark and ray phylogeny and data sources', url: 'https://vertlife.org/sharktree/methods/' },
  carpet: { label: 'Global shifts in species richness have shaped carpet shark evolution (2021)', url: 'https://doi.org/10.1186/s12862-021-01922-6' },
};

export const labels = {};

// Each branch has a name followed by its two children. Null omits a label.
function round(slug, title, order, tree, explanation, references) {
  const id = 'v-' + slug;
  const species = order.split(' ').map(key => roster.get(key));
  const [source, ...sources] = references.split(' ').map(key => refs[key]);
  labels[id] = [];
  function resolve(branch) {
    if (typeof branch === 'string') return roster.get(branch).id;
    const [name, left, right] = branch;
    const pair = [resolve(left), resolve(right)];
    if (name) labels[id].push({ name, members: pair.flat(Infinity) });
    return pair;
  }
  return { id, title, species, answer: resolve(tree), explanation, source, sources };
}

export const standard = [
  round('gliders', 'Two gliders in the treetops',
    'sugar-glider gray koala flying-squirrel wombat red brush black',
    ['Theria',
      ['Sciuridae', 'flying-squirrel', ['Sciurini', 'red', ['Sciurus', 'gray', 'black']]],
      ['Diprotodontia', ['Vombatiformes', 'koala', 'wombat'], ['Phalangerida', 'sugar-glider', 'brush']]],
    'The flying squirrel belongs with the tree squirrels. The sugar glider is a marsupial, closer to the brushtail possum. Their gliding membranes evolved independently. Koala and wombat share a separate branch within the marsupials.',
    'squirrels trees marsupial mammals'),

  round('tusks', 'Tusks on land and at sea',
    'walrus mammal-elephant elephant mammal-manatee cal mammal-asian-elephant mammal-bear grayseal mammal-harbor-seal',
    ['Placentalia',
      ['Paenungulata', 'mammal-manatee', ['Elephantidae', 'mammal-elephant', 'mammal-asian-elephant']],
      ['Caniformia', 'mammal-bear', ['Pinnipedia', ['Otarioidea', 'walrus', 'cal'],
        ['Phocidae', 'elephant', ['Phocinae', 'grayseal', 'mammal-harbor-seal']]]]],
    'The walrus pairs with the sea lion. The elephant seal joins the gray and harbor seals on the other side of the pinniped split. Of the animals here, the manatee is the closest relative of the elephants.',
    'mammal seals elephant'),

  round('grasslands', 'At the watering hole',
    'giraffe mammal-zebra bison mammal-horse pig cattle camel mammal-rhino mammal-goat okapi',
    ['Fereuungulata',
      ['Perissodactyla', 'mammal-rhino', ['Equus', 'mammal-zebra', 'mammal-horse']],
      ['Artiodactyla', 'camel', ['Artiofabula', 'pig',
        ['Pecora', ['Giraffidae', 'giraffe', 'okapi'], ['Bovidae', 'mammal-goat', ['Bovini', 'bison', 'cattle']]]]]],
    'A zebra and a horse share the odd-toed branch with the rhino. The camel and wild boar split off successively before the ruminants. Look past the stripes on the okapi’s legs to find its closest relative here, the giraffe.',
    'mammal cetartiodactyl bovid mammals'),

  round('hooks', 'Hooked bills and hunting birds',
    'kestrel horn macaw osprey narrow-peregrine barn narrow-eagle gold narrow-budgerigar',
    ['Telluraves',
      ['Afroaves', ['Strigiformes', 'barn', 'horn'], ['Accipitriformes', 'osprey', ['Accipitridae', 'gold', 'narrow-eagle']]],
      ['Australaves', ['Falco', 'kestrel', 'narrow-peregrine'], ['Psittaciformes', 'macaw', 'narrow-budgerigar']]],
    'Falcons carry a surprise in their DNA. The kestrel and peregrine share a more recent ancestor with parrots than with eagles. Owls join the osprey and eagles on the other side of this tree.',
    'bird hawks parrots'),

  round('pouches', 'Pouches on two continents',
    'devil koala possum quoll wall mammal-echidna wombat roo brush',
    ['Mammalia', 'mammal-echidna', ['Marsupialia', 'possum',
      ['Australidelphia', ['Dasyuridae', 'devil', 'quoll'],
        ['Diprotodontia', ['Vombatiformes', 'koala', 'wombat'],
          ['Phalangerida', 'brush', ['Macropodidae', 'roo', 'wall']]]]]],
    'The Virginia opossum is the lone American marsupial here. The Tasmanian devil and spotted-tailed quoll form a carnivorous pair. The brushtail possum joins the kangaroo and wallaby before meeting the wombat and koala.',
    'pouches marsupial mammals monotreme'),

  round('scales', 'Scales, shells and sticky toes',
    'day skink turtle boa basilisk gecko alligator dragon corn iguana',
    ['Reptilia',
      ['Archelosauria', 'turtle', 'alligator'],
      ['Squamata', ['Gekkota', 'day', 'gecko'], [null, 'skink',
        ['Toxicofera', ['Serpentes', 'boa', 'corn'],
          ['Iguania', 'dragon', ['Pleurodonta', 'basilisk', 'iguana']]]]]],
    'Among the lizards and snakes, the geckos branch off first, followed by the skink. That puts both snakes closer to the basilisk than the skink is. The bearded dragon joins the basilisk and iguana on the iguanian branch.',
    'squamates reptile'),

  round('peepers', 'A chorus in the reeds',
    'spring american leopardfrog amp-axolotl green amp-treefrog chorus cane sn-bullfrog',
    ['Batrachia', 'amp-axolotl',
      ['Anura', ['Lithobates', 'leopardfrog', ['Aquarana', 'green', 'sn-bullfrog']],
        ['Hyloidea', ['Hylidae', 'amp-treefrog', ['Pseudacris', 'spring', 'chorus']],
          ['Bufonidae', 'cane', 'american']]]],
    'The spring peeper is a chorus frog. Both chorus frogs belong on the tree frog branch. The green frog pairs with the bullfrog among the true frogs, and the two toads sit closer to tree frogs than to true frogs.',
    'frog amphibian'),

  round('spots', 'Spots beneath the surface',
    'whale mammal-humpback manta nurse orca wide-stingray dolphin wide-shark wide-tuna',
    ['Gnathostomata',
      ['Chondrichthyes', ['Batoidea', 'manta', 'wide-stingray'], ['Selachimorpha', 'wide-shark', ['Orectolobiformes', 'nurse', 'whale']]],
      ['Osteichthyes', 'wide-tuna', ['Cetacea', 'mammal-humpback', ['Delphinidae', 'orca', 'dolphin']]]],
    'The whale shark is a carpet shark like the nurse shark. The manta and stingray form the ray branch. Tuna have a bony skeleton and share a more recent ancestor with the whales and dolphins than with sharks.',
    'vertebrate sharks carpet whale'),

  round('riverbank', 'A riverbank at dusk',
    'mammal-platypus mammal-sea-otter ground wood q-capybara water alligator q-green-turtle gar cat',
    ['Osteichthyes',
      ['Actinopterygii', 'gar', 'cat'],
      ['Amniota', ['Reptilia', 'water', ['Archelosauria', 'q-green-turtle', 'alligator']],
        ['Mammalia', 'mammal-platypus', ['Boreoeutheria', 'mammal-sea-otter', ['Rodentia', 'q-capybara', ['Marmotini', 'ground', 'wood']]]]]],
    'The longnose gar pairs with the catfish. Among the mammals, the platypus splits away before the sea otter and rodents diverge. The woodchuck is a marmot, which puts it in the same squirrel tribe as the California ground squirrel.',
    'vertebrate fish reptile mammal rodent monotreme'),

  round('australia', 'From the outback to the canopy',
    'galah roo mammal-echidna brush rainbow quoll koala sulphur quokka mammal-platypus',
    ['Amniota',
      ['Psittaciformes', 'rainbow', ['Cacatuidae', 'galah', 'sulphur']],
      ['Mammalia', ['Monotremata', 'mammal-echidna', 'mammal-platypus'],
        ['Marsupialia', 'quoll', ['Diprotodontia', 'koala', ['Phalangerida', 'brush', ['Macropodidae', 'roo', 'quokka']]]]]],
    'The quokka joins the kangaroo. The brushtail possum is closer to that pair than the koala is. The quoll branches away earlier, while platypus and echidna are egg-laying mammals. Among the parrots, the pink galah is a cockatoo.',
    'marsupial pouches monotreme parrots vertebrate'),
];

export const expert = [
  round('burrows', 'The prairie dog’s family',
    'chip flying-squirrel gray dog q-house-mouse marmot black wood red q-brown-rat',
    ['Rodentia',
      ['Muridae', 'q-brown-rat', 'q-house-mouse'],
      ['Sciuridae',
        ['Sciurinae', 'flying-squirrel', ['Sciurini', 'red', ['Sciurus', 'gray', 'black']]],
        ['Marmotini', 'chip', [null, 'dog', ['Marmota', 'marmot', 'wood']]]]],
    'The prairie dog and chipmunk are ground squirrels. The prairie dog joins the two marmots first. On the other squirrel branch, the American red squirrel shares the tree squirrel tribe with the fox and gray squirrels. The flying squirrel is just outside that tribe.',
    'squirrels trees rodent'),

  round('pond', 'Dabblers and dust bathers',
    'guinea narrow-mallard grouse bob xb-black-swan quail junglefowl peacock xb-canada-goose ptarm gambel pheasant',
    ['Galloanserae',
      ['Anatidae', 'narrow-mallard', ['Anserinae', 'xb-black-swan', 'xb-canada-goose']],
      ['Galliformes', 'guinea', ['Phasianoidea',
        ['Odontophoridae', 'bob', ['Callipepla', 'quail', 'gambel']],
        ['Phasianidae', ['Pavoninae', 'peacock', 'junglefowl'], ['Phasianinae', 'pheasant', ['Tetraonini', 'ptarm', 'grouse']]]]]],
    'The bobwhite belongs with the two New World quails. The pheasant joins the grouse and ptarmigan before meeting peafowl and junglefowl. The guineafowl branches off before the quails and pheasant family separate.',
    'landfowl bird waterfowl'),

  round('rookeries', 'Life at the seal rookery',
    'fur south walrus mammal-harbor-seal leopard cal elephant steller grayseal',
    ['Pinnipedia',
      ['Otarioidea', 'walrus', ['Otariidae', 'fur', [null, 'cal', 'steller']]],
      ['Phocidae', ['Phocinae', 'grayseal', 'mammal-harbor-seal'],
        ['Monachinae', 'leopard', ['Mirounga', 'elephant', 'south']]]],
    'The northern fur seal is an eared seal alongside the two sea lions. The walrus joins that family before the true seals enter the tree. Among true seals, the leopard seal falls on the elephant seal side of the split.',
    'seals lions'),

  round('antlers', 'Antlers, horns and ossicones',
    'moose camel mammal-goat elk okapi bison pig giraffe fallow hippo cattle orca',
    ['Cetartiodactyla', 'camel', ['Artiofabula', 'pig',
      ['Cetruminantia', ['Whippomorpha', 'hippo', 'orca'],
        ['Pecora', ['Giraffidae', 'giraffe', 'okapi'],
          [null, ['Cervidae', 'moose', ['Cervinae', 'elk', 'fallow']],
            ['Bovidae', 'mammal-goat', ['Bovini', 'bison', 'cattle']]]]]]],
    'Elk and fallow deer are members of the same deer subfamily. The moose belongs on a different deer branch. Deer and bovids group together to the exclusion of giraffe and okapi. The hippo and orca join each other before meeting the ruminants.',
    'cetartiodactyl deer bovid mammals whale'),

  round('talons', 'Where the kite lands',
    'kite snow narrow-eagle kestrel buzz barn osprey horn narrow-hawk narrow-peregrine',
    ['Telluraves', ['Falco', 'kestrel', 'narrow-peregrine'],
      ['Afroaves', ['Strigiformes', 'barn', ['Bubo', 'horn', 'snow']],
        ['Accipitriformes', 'osprey', ['Accipitridae',
          ['Milvini', 'kite', 'narrow-eagle'], ['Buteo', 'buzz', 'narrow-hawk']]]]],
    'Bald eagles and red kites belong together in the sea eagle and kite lineage. The two buzzards share the genus Buteo despite the American bird’s common name. The osprey splits away before those four species separate. Both falcons sit outside the owl and hawk group.',
    'bird hawks'),

  round('islands', 'Parrots on distant continents',
    'monk rainbow kaka blue galah narrow-budgerigar kea macaw sulphur',
    ['Psittaciformes', ['Nestor', 'kea', 'kaka'],
      [null, ['Cacatuidae', 'sulphur', 'galah'],
        ['Psittacoidea', ['Psittaculidae', 'rainbow', 'narrow-budgerigar'],
          ['Arinae', 'monk', ['Ara', 'macaw', 'blue']]]]],
    'The two New Zealand parrots split from the others before the cockatoo branch diverged. The monk parakeet groups with the macaws in the New World lineage. The budgerigar pairs with the rainbow lorikeet on the other side.',
    'parrots bird'),

  round('constrictors', 'Coils and warning colors',
    'garter python rattle corn jack water king copper skink gecko fence',
    ['Squamata', 'gecko', [null, 'skink',
      ['Toxicofera', ['Pleurodonta', 'jack', 'fence'], ['Serpentes', 'python',
        ['Caenophidia', ['Crotalinae', 'rattle', 'copper'],
          ['Colubridae', ['Natricinae', 'water', 'garter'], ['Colubrinae', 'corn', 'king']]]]]]],
    'The two iguanian lizards join the snakes before meeting the skink and gecko. Within the snakes, the python branches off first. The pit vipers form a pair, leaving the watersnake with the garter snake and the corn snake with the kingsnake.',
    'squamates'),

  round('freshwater', 'The long route upstream',
    'pike eel cat goldfish wide-salmon gar carp sockeye trout wide-tuna',
    ['Actinopterygii', 'gar', ['Teleostei', 'eel',
      ['Clupeocephala', ['Otophysi', 'cat', ['Cyprinidae', 'carp', 'goldfish']],
        ['Euteleostei', 'wide-tuna', ['Protacanthopterygii', 'pike',
          ['Salmonidae', 'wide-salmon', ['Oncorhynchus', 'trout', 'sockeye']]]]]]],
    'The rainbow trout joins the Pacific sockeye salmon before the Atlantic salmon. Pike share a more recent ancestor with that trio than tuna do. Catfish group with the two carps, while the eel and gar occupy successively deeper branches.',
    'fish'),

  round('hammerheads', 'A hammerhead among the reef sharks',
    'reef nurse manta tiger wide-stingray hammer zebra wide-shark lemon',
    ['Chondrichthyes', ['Batoidea', 'manta', 'wide-stingray'],
      ['Galeomorphii', ['Orectolobiformes', 'nurse', 'zebra'],
        [null, 'wide-shark',
          ['Carcharhiniformes', 'tiger', [null, 'hammer', ['Carcharhinidae', 'reef', 'lemon']]]]]],
    'The tiger shark splits away before the hammerhead and the two requiem sharks separate on this tree. The great white represents the mackerel sharks. The nurse shark and zebra shark both belong to the carpet sharks.',
    'sharks carpet'),

  round('poison', 'Bright colors on the forest floor',
    'straw amp-frog spring amp-firebelly cane amp-clawed dart american chorus leopardfrog',
    ['Anura', 'amp-firebelly', [null, 'amp-clawed',
      ['Neobatrachia', ['Ranidae', 'amp-frog', 'leopardfrog'],
        ['Hyloidea', ['Pseudacris', 'spring', 'chorus'],
          [null, ['Dendrobatidae', 'straw', 'dart'], ['Bufonidae', 'american', 'cane']]]]]],
    'The poison frogs join the true toads in this sample of the hyloid tree. The spring peeper and boreal chorus frog form another hyloid branch. Despite its vivid belly, the fire-bellied toad branches off before even the African clawed frog.',
    'frog earlyFrog amphibian'),
];
