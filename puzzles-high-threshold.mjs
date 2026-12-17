export const highThresholdPuzzles = [
  {
    "id": "high-horned-hunters",
    "title": "Horns, frills, and bone crushers",
    "species": [
      {
        "id": "dt-dino-psittacosaurus",
        "common": "Psittacosaurus",
        "scientific": "Psittacosaurus mongoliensis",
        "extinct": true
      },
      {
        "id": "dt-dino-protoceratops",
        "common": "Protoceratops",
        "scientific": "Protoceratops andrewsi",
        "extinct": true
      },
      {
        "id": "dt-dino-diabloceratops",
        "common": "Diabloceratops",
        "scientific": "Diabloceratops eatoni",
        "extinct": true
      },
      {
        "id": "dt-dino-centrosaurus",
        "common": "Centrosaurus",
        "scientific": "Centrosaurus apertus",
        "extinct": true
      },
      {
        "id": "dt-dino-styracosaurus",
        "common": "Styracosaurus",
        "scientific": "Styracosaurus albertensis",
        "extinct": true
      },
      {
        "id": "dt-dino-triceratops",
        "common": "Triceratops",
        "scientific": "Triceratops horridus",
        "extinct": true
      },
      {
        "id": "dt-dino-yutyrannus",
        "common": "Yutyrannus",
        "scientific": "Yutyrannus huali",
        "extinct": true
      },
      {
        "id": "dt-dino-gorgosaurus",
        "common": "Gorgosaurus",
        "scientific": "Gorgosaurus libratus",
        "extinct": true
      },
      {
        "id": "dt-dino-daspletosaurus",
        "common": "Daspletosaurus",
        "scientific": "Daspletosaurus torosus",
        "extinct": true
      },
      {
        "id": "dt-dino-tarbosaurus",
        "common": "Tarbosaurus",
        "scientific": "Tarbosaurus bataar",
        "extinct": true
      },
      {
        "id": "dt-dino-tyrannosaurus",
        "common": "T. rex",
        "scientific": "Tyrannosaurus rex",
        "extinct": true
      }
    ],
    "answer": [
      [
        "dt-dino-psittacosaurus",
        [
          "dt-dino-protoceratops",
          [
            [
              "dt-dino-diabloceratops",
              [
                "dt-dino-centrosaurus",
                "dt-dino-styracosaurus"
              ]
            ],
            "dt-dino-triceratops"
          ]
        ]
      ],
      [
        "dt-dino-yutyrannus",
        [
          "dt-dino-gorgosaurus",
          [
            "dt-dino-daspletosaurus",
            [
              "dt-dino-tarbosaurus",
              "dt-dino-tyrannosaurus"
            ]
          ]
        ]
      ]
    ],
    "explanation": "The obvious herbivore–carnivore divide is only the first split. Psittacosaurus and then Protoceratops branch before the horned ceratopsids; Triceratops is a chasmosaurine, whereas Diabloceratops branches before the Centrosaurus–Styracosaurus pair among the sampled centrosaurines. Among the hunters, Yutyrannus lies outside Tyrannosauridae, Gorgosaurus is an albertosaurine, and Daspletosaurus branches before the sampled Tarbosaurus–Tyrannosaurus pair. The fossil relationships follow the cited analyses.",
    "source": {
      "label": "Loewen et al. (2024), ceratopsian relationships, figure S5",
      "url": "https://dfzljdn9uc3pi.cloudfront.net/2024/17224/1/SuppFigures.pdf#page=5"
    },
    "sources": [
      {
        "label": "Loewen et al. (2024), full study",
        "url": "https://doi.org/10.7717/peerj.17224"
      },
      {
        "label": "Madzia et al. (2021), ornithischian clades",
        "url": "https://doi.org/10.7717/peerj.12362"
      },
      {
        "label": "Brusatte and Carr (2016), tyrannosauroid phylogeny, figure 1",
        "url": "https://www.nature.com/articles/srep20252#Fig1"
      },
      {
        "label": "Xu et al. (2012), Yutyrannus and tyrannosauroid relationships",
        "url": "https://www.nature.com/articles/nature10906"
      }
    ]
  },
  {
    "id": "high-carnivoran-lookalikes",
    "title": "Masked faces and spotted hunters",
    "species": [
      {
        "id": "hard-giant-panda",
        "common": "Giant panda",
        "scientific": "Ailuropoda melanoleuca"
      },
      {
        "id": "mammal-bear",
        "common": "Brown bear",
        "scientific": "Ursus arctos"
      },
      {
        "id": "mammal-harbor-seal",
        "common": "Harbor seal",
        "scientific": "Phoca vitulina"
      },
      {
        "id": "hard-red-panda",
        "common": "Red panda",
        "scientific": "Ailurus fulgens"
      },
      {
        "id": "hard-raccoon",
        "common": "Raccoon",
        "scientific": "Procyon lotor"
      },
      {
        "id": "mammal-sea-otter",
        "common": "Sea otter",
        "scientific": "Enhydra lutris"
      },
      {
        "id": "mammal-striped",
        "common": "Striped hyena",
        "scientific": "Hyaena hyaena"
      },
      {
        "id": "mammal-spotted",
        "common": "Spotted hyena",
        "scientific": "Crocuta crocuta"
      },
      {
        "id": "lynx",
        "common": "Canada lynx",
        "scientific": "Lynx canadensis"
      },
      {
        "id": "cheetah",
        "common": "Cheetah",
        "scientific": "Acinonyx jubatus"
      },
      {
        "id": "puma",
        "common": "Puma",
        "scientific": "Puma concolor"
      }
    ],
    "answer": [
      [
        [
          "hard-giant-panda",
          "mammal-bear"
        ],
        [
          "mammal-harbor-seal",
          [
            "hard-red-panda",
            [
              "hard-raccoon",
              "mammal-sea-otter"
            ]
          ]
        ]
      ],
      [
        [
          "mammal-striped",
          "mammal-spotted"
        ],
        [
          "lynx",
          [
            "cheetah",
            "puma"
          ]
        ]
      ]
    ],
    "explanation": "Similar faces and hunting styles conceal several different relationships. The giant panda is a bear; the red panda is a musteloid, with the raccoon and sea otter closer to each other in this sample. The seal joins musteloids before bears. Hyenas are feliforms rather than dog relatives, and the cheetah pairs with the puma rather than the lynx. Each branch must be resolved beyond the initial feliform–caniform split.",
    "source": {
      "label": "Eizirik et al. (2010), nuclear carnivoran phylogeny, figure 2",
      "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC7034395/"
    },
    "sources": [
      {
        "label": "Johnson et al. (2006), relationships among living cats, figure 1",
        "url": "https://pubmed.ncbi.nlm.nih.gov/16400146/"
      }
    ]
  }
];
