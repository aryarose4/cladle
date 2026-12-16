import { mammalPhotos } from './photos-mammals.mjs';
import { amphibianPhotos } from './photos-amphibians.mjs';
import { narrowPhotos } from './photos-narrow.mjs';
import { widePhotos } from './photos-wide.mjs';
import { crocodilianPhotos } from './photos-crocodilians.mjs';
import { narrowSizePhotos } from './photos-size-narrow.mjs';
import { starterSizePhotos } from './photos-size-starters.mjs';

export const photos = {
  ...mammalPhotos,
  ...amphibianPhotos,
  ...narrowPhotos,
  ...widePhotos,
  ...crocodilianPhotos,
  ...narrowSizePhotos,
  ...starterSizePhotos,
  'mammal-goat': {
    src: './assets/photos/mammal-goat.jpg',
    creator: 'David J. Stang',
    license: 'CC BY-SA 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
    url: 'https://commons.wikimedia.org/wiki/File:Capra_hircus_1zz.jpg',
  },
  'mammal-gray-wolf': {
    src: './assets/photos/mammal-gray-wolf.jpg',
    creator: 'Derek Bakken',
    license: 'CC BY 2.0',
    licenseUrl: 'https://creativecommons.org/licenses/by/2.0/',
    url: 'https://commons.wikimedia.org/wiki/File:Gray_wolf_(Canis_Lupis).jpg',
  },
  'mammal-sea-otter': {
    src: './assets/photos/mammal-sea-otter.jpg',
    creator: 'Marshal Hedin',
    license: 'CC BY-SA 2.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/2.0/',
    url: 'https://commons.wikimedia.org/wiki/File:Sea_Otter_(Enhydra_lutris)_(25169790524)_crop.jpg',
  },
  'mammal-harbor-seal': {
    src: './assets/photos/mammal-harbor-seal.jpg',
    creator: 'Tewy',
    license: 'CC BY-SA 3.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/',
    url: 'https://commons.wikimedia.org/wiki/File:Harbor_Seal_(Phoca_vitulina)_01.jpg',
  },
  'narrow-chickadee': {
    src: './assets/photos/narrow-chickadee.jpg',
    creator: 'TRinaud',
    license: 'CC BY 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by/4.0/',
    url: 'https://commons.wikimedia.org/wiki/File:Black-capped_chickadee_(Poecile_atricapillus)_2023.jpg',
  },
  'narrow-chinese-alligator': {
    src: './assets/photos/narrow-chinese-alligator.jpg',
    creator: 'Fritz Geller-Grimm',
    license: 'CC BY-SA 2.5',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/2.5/',
    url: 'https://commons.wikimedia.org/wiki/File:Alligator_sinensis_fg01.JPG',
  },
  'narrow-barley': {
    src: './assets/photos/narrow-barley.jpg',
    creator: 'Davidbena',
    license: 'CC BY-SA 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
    url: 'https://commons.wikimedia.org/wiki/File:Barley_spikes.jpg',
  },
  'narrow-pepper': {
    src: './assets/photos/narrow-pepper.jpg',
    creator: 'Paul Goyette',
    license: 'CC BY-SA 2.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/2.0/',
    url: 'https://commons.wikimedia.org/wiki/File:Bell_pepper_cut_apart.jpg',
  },
  'narrow-sorghum': {
    src: './assets/photos/narrow-sorghum.jpg',
    creator: 'Steffen Bauer (saatpilot.de)',
    license: 'CC BY 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by/4.0/',
    url: 'https://commons.wikimedia.org/wiki/File:Sorghum_bicolor_(sorghum,_milo),_seed_head_(SaatPilot).jpg',
  },
  alligator: {
    src: './assets/photos/alligator.jpg',
    creator: 'Ianar\u00e9 S\u00e9vi',
    license: 'CC BY-SA 3.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/',
    url: 'https://commons.wikimedia.org/wiki/File:Alligator_mississippiensis_head.jpg'
  },
  anole: {
    src: './assets/photos/anole.jpg',
    creator: 'gailhampshire',
    license: 'CC BY 2.0',
    licenseUrl: 'https://creativecommons.org/licenses/by/2.0/',
    url: 'https://commons.wikimedia.org/wiki/File:Green_Anole_%28Anolis_carolinensis%29_%2834591343586%29.jpg'
  },
  turtle: {
    src: './assets/photos/turtle.jpg',
    creator: 'MONGO',
    license: 'Public domain',
    licenseUrl: 'https://commons.wikimedia.org/wiki/Template:PD-self',
    url: 'https://commons.wikimedia.org/wiki/File:Chrysemys_picta_Painted_turtle.jpg'
  },
  junglefowl: {
    src: './assets/photos/junglefowl.jpg',
    creator: 'Lip Kee Yap',
    license: 'CC BY-SA 2.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/2.0/',
    url: 'https://commons.wikimedia.org/wiki/File:Gallus_gallus_male_Kaziranga_0.jpg'
  },
  finch: {
    src: './assets/photos/finch.jpg',
    creator: 'christoph_moning',
    license: 'CC BY 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by/4.0/',
    url: 'https://commons.wikimedia.org/wiki/File:2014-08-19_Zebra_Finch%2C_Sumba%2C_Nusa_Tenggara_Timur%2C_Indonesia_3.jpg'
  },
  cat: {
    src: './assets/photos/cat.jpg',
    creator: 'Elucidate',
    license: 'CC BY 3.0',
    licenseUrl: 'https://creativecommons.org/licenses/by/3.0/',
    url: 'https://commons.wikimedia.org/wiki/File:Felis_catus.jpg'
  },
  "human": {
    src: "./assets/photos/human.jpg",
    creator: "NASA/Bill Stafford",
    license: "Public domain",
    licenseUrl: "https://commons.wikimedia.org/wiki/Template:PD-USGov-NASA",
    url: "https://commons.wikimedia.org/wiki/File:Jsc2023e047050_alt_(cropped).jpg"
  },
  "chimpanzee": {
    src: "./assets/photos/chimpanzee.jpg",
    creator: "Hans Hillewaert",
    license: "CC BY-SA 3.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
    url: "https://commons.wikimedia.org/wiki/File:Pan_troglodytes_(male).jpg"
  },
  "bonobo": {
    src: "./assets/photos/bonobo.jpg",
    creator: "Hans Hillewaert",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
    url: "https://commons.wikimedia.org/wiki/File:Pan_paniscus_(female).jpg"
  },
  "gorilla": {
    src: "./assets/photos/gorilla.jpg",
    creator: "cliff1066\u2122",
    license: "CC BY 2.0",
    licenseUrl: "https://creativecommons.org/licenses/by/2.0/",
    url: "https://commons.wikimedia.org/wiki/File:Western_Lowland_Gorila_(Gorilla_gorilla).jpg"
  },
  "orangutan": {
    src: "./assets/photos/orangutan.jpg",
    creator: "Julielangford",
    license: "CC BY 3.0",
    licenseUrl: "https://creativecommons.org/licenses/by/3.0/",
    url: "https://commons.wikimedia.org/wiki/File:Orangutan-bornean.jpg"
  },
  "lion": {
    src: "./assets/photos/lion.jpg",
    creator: "Haplochromis",
    license: "CC BY-SA 3.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
    url: "https://commons.wikimedia.org/wiki/File:Panthera_leo%2C_male.jpg"
  },
  "leopard": {
    src: "./assets/photos/leopard.jpg",
    creator: "Rickard Holgersson",
    license: "CC0 1.0",
    licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
    url: "https://commons.wikimedia.org/wiki/File:(Carnivora_Felidae)_Panthera_pardus_%E2%99%82%2C_Leopard_(33356167918).jpg"
  },
  "tiger": {
    src: "./assets/photos/tiger.jpg",
    creator: "Saurish25",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
    url: "https://commons.wikimedia.org/wiki/File:Panthera_tigris%2C_India%2C_2014.jpg"
  },
  "cheetah": {
    src: "./assets/photos/cheetah.jpg",
    creator: "cliff1066\u2122",
    license: "CC BY 2.0",
    licenseUrl: "https://creativecommons.org/licenses/by/2.0/",
    url: "https://commons.wikimedia.org/wiki/File:Cheetah_(Acinonyx_jubatus).jpg"
  },
  "puma": {
    src: "./assets/photos/puma.jpg",
    creator: "Johanna",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
    url: "https://commons.wikimedia.org/wiki/File:Puma_concolor_in_captivity.jpeg"
  },
  "lynx": {
    src: "./assets/photos/lynx.jpg",
    creator: "Keith Williams",
    license: "CC BY 2.0",
    licenseUrl: "https://creativecommons.org/licenses/by/2.0/",
    url: "https://commons.wikimedia.org/wiki/File:Lynx_Canadensis.jpg"
  },
  "orca": {
    src: "./assets/photos/orca.jpg",
    creator: "Wolfgang H\u00e4gele",
    license: "CC BY-SA 3.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
    url: "https://commons.wikimedia.org/wiki/File:Orcas.jpg"
  },
  "dolphin": {
    src: "./assets/photos/dolphin.jpg",
    creator: "NOAA Photo Library",
    license: "CC BY 2.0",
    licenseUrl: "https://creativecommons.org/licenses/by/2.0/",
    url: "https://commons.wikimedia.org/wiki/File:Anim1072_-_Flickr_-_NOAA_Photo_Library.jpg"
  },
  "blue-whale": {
    src: "./assets/photos/blue-whale.jpg",
    creator: "NOAA National Marine Fisheries Service",
    license: "Public domain",
    licenseUrl: "https://commons.wikimedia.org/wiki/Template:PD-USGov-NOAA",
    url: "https://commons.wikimedia.org/wiki/File:Balaenoptera_musculus_NOAA.jpg"
  },
  "hippo": {
    src: "./assets/photos/hippo.jpg",
    creator: "Paul Harrison",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
    url: "https://commons.wikimedia.org/wiki/File:Pygmy_Hippo_Toronto_Zoo.jpg"
  },
  "cattle": {
    src: "./assets/photos/cattle.jpg",
    creator: "DidierFy",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
    url: "https://commons.wikimedia.org/wiki/File:Bos_taurus_09.2026_(2).jpg"
  },
  "tomato": {
    src: "./assets/photos/tomato.jpg",
    creator: "Filo g\u00e8n'",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
    url: "https://commons.wikimedia.org/wiki/File:Solanum_lycopersicum_-_Fruits.jpg"
  },
  "potato": {
    src: "./assets/photos/potato.jpg",
    creator: "Wikipedia/Thomas Springer",
    license: "CC0 1.0",
    licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
    url: "https://commons.wikimedia.org/wiki/File:Solanum_tuberosum_Up_to_date.jpg"
  },
  "cabbage": {
    src: "./assets/photos/cabbage.jpg",
    creator: "Elrond",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
    url: "https://commons.wikimedia.org/wiki/File:Rotkohl_(Brassica_oleracea_convar).JPG"
  },
  "rice": {
    src: "./assets/photos/rice.jpg",
    creator: "Debdas Gain",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
    url: "https://commons.wikimedia.org/wiki/File:Oryza_sativa_(Asian_rice)-_Plants.jpg"
  },
  "corn": {
    src: "./assets/photos/corn.jpg",
    creator: "Keith Weller, USDA Agricultural Research Service",
    license: "Public domain",
    licenseUrl: "https://commons.wikimedia.org/wiki/Template:PD-USGov-USDA-ARS",
    url: "https://commons.wikimedia.org/wiki/File:Zea_mays.jpg"
  },
  'sugar-glider': {
    src: './assets/photos/sugar-glider.jpg',
    creator: 'Ben Jobson',
    license: 'CC BY 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by/4.0/',
    url: 'https://commons.wikimedia.org/wiki/File:Petaurus_breviceps_479420499.jpg',
  },
  'flying-squirrel': {
    src: './assets/photos/flying-squirrel.jpg',
    creator: 'Laszlo Ilyes (laszlo-photo)',
    license: 'CC BY 2.0',
    licenseUrl: 'https://creativecommons.org/licenses/by/2.0/',
    url: 'https://commons.wikimedia.org/wiki/File:Flying_squirrel.jpg',
  },
  'koala': {
    src: './assets/photos/koala.jpg',
    creator: 'David Iliff',
    license: 'CC BY-SA 3.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/',
    url: 'https://commons.wikimedia.org/wiki/File:Koala_climbing_tree.jpg',
  },
  'octopus': {
    src: './assets/photos/octopus.jpg',
    creator: 'Albert Kok',
    license: 'CC BY-SA 3.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/',
    url: 'https://commons.wikimedia.org/wiki/File:Octopus2.jpg',
  },
  'monarch': {
    src: './assets/photos/monarch.jpg',
    creator: 'Simon Koopmann',
    license: 'CC BY-SA 2.5',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/2.5/',
    url: 'https://commons.wikimedia.org/wiki/File:Danaus_plexippus.JPG',
  },
  'ginkgo': {
    src: './assets/photos/ginkgo.jpg',
    creator: 'Jakub Fry\u0161',
    license: 'CC BY-SA 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
    url: 'https://commons.wikimedia.org/wiki/File:Ginko_biloba_leaves.jpg',
  },
  'bracken': {
    src: './assets/photos/bracken.jpg',
    creator: 'Aethonatic',
    license: 'CC0 1.0',
    licenseUrl: 'https://creativecommons.org/publicdomain/zero/1.0/',
    url: 'https://commons.wikimedia.org/wiki/File:Pteridium_aquilinum_-_16_June_2025.jpg',
  },
  'liverwort': {
    src: './assets/photos/liverwort.jpg',
    creator: 'Lakkahillo',
    license: 'CC BY-SA 3.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/',
    url: 'https://commons.wikimedia.org/wiki/File:Marchantia_polymorpha.jpg',
  },
  'jelly': {
    src: './assets/photos/jelly.jpg',
    creator: 'Avery Jensen',
    license: 'CC BY-SA 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
    url: 'https://commons.wikimedia.org/wiki/File:Baltic_Sea_Science_Center_9649_Aurelia_aurita_-_jellyfish.jpg',
  },
};
