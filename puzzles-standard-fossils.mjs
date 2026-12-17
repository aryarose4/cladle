export const standardFossilPuzzles = [
  {
    id: 'sf-theropods',
    title: 'T. rex and living dinosaurs',
    species: [
      { id: 'dt-dino-tyrannosaurus', common: 'T. rex', scientific: 'Tyrannosaurus rex', extinct: true },
      { id: 'narrow-mallard', common: 'Mallard', scientific: 'Anas platyrhynchos' },
      { id: 'sf-spinosaurus', common: 'Spinosaurus', scientific: 'Spinosaurus aegyptiacus', extinct: true },
      { id: 'narrow-eagle', common: 'Bald eagle', scientific: 'Haliaeetus leucocephalus' },
      { id: 'sf-velociraptor', common: 'Velociraptor', scientific: 'Velociraptor mongoliensis', extinct: true },
      { id: 'sf-allosaurus', common: 'Allosaurus', scientific: 'Allosaurus fragilis', extinct: true },
      { id: 'narrow-ostrich', common: 'Common ostrich', scientific: 'Struthio camelus' },
    ],
    answer: [
      'sf-spinosaurus',
      [
        'sf-allosaurus',
        [
          'dt-dino-tyrannosaurus',
          ['sf-velociraptor', ['narrow-ostrich', ['narrow-mallard', 'narrow-eagle']]],
        ],
      ],
    ],
    explanation: 'All seven species are theropod dinosaurs. Of the extinct species shown, Velociraptor shares the most recent common ancestor with living birds. T. rex shares a more recent common ancestor with birds than Allosaurus or Spinosaurus does. Among the living birds shown, the mallard and bald eagle share a more recent common ancestor with each other than either does with the ostrich.',
    source: { label: 'Pintore et al. (2024), theropod relationships, figure 1', url: 'https://doi.org/10.1017/pab.2024.6' },
    sources: [
      { label: 'Prum et al. (2015), living bird relationships, figure 1', url: 'https://www.nature.com/articles/nature15697/figures/1' },
    ],
  },
];
