const taxa = [
  ['peanut', 'Peanut', 'Arachis hypogaea', 'plants.legumes'],
  ['bean', 'Common bean', 'Phaseolus vulgaris', 'plants.legumes'],
  ['soy', 'Soybean', 'Glycine max', 'plants.legumes'],
  ['garden-pea', 'Garden pea', 'Pisum sativum', 'plants.legumes'],
  ['hazel', 'Common hazel', 'Corylus avellana', 'plants.birch-family'],
  ['walnut', 'English walnut', 'Juglans regia', 'plants.walnut-family'],
  ['pecan', 'Pecan', 'Carya illinoinensis', 'plants.walnut-family'],
  ['chestnut', 'Sweet chestnut', 'Castanea sativa', 'plants.beech-family'],
  ['bee', 'Western honey bee', 'Apis mellifera', 'invertebrates.long-tongued-bees'],
  ['bumble', 'Common eastern bumble bee', 'Bombus impatiens', 'invertebrates.long-tongued-bees'],
  ['leaf', 'Alfalfa leafcutter bee', 'Megachile rotundata', 'invertebrates.long-tongued-bees'],
  ['carp', 'Eastern carpenter bee', 'Xylocopa virginica', 'invertebrates.long-tongued-bees'],
  ['ant', 'Black carpenter ant', 'Camponotus pennsylvanicus', 'invertebrates.ants'],
  ['fire', 'Red imported fire ant', 'Solenopsis invicta', 'invertebrates.ants'],
  ['wasp', 'European paper wasp', 'Polistes dominula', 'invertebrates.social-wasps'],
  ['hornet', 'European hornet', 'Vespa crabro', 'invertebrates.social-wasps'],
  ['monarch', 'Plain tiger', 'Danaus chrysippus', 'invertebrates.brush-footed-butterflies'],
  ['queen', 'Queen butterfly', 'Danaus gilippus', 'invertebrates.brush-footed-butterflies'],
  ['paint', 'Painted lady', 'Vanessa cardui', 'invertebrates.brush-footed-butterflies'],
  ['red', 'Red admiral', 'Vanessa atalanta', 'invertebrates.brush-footed-butterflies'],
  ['zebra', 'Zebra longwing', 'Heliconius charithonia', 'invertebrates.brush-footed-butterflies'],
  ['white', 'Cabbage white', 'Pieris rapae', 'invertebrates.other-butterflies'],
  ['tiger', 'Eastern tiger swallowtail', 'Papilio glaucus', 'invertebrates.other-butterflies'],
  ['luna', 'Luna moth', 'Actias luna', 'invertebrates.silk-moths'],
  ['lady', 'Seven-spot ladybird', 'Coccinella septempunctata', 'invertebrates.ladybirds'],
  ['asian', 'Asian lady beetle', 'Harmonia axyridis', 'invertebrates.ladybirds'],
  ['firefly', 'Common eastern firefly', 'Photinus pyralis', 'invertebrates.fireflies'],
  ['stag', 'European stag beetle', 'Lucanus cervus', 'invertebrates.scarabs-and-stags'],
  ['japan', 'Japanese beetle', 'Popillia japonica', 'invertebrates.scarabs-and-stags'],
  ['hercules', 'Eastern Hercules beetle', 'Dynastes tityus', 'invertebrates.scarabs-and-stags'],
  ['ground', 'Golden ground beetle', 'Carabus auratus', 'invertebrates.ground-and-tiger-beetles'],
  ['green', 'Green tiger beetle', 'Cicindela campestris', 'invertebrates.ground-and-tiger-beetles'],
  ['hover', 'Common drone fly', 'Eristalis tenax', 'invertebrates.hoverflies'],
  ['marmalade', 'Marmalade hoverfly', 'Episyrphus balteatus', 'invertebrates.hoverflies'],
  ['house', 'Housefly', 'Musca domestica', 'invertebrates.calyptrate-flies'],
  ['bottle', 'Common green bottle fly', 'Lucilia sericata', 'invertebrates.calyptrate-flies'],
  ['crane', 'European crane fly', 'Tipula paludosa', 'invertebrates.long-horned-flies'],
  ['mosquito', 'Asian tiger mosquito', 'Aedes albopictus', 'invertebrates.long-horned-flies'],
  ['horse', 'Pale giant horse fly', 'Tabanus bovinus', 'invertebrates.brachycera'],
  ['robber', 'Red-footed cannibalfly', 'Promachus rufipes', 'invertebrates.brachycera'],
  ['orb', 'Yellow garden spider', 'Argiope aurantia', 'invertebrates.orb-weavers'],
  ['band', 'Banded garden spider', 'Argiope trifasciata', 'invertebrates.orb-weavers'],
  ['jump', 'Bold jumping spider', 'Phidippus audax', 'invertebrates.jumping-spiders'],
  ['regal', 'Regal jumping spider', 'Phidippus regius', 'invertebrates.jumping-spiders'],
  ['widow', 'Western black widow', 'Latrodectus hesperus', 'invertebrates.cobweb-spiders'],
  ['tarantula', 'Arizona blonde tarantula', 'Aphonopelma chalcodes', 'invertebrates.tarantulas'],
  ['tick', 'Blacklegged tick', 'Ixodes scapularis', 'invertebrates.ticks'],
  ['dogtick', 'American dog tick', 'Dermacentor variabilis', 'invertebrates.ticks'],
  ['lobster', 'American lobster', 'Homarus americanus', 'invertebrates.clawed-lobsters-and-crayfish'],
  ['cray', 'Red swamp crayfish', 'Procambarus clarkii', 'invertebrates.clawed-lobsters-and-crayfish'],
  ['spiny', 'Caribbean spiny lobster', 'Panulirus argus', 'invertebrates.spiny-lobsters'],
  ['blue', 'Blue crab', 'Callinectes sapidus', 'invertebrates.true-crabs'],
  ['shore', 'European green crab', 'Carcinus maenas', 'invertebrates.true-crabs'],
  ['hermit', 'Common hermit crab', 'Pagurus bernhardus', 'invertebrates.anomurans'],
  ['squat', 'Rugose squat lobster', 'Munida rugosa', 'invertebrates.anomurans'],
  ['shrimp', 'Common prawn', 'Palaemon serratus', 'invertebrates.shrimps'],
  ['octopus', 'Giant Pacific octopus', 'Enteroctopus dofleini', 'invertebrates.octopuses'],
  ['blue-ring', 'Southern blue-ringed octopus', 'Hapalochlaena maculosa', 'invertebrates.octopuses'],
  ['squid', 'Bigfin reef squid', 'Sepioteuthis lessoniana', 'invertebrates.decapodiformes'],
  ['cuttle', 'Common cuttlefish', 'Sepia officinalis', 'invertebrates.decapodiformes'],
  ['snail', 'Garden snail', 'Cornu aspersum', 'invertebrates.land-snails-and-slugs'],
  ['slug', 'Spanish slug', 'Arion vulgaris', 'invertebrates.land-snails-and-slugs'],
  ['mussel', 'California mussel', 'Mytilus californianus', 'invertebrates.bivalves'],
  ['scallop', 'Great scallop', 'Pecten maximus', 'invertebrates.bivalves'],
  ['star', 'Ochre sea star', 'Pisaster ochraceus', 'invertebrates.sea-stars'],
  ['sun', 'Sunflower sea star', 'Pycnopodia helianthoides', 'invertebrates.sea-stars'],
  ['brittle', 'Common brittle star', 'Ophiothrix fragilis', 'invertebrates.brittle-stars'],
  ['urchin', 'Purple sea urchin', 'Strongylocentrotus purpuratus', 'invertebrates.echinozoans'],
  ['cucumber', 'Giant California sea cucumber', 'Apostichopus californicus', 'invertebrates.echinozoans'],
  ['anemone', 'Giant green anemone', 'Anthopleura xanthogrammica', 'invertebrates.anemones'],
  ['jelly', 'Pacific sea nettle', 'Chrysaora fuscescens', 'invertebrates.medusozoans'],
  ['manowar', 'Portuguese man o’ war', 'Physalia physalis', 'invertebrates.medusozoans'],
  ['tulip', 'Wild tulip', 'Tulipa sylvestris', 'plants.lilies'],
  ['lily', 'Turk’s cap lily', 'Lilium superbum', 'plants.lilies'],
  ['onion', 'Ramsons', 'Allium ursinum', 'plants.amaryllids'],
  ['daffodil', 'Wild daffodil', 'Narcissus pseudonarcissus', 'plants.amaryllids'],
  ['iris', 'Northern blue flag', 'Iris versicolor', 'plants.irises'],
  ['orchid', 'Pink lady’s slipper', 'Cypripedium acaule', 'plants.orchids'],
  ['grass', 'Annual bluegrass', 'Poa annua', 'plants.grasses'],
  ['reed', 'Common reed', 'Phragmites australis', 'plants.grasses'],
  ['apple', 'Apple', 'Malus domestica', 'plants.rose-family'],
  ['cherry', 'Black cherry', 'Prunus serotina', 'plants.rose-family'],
  ['rose', 'Rugosa rose', 'Rosa rugosa', 'plants.rose-family'],
  ['strawberry', 'Wild strawberry', 'Fragaria virginiana', 'plants.rose-family'],
  ['oak', 'White oak', 'Quercus alba', 'plants.beech-family'],
  ['beech', 'American beech', 'Fagus grandifolia', 'plants.beech-family'],
  ['pea', 'Broad-leaved sweet pea', 'Lathyrus latifolius', 'plants.legumes'],
  ['clover', 'Red clover', 'Trifolium pratense', 'plants.legumes'],
  ['tomato', 'Bittersweet nightshade', 'Solanum dulcamara', 'plants.nightshades'],
  ['potato', 'Black nightshade', 'Solanum nigrum', 'plants.nightshades'],
  ['bind', 'Field bindweed', 'Convolvulus arvensis', 'plants.morning-glories'],
  ['mint', 'Spearmint', 'Mentha spicata', 'plants.mint-family'],
  ['sage', 'Common sage', 'Salvia officinalis', 'plants.mint-family'],
  ['daisy', 'Common daisy', 'Bellis perennis', 'plants.daisy-family'],
  ['sunflower', 'Common sunflower', 'Helianthus annuus', 'plants.daisy-family'],
  ['carrot', 'Wild carrot', 'Daucus carota', 'plants.carrot-family'],
  ['fly', 'Fly agaric', 'Amanita muscaria', 'fungi.amanitas'],
  ['death', 'Death cap', 'Amanita phalloides', 'fungi.amanitas'],
  ['parasol', 'Parasol mushroom', 'Macrolepiota procera', 'fungi.agaricaceae'],
  ['button', 'Field mushroom', 'Agaricus campestris', 'fungi.agaricaceae'],
  ['bolete', 'Porcini', 'Boletus edulis', 'fungi.boletes'],
  ['morel', 'Common morel', 'Morchella esculenta', 'fungi.cup-fungi'],
  ['cup', 'Scarlet elf cup', 'Sarcoscypha coccinea', 'fungi.cup-fungi'],
  ['lichen', 'Common orange lichen', 'Xanthoria parietina', 'fungi.lichens'],
];

export const groups = Object.fromEntries(taxa.map(([, , scientific, group]) => [scientific.split(' ')[0], group]));
const catalog = new Map(taxa.map(([key, common, scientific]) => [key, { id: 'o-' + key, common, scientific }]));

const references = {
  legumes: ['Peanut and the major papilionoid lineages', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC2656529/'],
  fagales: ['Phylogenomics of oaks and their relatives in Fagales', 'https://www.sciencedirect.com/science/article/pii/S2468265924001252'],
  walnut: ['Whole genome based insights into the phylogeny and evolution of the Juglandaceae', '10.1186/s12862-021-01917-3'],
  life: ['Burki et al., The New Tree of Eukaryotes', '10.1016/j.tree.2019.08.008'],
  animals: ['Dunn et al., Animal phylogeny', '10.1146/annurev-ecolsys-120213-091627'],
  insects: ['Misof et al., Insect evolution', '10.1126/science.1257570'],
  stings: ['Branstetter et al., Stinging wasps and the origins of ants and bees', '10.1016/j.cub.2017.03.027'],
  bees: ['Henríquez-Piskulich et al., Bee relationships', '10.1016/j.ympev.2023.107963'],
  butterflies: ['Kawahara et al., Global butterfly phylogeny', '10.1038/s41559-023-02041-9'],
  moths: ['Kawahara et al., Butterflies and moths', '10.1073/pnas.1907847116'],
  beetles: ['McKenna et al., Beetle diversity', '10.1073/pnas.1909655116'],
  flies: ['Wiegmann et al., The fly tree of life', '10.1073/pnas.1012675108'],
  spiders: ['Garrison et al., The spider tree of life', '10.7717/peerj.1719'],
  crabs: ['Wolfe et al., Decapod crustaceans', '10.1098/rspb.2019.0079'],
  shells: ['A genome-based phylogeny for Mollusca', '10.1126/science.ads0215'],
  stars: ['Telford et al., Echinoderm class relationships', '10.1098/rspb.2014.0479'],
  jellies: ['Zapata et al., Cnidarian relationships', '10.1371/journal.pone.0139068'],
  monocots: ['One Thousand Plant Transcriptomes Initiative, Plant evolution', '10.1038/s41586-019-1693-2'],
  plants: ['Angiosperm Phylogeny Group IV, Flowering plant relationships', '10.1111/boj.12385'],
  flowers: ['Zuntini et al., Flowering plant phylogenomics', '10.1038/s41586-024-07324-0'],
  fungi: ['Li et al., A genome-scale phylogeny of Fungi', '10.1016/j.cub.2021.01.074'],
  mushrooms: ['Varga et al., Mushroom evolution', '10.1038/s41559-019-0834-1'],
};

// Keep the evidence with the split. Sampling suppresses branches with one
// descendant and skips the corresponding label and citation.
function node(name, reference, left, right) {
  const [label, doi] = references[reference];
  return { name, source: { label, url: doi.startsWith('https://') ? doi : 'https://doi.org/' + doi }, left, right };
}

const stingers = node('Aculeata', 'stings',
  node('Vespidae', 'stings', 'wasp', 'hornet'),
  node(null, 'stings',
    node('Formicidae', 'stings', 'ant', 'fire'),
    node('Anthophila', 'bees', 'leaf',
      node('Apidae', 'bees', 'carp', node('Corbiculate bees', 'bees', 'bee', 'bumble')))));
const butterflies = node('Lepidoptera', 'moths', 'luna',
  node('Papilionoidea', 'butterflies', 'tiger',
    node(null, 'butterflies', 'white',
      node('Nymphalidae', 'butterflies',
        node('Danaus', 'butterflies', 'monarch', 'queen'),
        node(null, 'butterflies', 'zebra', node('Vanessa', 'butterflies', 'paint', 'red'))))));
const flies = node('Diptera', 'flies', 'crane',
  node(null, 'flies', 'mosquito',
    node('Brachycera', 'flies', 'horse',
      node(null, 'flies', 'robber',
        node('Cyclorrhapha', 'flies',
          node('Syrphidae', 'flies', 'hover', 'marmalade'),
          node('Calyptratae', 'flies', 'house', 'bottle'))))));
const beetles = node('Coleoptera', 'beetles',
  node('Adephaga', 'beetles', 'ground', 'green'),
  node('Polyphaga', 'beetles',
    node('Scarabaeoidea', 'beetles', 'stag', node('Scarabaeidae', 'beetles', 'japan', 'hercules')),
    node(null, 'beetles', 'firefly', node('Coccinellidae', 'beetles', 'lady', 'asian'))));
const insects = node('Holometabola', 'insects', stingers,
  node(null, 'insects', beetles, node(null, 'insects', flies, butterflies)));
const spiders = node('Chelicerata', 'animals',
  node('Ixodidae', 'animals', 'tick', 'dogtick'),
  node('Araneae', 'spiders', 'tarantula',
    node('Araneomorphae', 'spiders',
      node('Phidippus', 'spiders', 'jump', 'regal'),
      node('Araneoidea', 'spiders', 'widow', node('Argiope', 'spiders', 'orb', 'band')))));
const decapods = node('Decapoda', 'crabs', 'shrimp',
  node('Reptantia', 'crabs',
    node(null, 'crabs', 'spiny', node('Astacidea', 'crabs', 'lobster', 'cray')),
    node('Meiura', 'crabs',
      node('Anomura', 'crabs', 'hermit', 'squat'),
      node('Brachyura', 'crabs', 'shore', 'blue'))));
const mollusks = node('Mollusca', 'shells',
  node('Coleoidea', 'shells',
    node('Octopoda', 'shells', 'octopus', 'blue-ring'),
    node('Decapodiformes', 'shells', 'squid', 'cuttle')),
  node(null, 'shells',
    node('Stylommatophora', 'shells', 'snail', 'slug'),
    node('Bivalvia', 'shells', 'mussel', 'scallop')));
const echinoderms = node('Echinodermata', 'stars',
  node('Asterozoa', 'stars', 'brittle', node('Asteroidea', 'stars', 'star', 'sun')),
  node('Echinozoa', 'stars', 'urchin', 'cucumber'));
const animals = node('Metazoa', 'animals',
  node('Cnidaria', 'jellies', 'anemone', node('Medusozoa', 'jellies', 'jelly', 'manowar')),
  node('Bilateria', 'animals', echinoderms,
    node('Protostomia', 'animals', mollusks,
      node('Arthropoda', 'animals', spiders, node('Pancrustacea', 'animals', decapods, insects)))));

const monocots = node('Monocots', 'monocots', node('Poaceae', 'plants', 'grass', 'reed'),
  node(null, 'monocots',
    node('Liliaceae', 'plants', 'tulip', 'lily'),
    node('Asparagales', 'plants', 'orchid',
      node(null, 'plants', 'iris', node('Amaryllidaceae', 'plants', 'onion', 'daffodil')))));
const nutTrees = node('Fagales', 'fagales',
  node('Fagaceae', 'fagales', 'beech', node(null, 'fagales', 'oak', 'chestnut')),
  node('Core Fagales', 'fagales', 'hazel', node('Juglandaceae', 'walnut', 'walnut', 'pecan')));
const legumes = node('Fabaceae', 'legumes', 'peanut',
  node(null, 'legumes',
    node('Phaseoleae', 'legumes', 'bean', 'soy'),
    node(null, 'legumes', 'clover', node(null, 'legumes', 'pea', 'garden-pea'))));
const rosids = node('Nitrogen-fixing clade', 'plants',
  nutTrees,
  node(null, 'plants',
    legumes,
    node('Rosaceae', 'flowers',
      node('Amygdaloideae', 'flowers', 'apple', 'cherry'),
      node('Rosoideae', 'flowers', 'rose', 'strawberry'))));
const asterids = node('Asterids', 'plants',
  node('Campanulids', 'plants', 'carrot', node('Asteraceae', 'plants', 'daisy', 'sunflower')),
  node('Lamiids', 'plants', node('Lamiaceae', 'plants', 'mint', 'sage'),
    node('Solanales', 'plants', 'bind', node('Solanum', 'plants', 'tomato', 'potato'))));
const plants = node('Angiosperms', 'plants', monocots, node('Eudicots', 'plants', rosids, asterids));
const fungi = node('Dikarya', 'fungi',
  node('Ascomycota', 'fungi', 'lichen', node('Pezizales', 'fungi', 'morel', 'cup')),
  node('Agaricomycetes', 'mushrooms', 'bolete',
    node('Agaricales', 'mushrooms',
      node('Amanita', 'mushrooms', 'fly', 'death'),
      node('Agaricaceae', 'mushrooms', 'parasol', 'button'))));
const backbone = node('Eukaryota', 'life', plants, node('Opisthokonta', 'life', fungi, animals));

export const labels = {};
export const evidence = {};

function puzzle(slug, title, roster, explanation) {
  const id = 'o-' + slug;
  const keys = roster.split(' ');
  const wanted = new Set(keys);
  const sources = new Map();
  labels[id] = [];
  evidence[id] = [];
  function sample(tree) {
    if (typeof tree === 'string') return wanted.has(tree) ? catalog.get(tree).id : null;
    const left = sample(tree.left);
    const right = sample(tree.right);
    if (!left || !right) return left || right;
    const members = [left, right].flat(Infinity);
    if (tree.name) labels[id].push({ name: tree.name, members });
    evidence[id].push({ source: tree.source, members });
    sources.set(tree.source.url, tree.source);
    return [left, right];
  }
  const answer = sample(backbone);
  const [source, ...rest] = sources.values();
  return { id, title, theme: title, species: keys.map(key => catalog.get(key)), answer, explanation, source, sources: rest };
}

export const standard = [
  puzzle('nuts-and-legumes', 'Nuts and legumes',
    'pecan garden-pea hazel peanut chestnut soy walnut bean oak',
    'The peanut grows its pods underground. It belongs with the legumes, where the common bean and soybean are the closest pair here. Among the trees, pecan and walnut share a family. The sweet chestnut is closer to the white oak than to the hazel, despite the resemblance between chestnuts and hazelnuts.'),
  puzzle('silk', 'Silk and venom',
    'tick orb jump widow tarantula regal dogtick band',
    'The ticks split away before the spiders diversify here. The tarantula sits across from the five other spiders. Among those five, the black widow shares a more recent ancestor with the garden spiders than with the jumping spiders.'),
  puzzle('orchard', 'In the orchard',
    'apple daisy strawberry oak cherry lily rose beech tulip',
    'The strawberry plant belongs to the rose family. It pairs with the rose, while apple pairs with black cherry. Oak and beech also belong to the rosids. The tulip and lily pair on the monocot branch.'),
  puzzle('tide', 'Low tide',
    'star anemone urchin jelly sun cucumber manowar brittle',
    'Sea cucumbers pair with sea urchins. The brittle star joins the two sea stars on the other side of the echinoderm split. The sea nettle and the Portuguese man o’ war share the medusozoan branch within the cnidarians.'),
  puzzle('woodland', 'A walk in the woods',
    'beech death cherry fly oak cup rose bolete lichen strawberry jump ant',
    'The orange patch on bark represents a lichen-forming fungus. Its closest relative here is the scarlet elf cup. The ant and jumping spider meet the fungi before any trees join the sample. The cherry sits inside the rose family.'),
  puzzle('mushroom', 'Under the mushroom caps',
    'fly cup parasol bolete lichen death morel button',
    'The orange lichen represents its fungal partner. The morel and scarlet elf cup pair first, then the lichen joins them within the ascomycetes. The porcini splits away from the four gilled mushrooms, which then separate into amanitas and the field mushroom’s family.'),
  puzzle('claws', 'Crabs in disguise',
    'lobster blue squat cray shore shrimp hermit spiny',
    'The squat lobster pairs with the hermit crab. Together these two join the true crabs. The American lobster pairs with the crayfish before the spiny lobster joins them. The prawn splits off first in this sample.'),
  puzzle('bulbs', 'From bulbs to blades',
    'grass onion orchid lily reed iris tulip daffodil',
    'Ramsons and daffodil are both in the amaryllis family. The iris joins them before the orchid does. The tulip and lily pair in the lily family, while the reed and bluegrass are both grasses.'),
  puzzle('arms', 'Arms, shells and tentacles',
    'cuttle scallop octopus mussel squid blue-ring anemone jelly manowar star',
    'The common cuttlefish joins the reef squid among the ten-limbed cephalopods. The octopuses make up the other cephalopod branch. Mussel and scallop belong to the bivalves, and the sea star joins the mollusks before the three cnidarians do.'),
  puzzle('shells', 'Shells for rent',
    'snail shrimp hermit mussel shore scallop slug squat blue cray',
    'The slug pairs with the land snail, and the bivalves join them on the mollusk branch. The hermit crab carries a borrowed shell. Its closest sampled relative is the squat lobster, and those two are closer to true crabs than to crayfish.'),
  puzzle('societies', 'Colonies and solitary lives',
    'bee wasp ant leaf bumble hornet fire carp lady hover',
    'The ladybird and hoverfly pair outside the stinging insects. The ants are closer to the bees than to either of the two wasps. The paper wasp and hornet pair together. The carpenter bee joins the honey bee and bumble bee inside the family Apidae, while the leafcutter bee represents a different family.'),
];

export const expert = [
  puzzle('impostors', 'The honey bee impostors',
    'hover bee horse house wasp marmalade mosquito bumble bottle robber',
    'The drone fly and marmalade hoverfly both wear convincing bee colors. They pair with each other before joining the housefly and green bottle fly. All four are cyclorrhaphan flies. The cannibalfly joins that group before the horse fly does.'),
  puzzle('spines', 'Spines and stings',
    'urchin firefly tarantula cucumber jelly spiny ant manowar tick cray wasp',
    'The spiny lobster and crayfish pair up, then the insects join them within Pancrustacea. The tick and tarantula share the other arthropod branch. The sea urchin and sea cucumber are echinoderms, outside the protostomes.'),
  puzzle('herbs', 'The herb bed',
    'carrot sage tomato daisy onion potato mint sunflower bind clover',
    'The bindweed twines around an unexpected branch. Its family and the nightshade family form Solanales. The mints join that group within the lamiids. Wild carrot belongs with the daisy family on the campanulid side of the tree.'),
  puzzle('wingcases', 'Under the wing cases',
    'stag asian green hercules lady ground japan luna',
    'The two ladybirds and the scarabs belong to Polyphaga along with the stag beetle. The green tiger beetle joins the golden ground beetle in Adephaga. The luna moth is the only insect here without beetle wing cases.'),
  puzzle('night', 'After dark',
    'luna lady firefly mosquito widow hornet tick orb cuttle slug asian',
    'The glowing firefly belongs with the beetles. The luna moth joins the mosquito on the other side of that split. The widow and garden spider share a more recent ancestor with the tick than with any of the insects here.'),
  puzzle('meadow', 'A meadow in bloom',
    'pea grass sage lily bumble rose orchid carrot morel red clover bee',
    'The butterfly joins the two bees among the animals. Their branch joins the morel in Opisthokonta. Within the flowers, the rose and legumes group together, while sage and wild carrot represent two branches of the asterids.'),
  puzzle('camouflage', 'Masters of camouflage',
    'octopus shore squid star green blue-ring jump shrimp cuttle brittle hover anemone',
    'The giant Pacific octopus pairs with the much smaller blue-ringed octopus. The shrimp and crab join the insects before the jumping spider does. The brittle star shares an echinoderm branch with the sea star, outside the mollusk and arthropod group.'),
  puzzle('royal', 'Royal wings',
    'white monarch luna red tiger queen zebra paint hover',
    'Queen and plain tiger are both milkweed butterflies. The swallowtail splits off before the cabbage white among the butterflies shown. The seven butterflies join the luna moth before the drone fly enters the tree.'),
  puzzle('nectar', 'At the nectar bar',
    'carp white bottle monarch japan bumble paint leaf hover hercules red',
    'The hoverfly pairs with the green bottle fly, and those flies join the butterflies. The Japanese beetle and Hercules beetle are both scarabs. The bee branch splits from the rest first, with the leafcutter outside the sampled Apidae.'),
  puzzle('double', 'Fireflies, hoverflies, and butterflies',
    'crane hercules hover firefly tiger ground queen stag marmalade luna green white',
    'The crane fly branches away from the two hoverflies. On the butterfly branch, the swallowtail splits before the white and queen diverge. The green tiger beetle pairs with the ground beetle, while the stag beetle groups with the Hercules beetle.'),
];
