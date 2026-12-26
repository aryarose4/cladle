import { groups as vertebrates } from './diversity-vertebrates.mjs';
import { groups as other } from './diversity-other.mjs';

// Editorial groups for spacing puzzles. Keep families together, sometimes
// grouping several (e.g. all turtles). These are never used to score answers.
const groups = {
  mammals: {
    cats: 'Acinonyx Caracal Felis Leopardus Leptailurus Lynx Neofelis Panthera Puma',
    dogs: 'Canis Chrysocyon Cuon Lycaon Speothos Urocyon Vulpes',
    bears: 'Ailuropoda Helarctos Melursus Tremarctos Ursus',
    hyenas: 'Crocuta Hyaena',
    musteloids: 'Ailurus Enhydra Procyon',
    seals: 'Phoca',
    primates: 'Callithrix Cebus Daubentonia Gorilla Homo Lemur Macaca Pan Papio Pongo',
    rodents: 'Cavia Glaucomys Hydrochoerus Mus Rattus',
    lagomorphs: 'Ochotona Oryctolagus',
    gliders: 'Galeopterus',
    marsupials: 'Petaurus Phascolarctos',
    bats: 'Pteropus',
    insectivores: 'Erinaceus Talpa',
    whales: 'Balaenoptera Megaptera Orcinus Tursiops',
    hippos: 'Choeropsis Hippopotamus',
    bovids: 'Bos Capra Ovis',
    oddToed: 'Ceratotherium Equus Tapirus',
    elephants: 'Elephas Loxodonta Mammut Mammuthus',
    manatees: 'Trichechus',
    hyraxes: 'Procavia',
    aardvarks: 'Orycteropus',
    slothsAndAnteaters: 'Bradypus Choloepus Megatherium Mylodon Myrmecophaga Nothrotheriops',
    monotremes: 'Ornithorhynchus Tachyglossus',
  },
  birds: {
    waterfowl: 'Aix Anas Anser Branta Cygnus Dendrocygna Mareca',
    penguins: 'Aptenodytes Eudyptes Eudyptula Megadyptes Pygoscelis Spheniscus',
    shorebirds: 'Actophilornis Calidris Fratercula Haematopus Larus Recurvirostra',
    raptors: 'Buteo Falco Haliaeetus',
    gamebirds: 'Gallus Meleagris',
    songbirds: 'Poecile Taeniopygia',
    parrots: 'Melopsittacus',
    ostriches: 'Struthio',
  },
  reptiles: {
    turtles: 'Caretta Chelonia Chelus Chrysemys Dermochelys Pelodiscus Trachemys',
    crocodilians: 'Alligator Caiman Crocodylus Gavialis Paleosuchus Tomistoma',
    lizards: 'Anolis',
    hornedDinosaurs: 'Anchiceratops Centrosaurus Diabloceratops Protoceratops Psittacosaurus Styracosaurus Triceratops',
    theropods: 'Albertosaurus Allosaurus Daspletosaurus Gorgosaurus Spinosaurus Tarbosaurus Tyrannosaurus Velociraptor Yutyrannus',
  },
  amphibians: {
    salamanders: 'Ambystoma Andrias Cryptobranchus Salamandra Triturus',
    frogs: 'Bombina Bufo Hyla Lithobates Rana Xenopus',
  },
  fish: { sharksAndRays: 'Carcharodon Dasyatis', bonyFish: 'Salmo Thunnus' },
  invertebrates: {
    'brush-footed-butterflies': 'Danaus',
    mantises: 'Mantis',
    cephalopods: 'Nautilus Octopus',
    cnidarians: 'Anemonia Aurelia',
  },
  plants: {
    grasses: 'Avena Hordeum Oryza Sorghum Triticum Zea',
    nightshades: 'Capsicum Nicotiana Solanum',
    brassicas: 'Brassica',
    gymnosperms: 'Ginkgo Pinus',
    seedless: 'Lycopodium Marchantia Pteridium',
  },
};

const byGenus = new Map();
for (const [topic, families] of Object.entries(groups)) {
  for (const [group, genera] of Object.entries(families)) {
    for (const genus of genera.split(' ')) byGenus.set(genus, { topic, group });
  }
}
for (const [genus, value] of Object.entries({ ...vertebrates, ...other })) {
  const [topic, group] = value.split('.');
  if (!byGenus.has(genus)) byGenus.set(genus, { topic, group });
}

export function profile(puzzle) {
  const species = new Set(), groups = new Set(), counts = new Map();
  for (const { scientific } of puzzle.species) {
    const genus = scientific.split(' ')[0];
    if (!byGenus.has(genus)) throw new Error('Assign a scheduling group for ' + genus);
    const { group, topic } = byGenus.get(genus);
    species.add(scientific);
    groups.add(group);
    counts.set(topic, (counts.get(topic) || 0) + 1);
  }
  const dominant = [...counts].find(([, count]) => count > species.size / 2)?.[0];
  return { species, groups, dominant };
}

export function shared(a, b) {
  let count = 0;
  for (const item of a) if (b.has(item)) count++;
  return count;
}
