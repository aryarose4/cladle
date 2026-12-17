export const dinosaurPuzzles = [
  {
    id: 'dt-dino-tyrannosauroids',
    title: 'Tyrannosaurs and their feathered cousin',
    species: [
      { id: 'dt-dino-daspletosaurus', common: 'Daspletosaurus', scientific: 'Daspletosaurus torosus' },
      { id: 'dt-dino-yutyrannus', common: 'Yutyrannus', scientific: 'Yutyrannus huali' },
      { id: 'dt-dino-tyrannosaurus', common: 'T. rex', scientific: 'Tyrannosaurus rex' },
      { id: 'dt-dino-gorgosaurus', common: 'Gorgosaurus', scientific: 'Gorgosaurus libratus' },
      { id: 'dt-dino-tarbosaurus', common: 'Tarbosaurus', scientific: 'Tarbosaurus bataar' },
      { id: 'dt-dino-albertosaurus', common: 'Albertosaurus', scientific: 'Albertosaurus sarcophagus' },
    ],
    answer: [
      'dt-dino-yutyrannus',
      [
        ['dt-dino-albertosaurus', 'dt-dino-gorgosaurus'],
        ['dt-dino-daspletosaurus', ['dt-dino-tarbosaurus', 'dt-dino-tyrannosaurus']],
      ],
    ],
    explanation: 'Yutyrannus branches outside Tyrannosauridae. Within the family, Albertosaurus and Gorgosaurus form the Albertosaurinae branch. The three remaining species are tyrannosaurines. In this sample, Tarbosaurus and T. rex share a more recent common ancestor with each other than either does with Daspletosaurus.',
    source: { label: 'Brusatte and Carr (2016), tyrannosauroid phylogeny, figure 1', url: 'https://www.nature.com/articles/srep20252#Fig1' },
    sources: [
      { label: 'Xu et al. (2012), Yutyrannus and tyrannosauroid relationships', url: 'https://www.nature.com/articles/nature10906' },
    ],
  },
  {
    id: 'dt-dino-ceratopsians',
    title: 'Frills and horns',
    species: [
      { id: 'dt-dino-styracosaurus', common: 'Styracosaurus', scientific: 'Styracosaurus albertensis' },
      { id: 'dt-dino-psittacosaurus', common: 'Psittacosaurus', scientific: 'Psittacosaurus mongoliensis' },
      { id: 'dt-dino-triceratops', common: 'Triceratops', scientific: 'Triceratops horridus' },
      { id: 'dt-dino-diabloceratops', common: 'Diabloceratops', scientific: 'Diabloceratops eatoni' },
      { id: 'dt-dino-protoceratops', common: 'Protoceratops', scientific: 'Protoceratops andrewsi' },
      { id: 'dt-dino-anchiceratops', common: 'Anchiceratops', scientific: 'Anchiceratops ornatus' },
      { id: 'dt-dino-centrosaurus', common: 'Centrosaurus', scientific: 'Centrosaurus apertus' },
    ],
    answer: [
      'dt-dino-psittacosaurus',
      [
        'dt-dino-protoceratops',
        [
          ['dt-dino-diabloceratops', ['dt-dino-centrosaurus', 'dt-dino-styracosaurus']],
          ['dt-dino-anchiceratops', 'dt-dino-triceratops'],
        ],
      ],
    ],
    explanation: 'Psittacosaurus branches outside Neoceratopsia, and Protoceratops branches outside Ceratopsidae. The ceratopsids in this sample split into chasmosaurines, represented by Anchiceratops and Triceratops, and centrosaurines. Within the centrosaurines shown here, Centrosaurus and Styracosaurus share a more recent common ancestor with each other than either does with Diabloceratops.',
    source: { label: 'Loewen et al. (2024), ceratopsian relationships, figure S5', url: 'https://dfzljdn9uc3pi.cloudfront.net/2024/17224/1/SuppFigures.pdf#page=5' },
    sources: [
      { label: 'Loewen et al. (2024), full study', url: 'https://doi.org/10.7717/peerj.17224' },
      { label: 'Madzia et al. (2021), ornithischian clades', url: 'https://doi.org/10.7717/peerj.12362' },
    ],
  },
];
