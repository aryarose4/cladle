// Each node records the source for its daughter lineages. A roster is a
// deliberate sample of these trees; unary paths are suppressed, never resolved
// afresh. Null names omit a label when the sampled node needs none.
export const queueSources = {
 mammal: {label:'Foley et al. (2023), placental mammal species tree, figure 1',url:'https://pmc.ncbi.nlm.nih.gov/articles/PMC10233747/'},
 monotreme: {label:'Zhou et al. (2021), platypus and echidna genomes, figure 1A',url:'https://www.nature.com/articles/s41586-020-03039-0'},
 marsupial: {label:'Meredith et al. (2009), diprotodontian relationships',url:'https://pubmed.ncbi.nlm.nih.gov/19249373/'},
 primate: {label:'Perelman et al. (2011), molecular phylogeny of living primates',url:'https://doi.org/10.1371/journal.pgen.1001342'},
 ape: {label:'Yoo et al. (2025), complete ape genomes',url:'https://pmc.ncbi.nlm.nih.gov/articles/PMC12058530/'},
 rodent: {label:'Fabre et al. (2012), rodent phylogeny',url:'https://pmc.ncbi.nlm.nih.gov/articles/PMC3532383/'},
 carnivoran: {label:'Eizirik et al. (2010), nuclear carnivoran phylogeny, figure 2',url:'https://pmc.ncbi.nlm.nih.gov/articles/PMC7034395/'},
 cat: {label:'Johnson et al. (2006), living cat lineages, figure 1',url:'https://pubmed.ncbi.nlm.nih.gov/16400146/'},
 panthera: {label:'Figueiró et al. (2017), Panthera species tree, figure 1A',url:'https://pmc.ncbi.nlm.nih.gov/articles/PMC5517113/'},
 bear: {label:'Chromosome-scale genomes (2025), nuclear bear species tree, figure 1',url:'https://doi.org/10.1093/gbe/evaf188'},
 dog: {label:'Chavez et al. (2022), nuclear canid species tree, figure 1',url:'https://doi.org/10.1073/pnas.2205986119'},
 wildDog: {label:'Chavez et al. (2019), African wild dog and relatives, figure 1',url:'https://www.nature.com/articles/s41598-019-44772-5#Fig1'},
 fox: {label:'Lindblad-Toh et al. (2005), canid phylogeny, figure 10',url:'https://www.nature.com/articles/nature04338'},
 whale: {label:'McGowen et al. (2020), cetacean phylogeny',url:'https://pmc.ncbi.nlm.nih.gov/articles/PMC7164366/'},
 cetartiodactyl: {label:'Price et al. (2005), phylogeny of Cetartiodactyla',url:'https://pubmed.ncbi.nlm.nih.gov/16094808/'},
 bovid: {label:'Bibi (2013), mitochondrial phylogeny of Bovidae',url:'https://pmc.ncbi.nlm.nih.gov/articles/PMC3751017/'},
 elephant: {label:'Palkopoulou et al. (2018), elephant evolutionary history',url:'https://pmc.ncbi.nlm.nih.gov/articles/PMC5856550/'},
 reptile: {label:'Crawford et al. (2012), turtles and archosaurs',url:'https://pmc.ncbi.nlm.nih.gov/articles/PMC3440978/'},
 turtle: {label:'Thomson et al. (2021), global turtle phylogeny',url:'https://doi.org/10.1073/pnas.2012215118'},
 croc: {label:'Pan et al. (2021), crocodilian mitogenome phylogeny',url:'https://academic.oup.com/zoolinnean/article-abstract/191/4/1075/5868621'},
 gharial: {label:'Rio and Mannion (2021), gharial relationships',url:'https://pmc.ncbi.nlm.nih.gov/articles/PMC8428266/'},
 bird: {label:'Stiller et al. (2024), bird family phylogeny, figure 1',url:'https://www.nature.com/articles/s41586-024-07323-1#Fig1'},
 penguin: {label:'Cole et al. (2022), genome-based penguin phylogeny, figure 1',url:'https://www.nature.com/articles/s41467-022-31508-9'},
 waterfowl: {label:'Wang et al. (2026), waterfowl genome phylogeny',url:'https://doi.org/10.1093/molbev/msag018'},
 woodDuck: {label:'Sun et al. (2017), waterfowl phylogeny',url:'https://doi.org/10.1371/journal.pone.0184529'},
 gadwall: {label:'Wei et al. (2019), gadwall mitochondrial genome and relationships',url:'https://doi.org/10.1080/23802359.2019.1667277'},
 shorebird: {label:'Cerny and Natale (2022), shorebird phylogeny',url:'https://doi.org/10.1016/j.ympev.2022.107620'},
 amphibian: {label:'Hime et al. (2021), amphibian phylogenomics',url:'https://pmc.ncbi.nlm.nih.gov/articles/PMC7823230/'},
 frog: {label:'Portik et al. (2023), frog species phylogeny',url:'https://www.sciencedirect.com/science/article/pii/S1055790323002075'},
 earlyFrog: {label:'Irisarri et al. (2012), early frog branching order',url:'https://doi.org/10.1186/1471-2164-13-626'},
 salamander: {label:'Stewart and Wiens (2025), salamander phylogeny',url:'https://doi.org/10.1016/j.ympev.2024.108272'},
 vertebrate: {label:'Meyer et al. (2021), jawed vertebrate phylogeny',url:'https://doi.org/10.1038/s41586-021-03198-8'},
 fish: {label:'Betancur-R et al. (2017), bony fish phylogeny',url:'https://doi.org/10.1186/s12862-017-0958-3'},
 animal: {label:'Lartillot and Philippe (2008), bilaterian phylogeny',url:'https://pmc.ncbi.nlm.nih.gov/articles/PMC2615818/'},
 cnidarian: {label:'Gold et al. (2019), moon jelly genome and animal relationships',url:'https://www.nature.com/articles/s41559-018-0719-8'},
 eukaryote: {label:'Strassert et al. (2021), a molecular timescale for eukaryote evolution',url:'https://www.nature.com/articles/s41467-021-22044-z'},
 plant: {label:'One Thousand Plant Transcriptomes Initiative (2019), green plant phylogeny',url:'https://www.nature.com/articles/s41586-019-1693-2'},
 seed: {label:'Ran et al. (2018), seed plant phylogeny',url:'https://pmc.ncbi.nlm.nih.gov/articles/PMC6030518/'},
 flower: {label:'APG IV (2016), flowering plant relationships',url:'https://repository.naturalis.nl/pub/801236/APG-IV-A.pdf#page=4'},
 grass: {label:'Grass Phylogeny Working Group III (2025), grass phylogeny',url:'https://doi.org/10.1111/nph.20263'},
 nightshade: {label:'Deanna et al. (2026), nightshade family phylogeny',url:'https://onlinelibrary.wiley.com/doi/full/10.1002/tax.70129'},
 solanum: {label:'Tang et al. (2022), potato and tomato relatives',url:'https://www.nature.com/articles/s41586-022-04822-x'},
 theropod: {label:'Pintore et al. (2024), theropod relationships, figure 1',url:'https://doi.org/10.1017/pab.2024.6'},
 tyrannosaur: {label:'Brusatte and Carr (2016), tyrannosauroid phylogeny, figure 1',url:'https://www.nature.com/articles/srep20252#Fig1'},
 dinosaur: {label:'Madzia et al. (2021), dinosaur and ornithischian clades',url:'https://doi.org/10.7717/peerj.12362'},
 horned: {label:'Loewen et al. (2024), ceratopsian relationships, figure S5',url:'https://dfzljdn9uc3pi.cloudfront.net/2024/17224/1/SuppFigures.pdf#page=5'},
 sloth: {label:'Delsuc et al. (2019), sloth evolutionary history',url:'https://pubmed.ncbi.nlm.nih.gov/31178321/'},
 slothCollagen: {label:'Presslee et al. (2019), sloth relationships from ancient collagen',url:'https://www.nature.com/articles/s41559-019-0909-z'},
};
// Keep disputed three-way relationships unresolved until sampling.
const n = (source,name,...children) => ({source,name,children});
const q = id => 'q-'+id;
const panthera = n('panthera','Panthera',n('panthera',null,'tiger',q('snow-leopard')),n('panthera',null,q('jaguar'),n('panthera',null,'lion','leopard')));
const cats = n('cat','Felidae',n('cat','Pantherinae',q('clouded-leopard'),panthera),n('cat','Felinae',n('cat',null,q('caracal'),q('serval')),n('cat',null,q('ocelot'),n('cat',null,'lynx',n('cat',null,n('cat',null,'cheetah','puma'),'cat')))));
const bears = n('bear','Ursidae','hard-giant-panda',n('bear',null,q('spectacled-bear'),n('bear','Ursinae',n('bear',null,q('asiatic-black-bear'),n('bear',null,q('sun-bear'),q('sloth-bear'))),n('bear',null,q('american-black-bear'),n('bear',null,'mammal-bear',q('polar-bear'))))));
const dogs = n('fox','Canidae',q('gray-fox'),n('fox',null,n('fox','Vulpes',q('fennec'),n('fox',null,'mammal-fox',q('arctic-fox'))),n('dog','Canini',n('dog',null,q('maned-wolf'),q('bush-dog')),n('wildDog',null,q('african-wild-dog'),n('wildDog',null,q('dhole'),n('wildDog','Canis','mammal-gray-wolf',q('coyote')))))));
const carnivorans = n('carnivoran','Carnivora',n('carnivoran','Feliformia',n('carnivoran','Hyaenidae','mammal-striped','mammal-spotted'),cats),n('carnivoran','Caniformia',dogs,n('carnivoran','Arctoidea',bears,n('carnivoran',null,'mammal-harbor-seal',n('carnivoran','Musteloidea','hard-red-panda',n('carnivoran',null,'hard-raccoon','mammal-sea-otter'))))));
const apes = n('ape','Hominidae',n('ape','Pongo','orangutan','ss-sumatran-orangutan'),n('ape','Homininae','gorilla',n('ape','Hominini','human',n('ape','Pan','chimpanzee','bonobo'))));
const primates = n('primate','Primates',n('primate','Strepsirrhini',q('aye-aye'),q('ring-tailed-lemur')),n('primate','Simiiformes',n('primate','Platyrrhini',q('common-marmoset'),q('white-faced-capuchin')),n('primate','Catarrhini',n('primate','Cercopithecidae',q('rhesus-macaque'),q('olive-baboon')),apes)));
// Rodent backbone is only used with at most two of its three major radiations
// (squirrel-related, mouse-related, Ctenohystrica), avoiding their deep conflict.
const rodents = n('rodent','Rodentia','flying-squirrel',n('rodent','Caviidae',q('guinea-pig'),q('capybara')),n('rodent','Murinae',q('brown-rat'),q('house-mouse')));
const euarchontoglires = n('mammal','Euarchontoglires',n('mammal','Glires',rodents,n('mammal','Lagomorpha',q('european-rabbit'),q('american-pika'))),n('mammal','Euarchonta','ss-colugo',primates));
const whales = n('whale','Cetacea',n('whale','Delphinidae','orca','dolphin'),n('whale','Balaenopteridae','blue-whale','mammal-humpback'));
const hooves = n('cetartiodactyl','Cetartiodactyla',n('bovid','Bovidae','cattle',n('bovid','Caprinae','mammal-sheep','mammal-goat')),n('whale','Whippomorpha','hippo',whales));
const oddtoes = n('mammal','Perissodactyla',n('mammal','Equus','mammal-horse','mammal-zebra'),n('mammal','Ceratomorpha','wide-tapir','mammal-rhino'));
const laurasiatheres = n('mammal','Laurasiatheria',n('mammal','Eulipotyphla',q('european-hedgehog'),q('european-mole')),n('mammal','Scrotifera','wide-flying-fox',n('mammal','Fereuungulata',hooves,n('mammal','Zooamata',oddtoes,carnivorans))));
const elephants = n('elephant','Proboscidea','dt-mammal-mastodon',n('elephant','Elephantidae','mammal-elephant',n('elephant','Elephantini','mammal-asian-elephant',n('elephant','Mammuthus','dt-mammal-columbian','dt-mammal-woolly'))));
// No roster contains all three paenungulate orders: the deep trichotomy is
// deliberately avoided. Hyrax and elephant/manatee are used pairwise only.
const afrotheres = n('mammal','Afrotheria',q('aardvark'),n('mammal','Paenungulata',q('rock-hyrax'),'mammal-manatee',elephants));
const placentals = n('mammal','Placentalia',afrotheres,n('mammal','Boreoeutheria',euarchontoglires,laurasiatheres));
const mammals = n('monotreme','Mammalia',n('monotreme','Monotremata','mammal-platypus','mammal-echidna'),n('monotreme','Theria',n('marsupial','Diprotodontia','koala','sugar-glider'),placentals));
const penguins = n('penguin','Spheniscidae',n('penguin','Aptenodytes','ss-emperor-penguin',q('king-penguin')),n('penguin',null,n('penguin','Pygoscelis',q('gentoo-penguin'),q('adelie-penguin'),q('chinstrap-penguin')),n('penguin',null,n('penguin',null,q('african-penguin'),q('little-penguin')),n('penguin',null,q('yellow-eyed-penguin'),q('macaroni-penguin')))));
const ducks = n('waterfowl','Anseriformes','xb-whistling-duck',n('waterfowl','Anatidae',n('woodDuck',null,'wide-wood-duck',n('gadwall',null,'narrow-mallard','xb-gadwall')),n('waterfowl','Anserinae','xb-black-swan',n('waterfowl',null,'xb-canada-goose','xb-greylag'))));
const shorebirds = n('shorebird','Charadriiformes',n('shorebird','Charadrii','xb-oystercatcher','xb-avocet'),n('shorebird',null,n('shorebird','Scolopaci','xb-jacana','xb-dunlin'),n('shorebird','Lari','xb-herring-gull','xb-puffin')));
const telluraves = n('bird','Telluraves',n('bird','Accipitridae','narrow-eagle','narrow-hawk'),n('bird','Australaves','narrow-peregrine',n('bird','Psittacopasserae','narrow-budgerigar',n('bird','Passeriformes','finch','narrow-chickadee'))));
// The Stiller family tree separates the sampled landbirds from Aequornithes
// and shorebirds. Penguin + shorebird placement is source-specific.
const birds = n('bird','Aves','narrow-ostrich',n('bird','Neognathae',n('bird','Galloanserae',n('bird','Phasianidae','junglefowl','narrow-turkey'),ducks),n('bird','Neoaves',telluraves,n('bird',null,penguins,shorebirds))));
const tyrannosaurs = n('tyrannosaur','Tyrannosauroidea','dt-dino-yutyrannus',n('tyrannosaur','Tyrannosauridae',n('tyrannosaur','Albertosaurinae','dt-dino-albertosaurus','dt-dino-gorgosaurus'),n('tyrannosaur','Tyrannosaurinae','dt-dino-daspletosaurus',n('tyrannosaur',null,'dt-dino-tarbosaurus','dt-dino-tyrannosaurus'))));
const theropods = n('theropod','Tetanurae','sf-spinosaurus',n('theropod','Avetheropoda','sf-allosaurus',n('theropod','Coelurosauria',tyrannosaurs,n('theropod','Paraves','sf-velociraptor',birds))));
const ceratopsians = n('horned','Ceratopsia','dt-dino-psittacosaurus',n('horned','Neoceratopsia','dt-dino-protoceratops',n('horned','Ceratopsidae',n('horned','Centrosaurinae','dt-dino-diabloceratops',n('horned',null,'dt-dino-centrosaurus','dt-dino-styracosaurus')),n('horned','Chasmosaurinae','dt-dino-anchiceratops','dt-dino-triceratops'))));
const crocs = n('croc','Crocodylia',n('croc','Alligatoridae',n('croc','Alligator','alligator','narrow-chinese-alligator'),n('croc','Caimaninae','narrow-caiman','hard-dwarf-caiman')),n('gharial','Longirostres','narrow-crocodile',n('gharial','Gavialidae','narrow-gharial','narrow-tomistoma')));
const turtles = n('turtle','Testudines',q('matamata'),n('turtle','Cryptodira',q('chinese-softshell'),n('turtle','Durocryptodira',n('turtle','Emydidae','turtle',q('red-eared-slider')),n('turtle','Chelonioidea',q('leatherback'),n('turtle','Cheloniidae',q('green-turtle'),q('loggerhead'))))));
const reptiles = n('reptile','Sauropsida','anole',n('reptile','Archelosauria',turtles,n('reptile','Archosauria',crocs,n('dinosaur','Dinosauria',ceratopsians,theropods))));
const amphibians = n('amphibian','Lissamphibia',n('salamander','Caudata',n('salamander','Cryptobranchidae','amp-giant','amp-hellbender'),n('salamander','Salamandroidea',n('salamander','Ambystoma','amp-axolotl','amp-tiger'),n('salamander','Salamandridae','amp-firesalamander','amp-newt'))),n('earlyFrog','Anura','amp-firebelly',n('earlyFrog',null,'amp-clawed',n('frog','Neobatrachia',n('frog','Ranidae','amp-frog','sn-bullfrog'),n('frog','Hyloidea','amp-toad','amp-treefrog')))));
const vertebrates = n('vertebrate','Gnathostomata',n('vertebrate','Chondrichthyes','wide-shark','wide-stingray'),n('vertebrate','Osteichthyes',n('fish','Teleostei','wide-salmon','wide-tuna'),n('vertebrate','Tetrapoda',amphibians,n('reptile','Amniota',mammals,reptiles))));
const animals = n('cnidarian','Eumetazoa',n('cnidarian','Cnidaria','jelly','wide-anemone'),n('animal','Bilateria',n('animal','Protostomia',n('animal','Insecta','monarch','wide-mantis'),n('animal','Cephalopoda','octopus','wide-nautilus')),vertebrates));
const grasses = n('grass','Poaceae',n('grass','Andropogoneae','corn','narrow-sorghum'),n('grass','BOP clade','rice',n('grass','Pooideae','sn-oat',n('grass','Triticeae','narrow-barley','narrow-wheat'))));
const nightshades = n('nightshade','Solanaceae','sn-tobacco',n('nightshade',null,'narrow-pepper',n('solanum','Solanum','narrow-eggplant',n('solanum',null,'tomato','potato'))));
const plants = n('plant','Embryophyta','liverwort',n('plant','Tracheophyta','ss-clubmoss',n('plant','Euphyllophyta','bracken',n('seed','Spermatophyta',n('seed','Gymnospermae','ginkgo','wide-pine'),n('flower','Angiospermae',grasses,n('flower','Pentapetalae','cabbage',nightshades))))));
const sloths = n('sloth','Pilosa','dt-mammal-giant-anteater',n('sloth','Folivora',n('sloth','Mylodontoidea','dt-mammal-hoffmann-sloth','dt-mammal-mylodon'),n('slothCollagen','Megatherioidea','dt-mammal-brown-throated-sloth',n('slothCollagen',null,'dt-mammal-megatherium','dt-mammal-shasta-sloth'))));
export const queueBackbones = {living:n('eukaryote',null,animals,plants),sloths,slothPrimates:n('mammal','Placentalia',sloths,primates)};
