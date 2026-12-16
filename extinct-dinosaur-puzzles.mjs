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
];
