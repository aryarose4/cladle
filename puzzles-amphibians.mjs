export const amphibianPuzzles = [
  {
    id: 'amp-frogs',
    title: 'Frogs and toads',
    species: [
      { id: 'amp-treefrog', common: 'European tree frog', scientific: 'Hyla arborea' },
      { id: 'amp-clawed', common: 'African clawed frog', scientific: 'Xenopus laevis' },
      { id: 'amp-frog', common: 'Common frog', scientific: 'Rana temporaria' },
      { id: 'amp-firebelly', common: 'Oriental fire-bellied toad', scientific: 'Bombina orientalis' },
      { id: 'amp-toad', common: 'Common toad', scientific: 'Bufo bufo' },
      { id: 'sn-bullfrog', common: 'American bullfrog', scientific: 'Lithobates catesbeianus' },
    ],
    answer: ['amp-firebelly', ['amp-clawed', [['amp-frog', 'sn-bullfrog'], ['amp-toad', 'amp-treefrog']]]],
    explanation: 'The fire-bellied toad and African clawed frog represent two early branches of frog evolution. The other four species belong to Neobatrachia. The common toad and European tree frog share the hyloid branch. The common frog and American bullfrog are ranoids and belong to the same family, Ranidae.',
    source: { label: 'Portik et al. (2023), frog species phylogeny', url: 'https://www.sciencedirect.com/science/article/pii/S1055790323002075' },
    sources: [
      { label: 'American Museum of Natural History, American bullfrog classification', url: 'https://amphibiansoftheworld.amnh.org/Amphibia/Anura/Ranidae/Lithobates/Lithobates-catesbeianus' },
      { label: 'Irisarri et al. (2012), early frog branching order', url: 'https://doi.org/10.1186/1471-2164-13-626' },
    ],
  },
  {
    id: 'amp-salamanders',
    title: 'Salamanders and newts',
    species: [
      { id: 'amp-axolotl', common: 'Axolotl', scientific: 'Ambystoma mexicanum' },
      { id: 'amp-giant', common: 'Japanese giant salamander', scientific: 'Andrias japonicus' },
      { id: 'amp-newt', common: 'Great crested newt', scientific: 'Triturus cristatus' },
      { id: 'amp-tiger', common: 'Eastern tiger salamander', scientific: 'Ambystoma tigrinum' },
      { id: 'amp-hellbender', common: 'Hellbender', scientific: 'Cryptobranchus alleganiensis' },
      { id: 'amp-firesalamander', common: 'Fire salamander', scientific: 'Salamandra salamandra' },
    ],
    answer: [['amp-giant', 'amp-hellbender'], [['amp-axolotl', 'amp-tiger'], ['amp-firesalamander', 'amp-newt']]],
    explanation: 'The Japanese giant salamander and hellbender belong to the giant salamander family, Cryptobranchidae. The axolotl and eastern tiger salamander share the genus Ambystoma. The fire salamander and great crested newt belong to the family Salamandridae.',
    source: { label: 'Stewart and Wiens (2025), salamander species phylogeny', url: 'https://doi.org/10.1016/j.ympev.2024.108272' },
  },
];
