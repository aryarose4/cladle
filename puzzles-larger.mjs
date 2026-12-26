// Curated expanded rosters; original IDs and induced relationships are preserved.
export const largerReplacements = new Map([
  [
    "whales-and-kin",
    {
      "id": "whales-and-kin",
      "title": "Whales and their relatives",
      "species": [
        {
          "id": "orca",
          "common": "Orca",
          "scientific": "Orcinus orca"
        },
        {
          "id": "cattle",
          "common": "Domestic cattle",
          "scientific": "Bos taurus"
        },
        {
          "id": "dolphin",
          "common": "Common bottlenose dolphin",
          "scientific": "Tursiops truncatus"
        },
        {
          "id": "hippo",
          "common": "Pygmy hippopotamus",
          "scientific": "Choeropsis liberiensis"
        },
        {
          "id": "blue-whale",
          "common": "Blue whale",
          "scientific": "Balaenoptera musculus"
        },
        {
          "id": "mammal-humpback",
          "common": "Humpback whale",
          "scientific": "Megaptera novaeangliae"
        },
        {
          "id": "mammal-sheep",
          "common": "Domestic sheep",
          "scientific": "Ovis aries"
        },
        {
          "id": "mammal-goat",
          "common": "Domestic goat",
          "scientific": "Capra hircus"
        },
        {
          "id": "mammal-horse",
          "common": "Domestic horse",
          "scientific": "Equus caballus"
        }
      ],
      "answer": [
        "mammal-horse",
        [
          [
            "cattle",
            [
              "mammal-sheep",
              "mammal-goat"
            ]
          ],
          [
            "hippo",
            [
              [
                "orca",
                "dolphin"
              ],
              [
                "blue-whale",
                "mammal-humpback"
              ]
            ]
          ]
        ]
      ],
      "explanation": "Cattle, sheep, and goats form the sampled branch of Bovidae, with sheep and goats sharing a more recent common ancestor. Ruminants and the hippo–cetacean clade share a more recent ancestor with each other than with horses. Hippos are the closest living relatives of cetaceans. Orcas and bottlenose dolphins are oceanic dolphins, while blue and humpback whales are baleen whales.",
      "source": {
        "label": "McGowen et al. (2020), cetacean phylogeny",
        "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC7164366/"
      },
      "sources": [
        {
          "label": "Foley et al. (2023), placental mammal species tree, figure 1",
          "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC10233747/"
        },
        {
          "label": "Price et al. (2005), phylogeny of Cetartiodactyla",
          "url": "https://pubmed.ncbi.nlm.nih.gov/16094808/"
        },
        {
          "label": "Bibi (2013), mitochondrial phylogeny of Bovidae",
          "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC3751017/"
        }
      ]
    }
  ],
  [
    "garden-crops",
    {
      "id": "garden-crops",
      "title": "Food crops",
      "species": [
        {
          "id": "tomato",
          "common": "Tomato",
          "scientific": "Solanum lycopersicum"
        },
        {
          "id": "rice",
          "common": "Asian rice",
          "scientific": "Oryza sativa"
        },
        {
          "id": "cabbage",
          "common": "Cabbage",
          "scientific": "Brassica oleracea"
        },
        {
          "id": "corn",
          "common": "Maize",
          "scientific": "Zea mays"
        },
        {
          "id": "narrow-barley",
          "common": "Barley",
          "scientific": "Hordeum vulgare"
        },
        {
          "id": "potato",
          "common": "Potato",
          "scientific": "Solanum tuberosum"
        },
        {
          "id": "narrow-sorghum",
          "common": "Sorghum",
          "scientific": "Sorghum bicolor"
        },
        {
          "id": "narrow-wheat",
          "common": "Bread wheat",
          "scientific": "Triticum aestivum"
        },
        {
          "id": "sn-oat",
          "common": "Common oat",
          "scientific": "Avena sativa"
        }
      ],
      "answer": [
        [
          [
            "corn",
            "narrow-sorghum"
          ],
          [
            "rice",
            [
              "sn-oat",
              [
                "narrow-barley",
                "narrow-wheat"
              ]
            ]
          ]
        ],
        [
          "cabbage",
          [
            "tomato",
            "potato"
          ]
        ]
      ],
      "explanation": "The grain crops form one grass branch. Wheat pairs with barley, while maize pairs with sorghum. The tomato and potato share the genus Solanum, making them closer to each other than either is to cabbage.",
      "source": {
        "label": "Angiosperm Phylogeny Group (2016), flowering plant relationships",
        "url": "https://repository.naturalis.nl/pub/801236/APG-IV-A.pdf#page=4"
      },
      "sources": [
        {
          "label": "Grass Phylogeny Working Group III (2025), grass phylogeny",
          "url": "https://doi.org/10.1111/nph.20263"
        },
        {
          "label": "Tang et al. (2022), potato and tomato relatives",
          "url": "https://www.nature.com/articles/s41586-022-04822-x"
        },
        {
          "label": "Peng et al. (2022), oat genome and cereal relationships",
          "url": "https://www.nature.com/articles/s41588-022-01127-7"
        },
        {
          "label": "Messeder et al. (2024), nuclear phylogeny of Solanum",
          "url": "https://nph.onlinelibrary.wiley.com/doi/full/10.1111/nph.19849"
        },
        {
          "label": "Zhang et al. (2025), hybrid origin of the potato lineage",
          "url": "https://doi.org/10.1016/j.cell.2025.06.034"
        }
      ]
    }
  ],
  [
    "wide-seed-packaging",
    {
      "id": "wide-seed-packaging",
      "broad": true,
      "title": "Spores, cones, and fruits",
      "species": [
        {
          "id": "wide-pine",
          "common": "Scots pine",
          "scientific": "Pinus sylvestris"
        },
        {
          "id": "tomato",
          "common": "Tomato",
          "scientific": "Solanum lycopersicum"
        },
        {
          "id": "bracken",
          "common": "Common bracken",
          "scientific": "Pteridium aquilinum"
        },
        {
          "id": "ginkgo",
          "common": "Ginkgo",
          "scientific": "Ginkgo biloba"
        },
        {
          "id": "corn",
          "common": "Maize",
          "scientific": "Zea mays"
        },
        {
          "id": "rice",
          "common": "Asian rice",
          "scientific": "Oryza sativa"
        },
        {
          "id": "liverwort",
          "common": "Common liverwort",
          "scientific": "Marchantia polymorpha"
        },
        {
          "id": "narrow-pepper",
          "common": "Bell pepper",
          "scientific": "Capsicum annuum"
        },
        {
          "id": "narrow-sorghum",
          "common": "Sorghum",
          "scientific": "Sorghum bicolor"
        }
      ],
      "answer": [
        "liverwort",
        [
          "bracken",
          [
            [
              "wide-pine",
              "ginkgo"
            ],
            [
              [
                [
                  "corn",
                  "narrow-sorghum"
                ],
                "rice"
              ],
              [
                "narrow-pepper",
                "tomato"
              ]
            ]
          ]
        ]
      ],
      "explanation": "Liverwort and bracken both reproduce by spores. Bracken shares the vascular plant branch with all the seed plants. Pine and ginkgo are gymnosperms. Pine produces woody cones, and ginkgo produces seeds with a fleshy outer coat. The flowering plants enclose their seeds in fruits. Tomato and pepper are nightshades. Maize, sorghum, and rice are grasses.",
      "source": {
        "label": "Ran et al. (2018), seed plant phylogeny",
        "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC6030518/"
      },
      "sources": [
        {
          "label": "One Thousand Plant Transcriptomes Initiative (2019), green plant phylogeny",
          "url": "https://www.nature.com/articles/s41586-019-1693-2"
        },
        {
          "label": "APG IV (2016), flowering plant relationships",
          "url": "https://repository.naturalis.nl/pub/801236/APG-IV-A.pdf#page=4"
        },
        {
          "label": "Grass Phylogeny Working Group III (2025), grass phylogeny",
          "url": "https://doi.org/10.1111/nph.20263"
        },
        {
          "label": "Deanna et al. (2026), nightshade family phylogeny",
          "url": "https://onlinelibrary.wiley.com/doi/full/10.1002/tax.70129"
        }
      ]
    }
  ],
  [
    "narrow-bird-branches",
    {
      "id": "narrow-bird-branches",
      "title": "Ostriches, fowl, and landbirds",
      "species": [
        {
          "id": "narrow-mallard",
          "common": "Mallard",
          "scientific": "Anas platyrhynchos"
        },
        {
          "id": "finch",
          "common": "Zebra finch",
          "scientific": "Taeniopygia guttata"
        },
        {
          "id": "narrow-ostrich",
          "common": "Common ostrich",
          "scientific": "Struthio camelus"
        },
        {
          "id": "narrow-turkey",
          "common": "Wild turkey",
          "scientific": "Meleagris gallopavo"
        },
        {
          "id": "narrow-peregrine",
          "common": "Peregrine falcon",
          "scientific": "Falco peregrinus"
        },
        {
          "id": "junglefowl",
          "common": "Red junglefowl",
          "scientific": "Gallus gallus"
        },
        {
          "id": "wide-wood-duck",
          "common": "Wood duck",
          "scientific": "Aix sponsa"
        },
        {
          "id": "narrow-chickadee",
          "common": "Black-capped chickadee",
          "scientific": "Poecile atricapillus"
        },
        {
          "id": "narrow-budgerigar",
          "common": "Budgerigar",
          "scientific": "Melopsittacus undulatus"
        }
      ],
      "answer": [
        "narrow-ostrich",
        [
          [
            [
              "junglefowl",
              "narrow-turkey"
            ],
            [
              "narrow-mallard",
              "wide-wood-duck"
            ]
          ],
          [
            "narrow-peregrine",
            [
              "narrow-budgerigar",
              [
                "finch",
                "narrow-chickadee"
              ]
            ]
          ]
        ]
      ],
      "explanation": "The ostrich branches off first. The two ducks join the turkey and junglefowl on one side of the remaining tree. On the other, the budgerigar is closer to the two songbirds than to the falcon.",
      "source": {
        "label": "Stiller et al. (2024), bird family phylogeny, figure 1",
        "url": "https://www.nature.com/articles/s41586-024-07323-1#Fig1"
      },
      "sources": [
        {
          "label": "Sun et al. (2017), waterfowl phylogeny",
          "url": "https://doi.org/10.1371/journal.pone.0184529"
        }
      ]
    }
  ],
  [
    "narrow-falcons-and-parrots",
    {
      "id": "narrow-falcons-and-parrots",
      "title": "Falcons, hawks, and parrots",
      "species": [
        {
          "id": "narrow-peregrine",
          "common": "Peregrine falcon",
          "scientific": "Falco peregrinus"
        },
        {
          "id": "narrow-mallard",
          "common": "Mallard",
          "scientific": "Anas platyrhynchos"
        },
        {
          "id": "narrow-budgerigar",
          "common": "Budgerigar",
          "scientific": "Melopsittacus undulatus"
        },
        {
          "id": "narrow-chickadee",
          "common": "Black-capped chickadee",
          "scientific": "Poecile atricapillus"
        },
        {
          "id": "narrow-eagle",
          "common": "Bald eagle",
          "scientific": "Haliaeetus leucocephalus"
        },
        {
          "id": "narrow-hawk",
          "common": "Red-tailed hawk",
          "scientific": "Buteo jamaicensis"
        },
        {
          "id": "wide-wood-duck",
          "common": "Wood duck",
          "scientific": "Aix sponsa"
        },
        {
          "id": "finch",
          "common": "Zebra finch",
          "scientific": "Taeniopygia guttata"
        },
        {
          "id": "xb-black-swan",
          "common": "Black swan",
          "scientific": "Cygnus atratus"
        }
      ],
      "answer": [
        [
          [
            "narrow-mallard",
            "wide-wood-duck"
          ],
          "xb-black-swan"
        ],
        [
          [
            "narrow-eagle",
            "narrow-hawk"
          ],
          [
            "narrow-peregrine",
            [
              "narrow-budgerigar",
              [
                "finch",
                "narrow-chickadee"
              ]
            ]
          ]
        ]
      ],
      "explanation": "The falcon shares a more recent ancestor with parrots and songbirds than with the hawk and eagle. The two ducks and black swan together form the waterfowl branch outside that group.",
      "source": {
        "label": "Stiller et al. (2024), bird family phylogeny, figure 1",
        "url": "https://www.nature.com/articles/s41586-024-07323-1#Fig1"
      },
      "sources": [
        {
          "label": "Wang et al. (2026), waterfowl genome phylogeny",
          "url": "https://doi.org/10.1093/molbev/msag018"
        },
        {
          "label": "Sun et al. (2017), waterfowl phylogeny",
          "url": "https://doi.org/10.1371/journal.pone.0184529"
        }
      ]
    }
  ],
  [
    "narrow-crocodilians",
    {
      "id": "narrow-crocodilians",
      "title": "Alligators, crocodiles, and gharials",
      "species": [
        {
          "id": "narrow-gharial",
          "common": "Gharial",
          "scientific": "Gavialis gangeticus"
        },
        {
          "id": "narrow-chinese-alligator",
          "common": "Chinese alligator",
          "scientific": "Alligator sinensis"
        },
        {
          "id": "narrow-crocodile",
          "common": "Saltwater crocodile",
          "scientific": "Crocodylus porosus"
        },
        {
          "id": "narrow-caiman",
          "common": "Spectacled caiman",
          "scientific": "Caiman crocodilus"
        },
        {
          "id": "narrow-tomistoma",
          "common": "False gharial",
          "scientific": "Tomistoma schlegelii"
        },
        {
          "id": "narrow-ostrich",
          "common": "Common ostrich",
          "scientific": "Struthio camelus"
        },
        {
          "id": "hard-dwarf-caiman",
          "common": "Cuvier’s dwarf caiman",
          "scientific": "Paleosuchus palpebrosus"
        },
        {
          "id": "alligator",
          "common": "American alligator",
          "scientific": "Alligator mississippiensis"
        },
        {
          "id": "turtle",
          "common": "Painted turtle",
          "scientific": "Chrysemys picta"
        }
      ],
      "answer": [
        "turtle",
        [
          [
            [
              [
                "narrow-caiman",
                "hard-dwarf-caiman"
              ],
              [
                "alligator",
                "narrow-chinese-alligator"
              ]
            ],
            [
              "narrow-crocodile",
              [
                "narrow-gharial",
                "narrow-tomistoma"
              ]
            ]
          ],
          "narrow-ostrich"
        ]
      ],
      "explanation": "The ostrich is closer to every crocodilian here than the turtle is. The alligators and caimans form one branch. On the other, the two gharials pair up before joining the saltwater crocodile.",
      "source": {
        "label": "Pan et al. (2021), mitogenome phylogeny of living crocodilians",
        "url": "https://academic.oup.com/zoolinnean/article-abstract/191/4/1075/5868621"
      },
      "sources": [
        {
          "label": "Crawford et al. (2012), turtles and archosaurs",
          "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC3440978/"
        },
        {
          "label": "Rio and Mannion (2021), gharial relationships",
          "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC8428266/"
        }
      ]
    }
  ],
  [
    "narrow-nightshade-crops",
    {
      "id": "narrow-nightshade-crops",
      "title": "Nightshade crops",
      "species": [
        {
          "id": "narrow-pepper",
          "common": "Bell pepper",
          "scientific": "Capsicum annuum"
        },
        {
          "id": "potato",
          "common": "Potato",
          "scientific": "Solanum tuberosum"
        },
        {
          "id": "cabbage",
          "common": "Cabbage",
          "scientific": "Brassica oleracea"
        },
        {
          "id": "narrow-eggplant",
          "common": "Eggplant",
          "scientific": "Solanum melongena"
        },
        {
          "id": "tomato",
          "common": "Tomato",
          "scientific": "Solanum lycopersicum"
        },
        {
          "id": "sn-tobacco",
          "common": "Cultivated tobacco",
          "scientific": "Nicotiana tabacum"
        },
        {
          "id": "bracken",
          "common": "Common bracken",
          "scientific": "Pteridium aquilinum"
        },
        {
          "id": "wide-pine",
          "common": "Scots pine",
          "scientific": "Pinus sylvestris"
        },
        {
          "id": "ginkgo",
          "common": "Ginkgo",
          "scientific": "Ginkgo biloba"
        }
      ],
      "answer": [
        "bracken",
        [
          [
            "wide-pine",
            "ginkgo"
          ],
          [
            "cabbage",
            [
              "sn-tobacco",
              [
                "narrow-pepper",
                [
                  "narrow-eggplant",
                  [
                    "tomato",
                    "potato"
                  ]
                ]
              ]
            ]
          ]
        ]
      ],
      "explanation": "Bracken branches off before the seed plants. Pine and ginkgo form the gymnosperm pair. Among the flowering plants, cabbage splits from the nightshades first. Tomato and potato are closest in this sampled tree, though potato also carries ancestry from another wild Solanum lineage.",
      "source": {
        "label": "Deanna et al. (2026), phylogeny of the nightshade family",
        "url": "https://onlinelibrary.wiley.com/doi/full/10.1002/tax.70129"
      },
      "sources": [
        {
          "label": "One Thousand Plant Transcriptomes Initiative (2019), green plant phylogeny",
          "url": "https://www.nature.com/articles/s41586-019-1693-2"
        },
        {
          "label": "Ran et al. (2018), seed plant phylogeny",
          "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC6030518/"
        },
        {
          "label": "APG IV (2016), flowering plant relationships",
          "url": "https://repository.naturalis.nl/pub/801236/APG-IV-A.pdf#page=4"
        },
        {
          "label": "Tang et al. (2022), potato and tomato relatives",
          "url": "https://www.nature.com/articles/s41586-022-04822-x"
        },
        {
          "label": "Messeder et al. (2024), nuclear phylogeny of Solanum",
          "url": "https://nph.onlinelibrary.wiley.com/doi/full/10.1111/nph.19849"
        },
        {
          "label": "Zhang et al. (2025), hybrid origin of the potato lineage",
          "url": "https://doi.org/10.1016/j.cell.2025.06.034"
        }
      ]
    }
  ],
  [
    "mammal-odd-and-even",
    {
      "id": "mammal-odd-and-even",
      "title": "Zebras, rhinos, and even-toed relatives",
      "species": [
        {
          "id": "hippo",
          "common": "Pygmy hippopotamus",
          "scientific": "Choeropsis liberiensis"
        },
        {
          "id": "mammal-zebra",
          "common": "Plains zebra",
          "scientific": "Equus quagga"
        },
        {
          "id": "mammal-humpback",
          "common": "Humpback whale",
          "scientific": "Megaptera novaeangliae"
        },
        {
          "id": "mammal-goat",
          "common": "Domestic goat",
          "scientific": "Capra hircus"
        },
        {
          "id": "mammal-rhino",
          "common": "White rhinoceros",
          "scientific": "Ceratotherium simum"
        },
        {
          "id": "mammal-sheep",
          "common": "Domestic sheep",
          "scientific": "Ovis aries"
        },
        {
          "id": "mammal-horse",
          "common": "Domestic horse",
          "scientific": "Equus caballus"
        },
        {
          "id": "wide-tapir",
          "common": "South American tapir",
          "scientific": "Tapirus terrestris"
        },
        {
          "id": "blue-whale",
          "common": "Blue whale",
          "scientific": "Balaenoptera musculus"
        }
      ],
      "answer": [
        [
          [
            "mammal-horse",
            "mammal-zebra"
          ],
          [
            "wide-tapir",
            "mammal-rhino"
          ]
        ],
        [
          [
            "mammal-sheep",
            "mammal-goat"
          ],
          [
            "hippo",
            [
              "blue-whale",
              "mammal-humpback"
            ]
          ]
        ]
      ],
      "explanation": "Horse and zebra pair up beside tapir and rhino among odd-toed mammals. The two whales belong to the even-toed branch. Their closest relative here is the hippo, with sheep and goat farther out.",
      "source": {
        "label": "Christmas et al. (2023), placental mammal phylogeny, figure 1B",
        "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC10250106/"
      },
      "sources": [
        {
          "label": "Foley et al. (2023), placental mammal species tree, figure 1",
          "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC10233747/"
        },
        {
          "label": "Price et al. (2005), phylogeny of Cetartiodactyla",
          "url": "https://pubmed.ncbi.nlm.nih.gov/16094808/"
        },
        {
          "label": "Bibi (2013), mitochondrial phylogeny of Bovidae",
          "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC3751017/"
        },
        {
          "label": "McGowen et al. (2020), cetacean phylogeny",
          "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC7164366/"
        },
        {
          "label": "Steiner and Ryder (2011), phylogeny of odd-toed ungulates",
          "url": "https://academic.oup.com/zoolinnean/article/163/4/1289/2626600"
        }
      ]
    }
  ],
  [
    "mammal-small-cat-lineages",
    {
      "id": "mammal-small-cat-lineages",
      "title": "Hyenas, cheetahs, foxes, and bears",
      "species": [
        {
          "id": "mammal-striped",
          "common": "Striped hyena",
          "scientific": "Hyaena hyaena"
        },
        {
          "id": "mammal-bear",
          "common": "Brown bear",
          "scientific": "Ursus arctos"
        },
        {
          "id": "cheetah",
          "common": "Cheetah",
          "scientific": "Acinonyx jubatus"
        },
        {
          "id": "mammal-fox",
          "common": "Red fox",
          "scientific": "Vulpes vulpes"
        },
        {
          "id": "mammal-spotted",
          "common": "Spotted hyena",
          "scientific": "Crocuta crocuta"
        },
        {
          "id": "mammal-gray-wolf",
          "common": "Gray wolf",
          "scientific": "Canis lupus"
        },
        {
          "id": "puma",
          "common": "Puma",
          "scientific": "Puma concolor"
        },
        {
          "id": "hard-giant-panda",
          "common": "Giant panda",
          "scientific": "Ailuropoda melanoleuca"
        },
        {
          "id": "lynx",
          "common": "Canada lynx",
          "scientific": "Lynx canadensis"
        }
      ],
      "answer": [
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
        ],
        [
          [
            "mammal-fox",
            "mammal-gray-wolf"
          ],
          [
            "hard-giant-panda",
            "mammal-bear"
          ]
        ]
      ],
      "explanation": "The cheetah is closer to the puma than to the lynx. The hyenas join these cats on the feliform branch. The other side contains two bear relatives, the giant panda and brown bear, alongside the fox and wolf.",
      "source": {
        "label": "Eizirik et al. (2010), carnivoran phylogeny",
        "url": "https://doi.org/10.1016/j.ympev.2010.01.033"
      },
      "sources": [
        {
          "label": "Eizirik et al. (2010), nuclear carnivoran phylogeny, figure 2",
          "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC7034395/"
        },
        {
          "label": "Johnson et al. (2006), living cat lineages, figure 1",
          "url": "https://pubmed.ncbi.nlm.nih.gov/16400146/"
        },
        {
          "label": "Lindblad-Toh et al. (2005), canid phylogeny, figure 10",
          "url": "https://www.nature.com/articles/nature04338"
        },
        {
          "label": "Chromosome-scale genomes (2025), nuclear bear species tree, figure 1",
          "url": "https://doi.org/10.1093/gbe/evaf188"
        }
      ]
    }
  ],
  [
    "exp-farmyard",
    {
      "id": "exp-farmyard",
      "title": "The farmyard family tree",
      "species": [
        {
          "id": "narrow-mallard",
          "common": "Mallard",
          "scientific": "Anas platyrhynchos"
        },
        {
          "id": "junglefowl",
          "common": "Red junglefowl",
          "scientific": "Gallus gallus"
        },
        {
          "id": "narrow-turkey",
          "common": "Wild turkey",
          "scientific": "Meleagris gallopavo"
        },
        {
          "id": "mammal-horse",
          "common": "Domestic horse",
          "scientific": "Equus caballus"
        },
        {
          "id": "cattle",
          "common": "Domestic cattle",
          "scientific": "Bos taurus"
        },
        {
          "id": "mammal-goat",
          "common": "Domestic goat",
          "scientific": "Capra hircus"
        },
        {
          "id": "wide-wood-duck",
          "common": "Wood duck",
          "scientific": "Aix sponsa"
        },
        {
          "id": "mammal-zebra",
          "common": "Plains zebra",
          "scientific": "Equus quagga"
        },
        {
          "id": "mammal-sheep",
          "common": "Domestic sheep",
          "scientific": "Ovis aries"
        }
      ],
      "answer": [
        [
          [
            "junglefowl",
            "narrow-turkey"
          ],
          [
            "narrow-mallard",
            "wide-wood-duck"
          ]
        ],
        [
          [
            "mammal-horse",
            "mammal-zebra"
          ],
          [
            [
              "mammal-sheep",
              "mammal-goat"
            ],
            "cattle"
          ]
        ]
      ],
      "explanation": "Junglefowl and turkey pair up opposite the two ducks. Among the mammals, sheep and goat are closer to each other than to cattle. All three bovids share a branch opposite horse and zebra.",
      "source": {
        "label": "Christmas et al. (2023), placental mammal phylogeny, figure 1B",
        "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC10250106/"
      },
      "sources": [
        {
          "label": "Crawford et al. (2012), turtles and archosaurs",
          "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC3440978/"
        },
        {
          "label": "Foley et al. (2023), placental mammal species tree, figure 1",
          "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC10233747/"
        },
        {
          "label": "Bibi (2013), mitochondrial phylogeny of Bovidae",
          "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC3751017/"
        },
        {
          "label": "Stiller et al. (2024), bird family phylogeny, figure 1",
          "url": "https://www.nature.com/articles/s41586-024-07323-1#Fig1"
        },
        {
          "label": "Sun et al. (2017), waterfowl phylogeny",
          "url": "https://doi.org/10.1371/journal.pone.0184529"
        }
      ]
    }
  ],
  [
    "exp-predator-faces",
    {
      "id": "exp-predator-faces",
      "title": "Cats, hyenas, and dog-like carnivorans",
      "species": [
        {
          "id": "lion",
          "common": "Lion",
          "scientific": "Panthera leo"
        },
        {
          "id": "mammal-spotted",
          "common": "Spotted hyena",
          "scientific": "Crocuta crocuta"
        },
        {
          "id": "tiger",
          "common": "Tiger",
          "scientific": "Panthera tigris"
        },
        {
          "id": "mammal-gray-wolf",
          "common": "Gray wolf",
          "scientific": "Canis lupus"
        },
        {
          "id": "mammal-harbor-seal",
          "common": "Harbor seal",
          "scientific": "Phoca vitulina"
        },
        {
          "id": "mammal-fox",
          "common": "Red fox",
          "scientific": "Vulpes vulpes"
        },
        {
          "id": "mammal-striped",
          "common": "Striped hyena",
          "scientific": "Hyaena hyaena"
        },
        {
          "id": "leopard",
          "common": "Leopard",
          "scientific": "Panthera pardus"
        },
        {
          "id": "hard-red-panda",
          "common": "Red panda",
          "scientific": "Ailurus fulgens"
        }
      ],
      "answer": [
        [
          [
            "mammal-striped",
            "mammal-spotted"
          ],
          [
            "tiger",
            [
              "lion",
              "leopard"
            ]
          ]
        ],
        [
          [
            "mammal-fox",
            "mammal-gray-wolf"
          ],
          [
            "mammal-harbor-seal",
            "hard-red-panda"
          ]
        ]
      ],
      "explanation": "Hyenas are closer to the cats here than to the wolf or fox. The red panda and harbor seal form the other pair on the dog side of the tree.",
      "source": {
        "label": "Eizirik et al. (2010), carnivoran phylogeny",
        "url": "https://doi.org/10.1016/j.ympev.2010.01.033"
      },
      "sources": [
        {
          "label": "Eizirik et al. (2010), nuclear carnivoran phylogeny, figure 2",
          "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC7034395/"
        },
        {
          "label": "Figueiró et al. (2017), Panthera species tree, figure 1A",
          "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC5517113/"
        },
        {
          "label": "Lindblad-Toh et al. (2005), canid phylogeny, figure 10",
          "url": "https://www.nature.com/articles/nature04338"
        }
      ]
    }
  ],
  [
    "exp-horse-hooves",
    {
      "id": "exp-horse-hooves",
      "title": "Horse, zebra, and other hoofed mammals",
      "species": [
        {
          "id": "mammal-horse",
          "common": "Domestic horse",
          "scientific": "Equus caballus"
        },
        {
          "id": "cattle",
          "common": "Domestic cattle",
          "scientific": "Bos taurus"
        },
        {
          "id": "mammal-rhino",
          "common": "White rhinoceros",
          "scientific": "Ceratotherium simum"
        },
        {
          "id": "mammal-sheep",
          "common": "Domestic sheep",
          "scientific": "Ovis aries"
        },
        {
          "id": "mammal-zebra",
          "common": "Plains zebra",
          "scientific": "Equus quagga"
        },
        {
          "id": "mammal-goat",
          "common": "Domestic goat",
          "scientific": "Capra hircus"
        },
        {
          "id": "wide-tapir",
          "common": "South American tapir",
          "scientific": "Tapirus terrestris"
        },
        {
          "id": "hippo",
          "common": "Pygmy hippopotamus",
          "scientific": "Choeropsis liberiensis"
        },
        {
          "id": "orca",
          "common": "Orca",
          "scientific": "Orcinus orca"
        }
      ],
      "answer": [
        [
          [
            "mammal-horse",
            "mammal-zebra"
          ],
          [
            "wide-tapir",
            "mammal-rhino"
          ]
        ],
        [
          [
            "cattle",
            [
              "mammal-sheep",
              "mammal-goat"
            ]
          ],
          [
            "hippo",
            "orca"
          ]
        ]
      ],
      "explanation": "Horses and zebras belong to the same genus, Equus. Tapirs and rhinoceroses form the other sampled branch of odd-toed ungulates. Cattle, sheep, and goats are bovids; hippos and orcas share a more recent ancestor with each other than with those ruminants.",
      "source": {
        "label": "Christmas et al. (2023), placental mammal phylogeny, figure 1B",
        "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC10250106/"
      },
      "sources": [
        {
          "label": "Foley et al. (2023), placental mammal species tree, figure 1",
          "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC10233747/"
        },
        {
          "label": "Price et al. (2005), phylogeny of Cetartiodactyla",
          "url": "https://pubmed.ncbi.nlm.nih.gov/16094808/"
        },
        {
          "label": "Bibi (2013), mitochondrial phylogeny of Bovidae",
          "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC3751017/"
        },
        {
          "label": "McGowen et al. (2020), cetacean phylogeny",
          "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC7164366/"
        },
        {
          "label": "Steiner and Ryder (2011), phylogeny of odd-toed ungulates",
          "url": "https://academic.oup.com/zoolinnean/article/163/4/1289/2626600"
        }
      ]
    }
  ],
  [
    "exp-tree-climbers",
    {
      "id": "exp-tree-climbers",
      "title": "Tree-climbing mammals and their relatives",
      "species": [
        {
          "id": "human",
          "common": "Human",
          "scientific": "Homo sapiens"
        },
        {
          "id": "sugar-glider",
          "common": "Sugar glider",
          "scientific": "Petaurus breviceps"
        },
        {
          "id": "orangutan",
          "common": "Bornean orangutan",
          "scientific": "Pongo pygmaeus"
        },
        {
          "id": "koala",
          "common": "Koala",
          "scientific": "Phascolarctos cinereus"
        },
        {
          "id": "mammal-echidna",
          "common": "Short-beaked echidna",
          "scientific": "Tachyglossus aculeatus"
        },
        {
          "id": "flying-squirrel",
          "common": "Southern flying squirrel",
          "scientific": "Glaucomys volans"
        },
        {
          "id": "chimpanzee",
          "common": "Chimpanzee",
          "scientific": "Pan troglodytes"
        },
        {
          "id": "mammal-platypus",
          "common": "Platypus",
          "scientific": "Ornithorhynchus anatinus"
        },
        {
          "id": "ss-sumatran-orangutan",
          "common": "Sumatran orangutan",
          "scientific": "Pongo abelii"
        }
      ],
      "answer": [
        [
          "mammal-echidna",
          "mammal-platypus"
        ],
        [
          [
            "koala",
            "sugar-glider"
          ],
          [
            "flying-squirrel",
            [
              [
                "orangutan",
                "ss-sumatran-orangutan"
              ],
              [
                "human",
                "chimpanzee"
              ]
            ]
          ]
        ]
      ],
      "explanation": "Koalas and sugar gliders are marsupials. The flying squirrel belongs with the primates on a separate branch. The echidna and platypus are egg-laying monotremes, while the two orangutans are closely related great apes.",
      "source": {
        "label": "Zhou et al. (2021), platypus and echidna genomes, figure 1A",
        "url": "https://www.nature.com/articles/s41586-020-03039-0"
      },
      "sources": [
        {
          "label": "Meredith et al. (2009), diprotodontian relationships",
          "url": "https://pubmed.ncbi.nlm.nih.gov/19249373/"
        },
        {
          "label": "Foley et al. (2023), placental mammal species tree, figure 1",
          "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC10233747/"
        },
        {
          "label": "Yoo et al. (2025), complete ape genomes",
          "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC12058530/"
        }
      ]
    }
  ],
  [
    "exp-woodland-vertebrates",
    {
      "id": "exp-woodland-vertebrates",
      "title": "Birds and mammals of North American woods",
      "species": [
        {
          "id": "narrow-chickadee",
          "common": "Black-capped chickadee",
          "scientific": "Poecile atricapillus"
        },
        {
          "id": "narrow-hawk",
          "common": "Red-tailed hawk",
          "scientific": "Buteo jamaicensis"
        },
        {
          "id": "narrow-eagle",
          "common": "Bald eagle",
          "scientific": "Haliaeetus leucocephalus"
        },
        {
          "id": "mammal-gray-wolf",
          "common": "Gray wolf",
          "scientific": "Canis lupus"
        },
        {
          "id": "wide-wood-duck",
          "common": "Wood duck",
          "scientific": "Aix sponsa"
        },
        {
          "id": "mammal-bear",
          "common": "Brown bear",
          "scientific": "Ursus arctos"
        },
        {
          "id": "lynx",
          "common": "Canada lynx",
          "scientific": "Lynx canadensis"
        },
        {
          "id": "narrow-mallard",
          "common": "Mallard",
          "scientific": "Anas platyrhynchos"
        },
        {
          "id": "finch",
          "common": "Zebra finch",
          "scientific": "Taeniopygia guttata"
        }
      ],
      "answer": [
        [
          [
            "narrow-mallard",
            "wide-wood-duck"
          ],
          [
            [
              "narrow-eagle",
              "narrow-hawk"
            ],
            [
              "finch",
              "narrow-chickadee"
            ]
          ]
        ],
        [
          "lynx",
          [
            "mammal-gray-wolf",
            "mammal-bear"
          ]
        ]
      ],
      "explanation": "The hawk and eagle form one pair, and the chickadee and finch form another. Both pairs are more closely related to one another than to the ducks. Among the mammals, the bear joins the wolf before the lynx.",
      "source": {
        "label": "Stiller et al. (2024), bird family phylogeny, figure 1",
        "url": "https://www.nature.com/articles/s41586-024-07323-1#Fig1"
      },
      "sources": [
        {
          "label": "Crawford et al. (2012), turtles and archosaurs",
          "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC3440978/"
        },
        {
          "label": "Eizirik et al. (2010), nuclear carnivoran phylogeny, figure 2",
          "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC7034395/"
        },
        {
          "label": "Sun et al. (2017), waterfowl phylogeny",
          "url": "https://doi.org/10.1371/journal.pone.0184529"
        }
      ]
    }
  ],
  [
    "exp-wild-geese",
    {
      "id": "exp-wild-geese",
      "title": "Water birds and their dry-land cousins",
      "species": [
        {
          "id": "narrow-turkey",
          "common": "Wild turkey",
          "scientific": "Meleagris gallopavo"
        },
        {
          "id": "xb-black-swan",
          "common": "Black swan",
          "scientific": "Cygnus atratus"
        },
        {
          "id": "xb-canada-goose",
          "common": "Canada goose",
          "scientific": "Branta canadensis"
        },
        {
          "id": "narrow-ostrich",
          "common": "Common ostrich",
          "scientific": "Struthio camelus"
        },
        {
          "id": "junglefowl",
          "common": "Red junglefowl",
          "scientific": "Gallus gallus"
        },
        {
          "id": "narrow-mallard",
          "common": "Mallard",
          "scientific": "Anas platyrhynchos"
        },
        {
          "id": "wide-wood-duck",
          "common": "Wood duck",
          "scientific": "Aix sponsa"
        },
        {
          "id": "xb-greylag",
          "common": "Greylag goose",
          "scientific": "Anser anser"
        },
        {
          "id": "narrow-eagle",
          "common": "Bald eagle",
          "scientific": "Haliaeetus leucocephalus"
        }
      ],
      "answer": [
        "narrow-ostrich",
        [
          [
            [
              "junglefowl",
              "narrow-turkey"
            ],
            [
              [
                "narrow-mallard",
                "wide-wood-duck"
              ],
              [
                "xb-black-swan",
                [
                  "xb-canada-goose",
                  "xb-greylag"
                ]
              ]
            ]
          ],
          "narrow-eagle"
        ]
      ],
      "explanation": "The two geese are closer to the black swan than to the ducks. The turkey and red junglefowl are the nearest relatives of the waterfowl here. The eagle branches off before those groups split.",
      "source": {
        "label": "Stiller et al. (2024), bird family phylogeny, figure 1",
        "url": "https://www.nature.com/articles/s41586-024-07323-1#Fig1"
      },
      "sources": [
        {
          "label": "Wang et al. (2026), waterfowl genome phylogeny",
          "url": "https://doi.org/10.1093/molbev/msag018"
        },
        {
          "label": "Sun et al. (2017), waterfowl phylogeny",
          "url": "https://doi.org/10.1371/journal.pone.0184529"
        }
      ]
    }
  ],
  [
    "exp-grocery-grains",
    {
      "id": "exp-grocery-grains",
      "title": "Breakfast grains and vegetables",
      "species": [
        {
          "id": "tomato",
          "common": "Tomato",
          "scientific": "Solanum lycopersicum"
        },
        {
          "id": "cabbage",
          "common": "Cabbage",
          "scientific": "Brassica oleracea"
        },
        {
          "id": "narrow-pepper",
          "common": "Bell pepper",
          "scientific": "Capsicum annuum"
        },
        {
          "id": "narrow-wheat",
          "common": "Bread wheat",
          "scientific": "Triticum aestivum"
        },
        {
          "id": "rice",
          "common": "Asian rice",
          "scientific": "Oryza sativa"
        },
        {
          "id": "corn",
          "common": "Maize",
          "scientific": "Zea mays"
        },
        {
          "id": "sn-oat",
          "common": "Common oat",
          "scientific": "Avena sativa"
        },
        {
          "id": "narrow-sorghum",
          "common": "Sorghum",
          "scientific": "Sorghum bicolor"
        },
        {
          "id": "narrow-barley",
          "common": "Barley",
          "scientific": "Hordeum vulgare"
        }
      ],
      "answer": [
        [
          [
            "corn",
            "narrow-sorghum"
          ],
          [
            "rice",
            [
              "sn-oat",
              [
                "narrow-barley",
                "narrow-wheat"
              ]
            ]
          ]
        ],
        [
          "cabbage",
          [
            "narrow-pepper",
            "tomato"
          ]
        ]
      ],
      "explanation": "Maize pairs with sorghum and wheat with barley. Oats are closer to wheat and barley than rice is. Outside the grasses, bell pepper and tomato share a more recent ancestor with each other than with cabbage.",
      "source": {
        "label": "Angiosperm Phylogeny Group (2016), flowering plant relationships",
        "url": "https://repository.naturalis.nl/pub/801236/APG-IV-A.pdf#page=4"
      },
      "sources": [
        {
          "label": "Grass Phylogeny Working Group III (2025), grass phylogeny",
          "url": "https://doi.org/10.1111/nph.20263"
        },
        {
          "label": "Deanna et al. (2026), nightshade family phylogeny",
          "url": "https://onlinelibrary.wiley.com/doi/full/10.1002/tax.70129"
        },
        {
          "label": "Peng et al. (2022), oat genome and cereal relationships",
          "url": "https://www.nature.com/articles/s41588-022-01127-7"
        }
      ]
    }
  ],
  [
    "exp-spores-seeds-pine",
    {
      "id": "exp-spores-seeds-pine",
      "title": "Spores, cones, and flowers",
      "species": [
        {
          "id": "bracken",
          "common": "Common bracken",
          "scientific": "Pteridium aquilinum"
        },
        {
          "id": "ginkgo",
          "common": "Ginkgo",
          "scientific": "Ginkgo biloba"
        },
        {
          "id": "cabbage",
          "common": "Cabbage",
          "scientific": "Brassica oleracea"
        },
        {
          "id": "wide-pine",
          "common": "Scots pine",
          "scientific": "Pinus sylvestris"
        },
        {
          "id": "corn",
          "common": "Maize",
          "scientific": "Zea mays"
        },
        {
          "id": "tomato",
          "common": "Tomato",
          "scientific": "Solanum lycopersicum"
        },
        {
          "id": "narrow-sorghum",
          "common": "Sorghum",
          "scientific": "Sorghum bicolor"
        },
        {
          "id": "potato",
          "common": "Potato",
          "scientific": "Solanum tuberosum"
        },
        {
          "id": "liverwort",
          "common": "Common liverwort",
          "scientific": "Marchantia polymorpha"
        }
      ],
      "answer": [
        "liverwort",
        [
          "bracken",
          [
            [
              "wide-pine",
              "ginkgo"
            ],
            [
              [
                "corn",
                "narrow-sorghum"
              ],
              [
                "cabbage",
                [
                  "tomato",
                  "potato"
                ]
              ]
            ]
          ]
        ]
      ],
      "explanation": "The liverwort branches off first, followed by the fern. Pine and ginkgo form the gymnosperm branch. Among flowering plants, tomato and potato share a closer ancestor with cabbage than with the two grasses.",
      "source": {
        "label": "One Thousand Plant Transcriptomes Initiative (2019), green plant phylogeny",
        "url": "https://www.nature.com/articles/s41586-019-1693-2"
      },
      "sources": [
        {
          "label": "Ran et al. (2018), seed plant phylogeny",
          "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC6030518/"
        },
        {
          "label": "APG IV (2016), flowering plant relationships",
          "url": "https://repository.naturalis.nl/pub/801236/APG-IV-A.pdf#page=4"
        },
        {
          "label": "Grass Phylogeny Working Group III (2025), grass phylogeny",
          "url": "https://doi.org/10.1111/nph.20263"
        },
        {
          "label": "Tang et al. (2022), potato and tomato relatives",
          "url": "https://www.nature.com/articles/s41586-022-04822-x"
        },
        {
          "label": "Messeder et al. (2024), nuclear phylogeny of Solanum",
          "url": "https://nph.onlinelibrary.wiley.com/doi/full/10.1111/nph.19849"
        },
        {
          "label": "Zhang et al. (2025), hybrid origin of the potato lineage",
          "url": "https://doi.org/10.1016/j.cell.2025.06.034"
        }
      ]
    }
  ],
  [
    "exp-long-snouts",
    {
      "id": "exp-long-snouts",
      "title": "Long snouts on different branches",
      "species": [
        {
          "id": "turtle",
          "common": "Painted turtle",
          "scientific": "Chrysemys picta"
        },
        {
          "id": "alligator",
          "common": "American alligator",
          "scientific": "Alligator mississippiensis"
        },
        {
          "id": "mammal-rhino",
          "common": "White rhinoceros",
          "scientific": "Ceratotherium simum"
        },
        {
          "id": "hippo",
          "common": "Pygmy hippopotamus",
          "scientific": "Choeropsis liberiensis"
        },
        {
          "id": "narrow-crocodile",
          "common": "Saltwater crocodile",
          "scientific": "Crocodylus porosus"
        },
        {
          "id": "dolphin",
          "common": "Common bottlenose dolphin",
          "scientific": "Tursiops truncatus"
        },
        {
          "id": "narrow-chinese-alligator",
          "common": "Chinese alligator",
          "scientific": "Alligator sinensis"
        },
        {
          "id": "wide-tapir",
          "common": "South American tapir",
          "scientific": "Tapirus terrestris"
        },
        {
          "id": "orca",
          "common": "Orca",
          "scientific": "Orcinus orca"
        }
      ],
      "answer": [
        [
          "turtle",
          [
            [
              "alligator",
              "narrow-chinese-alligator"
            ],
            "narrow-crocodile"
          ]
        ],
        [
          [
            "wide-tapir",
            "mammal-rhino"
          ],
          [
            "hippo",
            [
              "orca",
              "dolphin"
            ]
          ]
        ]
      ],
      "explanation": "The two alligators pair up before joining the crocodile. On the mammal side, the hippo is closer to the dolphin and orca than to the rhino. The rhino pairs with the tapir.",
      "source": {
        "label": "Crawford et al. (2012), turtle phylogeny",
        "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC3440978/"
      },
      "sources": [
        {
          "label": "Foley et al. (2023), placental mammal species tree, figure 1",
          "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC10233747/"
        },
        {
          "label": "McGowen et al. (2020), cetacean phylogeny",
          "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC7164366/"
        },
        {
          "label": "Pan et al. (2021), crocodilian mitogenome phylogeny",
          "url": "https://academic.oup.com/zoolinnean/article-abstract/191/4/1075/5868621"
        },
        {
          "label": "Steiner and Ryder (2011), phylogeny of odd-toed ungulates",
          "url": "https://academic.oup.com/zoolinnean/article/163/4/1289/2626600"
        }
      ]
    }
  ],
  [
    "exp-frogs-and-newts",
    {
      "id": "exp-frogs-and-newts",
      "title": "Frogs, toads, and salamanders",
      "species": [
        {
          "id": "amp-axolotl",
          "common": "Axolotl",
          "scientific": "Ambystoma mexicanum"
        },
        {
          "id": "amp-giant",
          "common": "Japanese giant salamander",
          "scientific": "Andrias japonicus"
        },
        {
          "id": "amp-toad",
          "common": "Common toad",
          "scientific": "Bufo bufo"
        },
        {
          "id": "amp-newt",
          "common": "Great crested newt",
          "scientific": "Triturus cristatus"
        },
        {
          "id": "amp-firebelly",
          "common": "Oriental fire-bellied toad",
          "scientific": "Bombina orientalis"
        },
        {
          "id": "amp-treefrog",
          "common": "European tree frog",
          "scientific": "Hyla arborea"
        },
        {
          "id": "amp-hellbender",
          "common": "Hellbender",
          "scientific": "Cryptobranchus alleganiensis"
        },
        {
          "id": "amp-tiger",
          "common": "Eastern tiger salamander",
          "scientific": "Ambystoma tigrinum"
        },
        {
          "id": "amp-firesalamander",
          "common": "Fire salamander",
          "scientific": "Salamandra salamandra"
        }
      ],
      "answer": [
        [
          [
            "amp-giant",
            "amp-hellbender"
          ],
          [
            [
              "amp-axolotl",
              "amp-tiger"
            ],
            [
              "amp-firesalamander",
              "amp-newt"
            ]
          ]
        ],
        [
          "amp-firebelly",
          [
            "amp-toad",
            "amp-treefrog"
          ]
        ]
      ],
      "explanation": "The giant salamander pairs with the hellbender. The axolotl and tiger salamander share a more recent ancestor with each other than with the newt. Among the frogs, the common toad is closer to the tree frog than to the fire-bellied toad.",
      "source": {
        "label": "Portik et al. (2023), frog species phylogeny",
        "url": "https://www.sciencedirect.com/science/article/pii/S1055790323002075"
      },
      "sources": [
        {
          "label": "Hime et al. (2021), amphibian phylogenomics",
          "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC7823230/"
        },
        {
          "label": "Stewart and Wiens (2025), salamander phylogeny",
          "url": "https://doi.org/10.1016/j.ympev.2024.108272"
        },
        {
          "label": "Irisarri et al. (2012), early frog branching order",
          "url": "https://doi.org/10.1186/1471-2164-13-626"
        }
      ]
    }
  ],
  [
    "exp-two-toed-and-three-toed",
    {
      "id": "exp-two-toed-and-three-toed",
      "title": "Sloths and elephants across deep time",
      "species": [
        {
          "id": "dt-mammal-woolly",
          "common": "Woolly mammoth",
          "scientific": "Mammuthus primigenius",
          "extinct": true
        },
        {
          "id": "mammal-asian-elephant",
          "common": "Asian elephant",
          "scientific": "Elephas maximus"
        },
        {
          "id": "mammal-manatee",
          "common": "West Indian manatee",
          "scientific": "Trichechus manatus"
        },
        {
          "id": "dt-mammal-hoffmann-sloth",
          "common": "Hoffmann’s two-toed sloth",
          "scientific": "Choloepus hoffmanni"
        },
        {
          "id": "dt-mammal-megatherium",
          "common": "Giant ground sloth",
          "scientific": "Megatherium americanum",
          "extinct": true
        },
        {
          "id": "dt-mammal-giant-anteater",
          "common": "Giant anteater",
          "scientific": "Myrmecophaga tridactyla"
        },
        {
          "id": "dt-mammal-brown-throated-sloth",
          "common": "Brown-throated sloth",
          "scientific": "Bradypus variegatus"
        },
        {
          "id": "dt-mammal-mylodon",
          "common": "Darwin’s ground sloth",
          "scientific": "Mylodon darwinii",
          "extinct": true
        },
        {
          "id": "dt-mammal-mastodon",
          "common": "American mastodon",
          "scientific": "Mammut americanum",
          "extinct": true
        }
      ],
      "answer": [
        [
          "dt-mammal-giant-anteater",
          [
            [
              "dt-mammal-hoffmann-sloth",
              "dt-mammal-mylodon"
            ],
            [
              "dt-mammal-brown-throated-sloth",
              "dt-mammal-megatherium"
            ]
          ]
        ],
        [
          "mammal-manatee",
          [
            "dt-mammal-mastodon",
            [
              "mammal-asian-elephant",
              "dt-mammal-woolly"
            ]
          ]
        ]
      ],
      "explanation": "Each living sloth pairs with a different extinct ground sloth. On the other side of the tree, the mammoth is closer to the Asian elephant than to the mastodon. The manatee branches off before all three.",
      "source": {
        "label": "Delsuc et al. (2019), sloth evolutionary history from ancient mitochondrial genomes",
        "url": "https://pubmed.ncbi.nlm.nih.gov/31178321/"
      },
      "sources": [
        {
          "label": "Foley et al. (2023), placental mammal species tree, figure 1",
          "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC10233747/"
        },
        {
          "label": "Presslee et al. (2019), sloth relationships from ancient collagen",
          "url": "https://www.nature.com/articles/s41559-019-0909-z"
        },
        {
          "label": "Palkopoulou et al. (2018), elephant evolutionary history",
          "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC5856550/"
        }
      ]
    }
  ],
  [
    "exp-crocodilian-jaws",
    {
      "id": "exp-crocodilian-jaws",
      "title": "Two branches of crocodilian jaws",
      "species": [
        {
          "id": "narrow-tomistoma",
          "common": "False gharial",
          "scientific": "Tomistoma schlegelii"
        },
        {
          "id": "narrow-mallard",
          "common": "Mallard",
          "scientific": "Anas platyrhynchos"
        },
        {
          "id": "alligator",
          "common": "American alligator",
          "scientific": "Alligator mississippiensis"
        },
        {
          "id": "narrow-caiman",
          "common": "Spectacled caiman",
          "scientific": "Caiman crocodilus"
        },
        {
          "id": "narrow-crocodile",
          "common": "Saltwater crocodile",
          "scientific": "Crocodylus porosus"
        },
        {
          "id": "narrow-gharial",
          "common": "Gharial",
          "scientific": "Gavialis gangeticus"
        },
        {
          "id": "hard-dwarf-caiman",
          "common": "Cuvier’s dwarf caiman",
          "scientific": "Paleosuchus palpebrosus"
        },
        {
          "id": "narrow-chinese-alligator",
          "common": "Chinese alligator",
          "scientific": "Alligator sinensis"
        },
        {
          "id": "wide-wood-duck",
          "common": "Wood duck",
          "scientific": "Aix sponsa"
        }
      ],
      "answer": [
        [
          [
            [
              "narrow-caiman",
              "hard-dwarf-caiman"
            ],
            [
              "alligator",
              "narrow-chinese-alligator"
            ]
          ],
          [
            "narrow-crocodile",
            [
              "narrow-gharial",
              "narrow-tomistoma"
            ]
          ]
        ],
        [
          "narrow-mallard",
          "wide-wood-duck"
        ]
      ],
      "explanation": "The two gharials are closer to each other than to the saltwater crocodile. The two caimans and two alligators form the other crocodilian branch. The ducks sit just outside the crocodilians.",
      "source": {
        "label": "Pan et al. (2021), mitogenome phylogeny of living crocodilians",
        "url": "https://academic.oup.com/zoolinnean/article-abstract/191/4/1075/5868621"
      },
      "sources": [
        {
          "label": "Crawford et al. (2012), turtles and archosaurs",
          "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC3440978/"
        },
        {
          "label": "Rio and Mannion (2021), gharial relationships",
          "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC8428266/"
        },
        {
          "label": "Sun et al. (2017), waterfowl phylogeny",
          "url": "https://doi.org/10.1371/journal.pone.0184529"
        }
      ]
    }
  ],
  [
    "exp-ancient-grains",
    {
      "id": "exp-ancient-grains",
      "title": "Grain fields and nightshades",
      "species": [
        {
          "id": "corn",
          "common": "Maize",
          "scientific": "Zea mays"
        },
        {
          "id": "rice",
          "common": "Asian rice",
          "scientific": "Oryza sativa"
        },
        {
          "id": "sn-tobacco",
          "common": "Cultivated tobacco",
          "scientific": "Nicotiana tabacum"
        },
        {
          "id": "narrow-sorghum",
          "common": "Sorghum",
          "scientific": "Sorghum bicolor"
        },
        {
          "id": "cabbage",
          "common": "Cabbage",
          "scientific": "Brassica oleracea"
        },
        {
          "id": "narrow-barley",
          "common": "Barley",
          "scientific": "Hordeum vulgare"
        },
        {
          "id": "narrow-pepper",
          "common": "Bell pepper",
          "scientific": "Capsicum annuum"
        },
        {
          "id": "narrow-wheat",
          "common": "Bread wheat",
          "scientific": "Triticum aestivum"
        },
        {
          "id": "sn-oat",
          "common": "Common oat",
          "scientific": "Avena sativa"
        }
      ],
      "answer": [
        [
          [
            "corn",
            "narrow-sorghum"
          ],
          [
            "rice",
            [
              "sn-oat",
              [
                "narrow-barley",
                "narrow-wheat"
              ]
            ]
          ]
        ],
        [
          "cabbage",
          [
            "sn-tobacco",
            "narrow-pepper"
          ]
        ]
      ],
      "explanation": "Maize and sorghum share a more recent ancestor with each other than with rice. Wheat pairs with barley, with oats next closest. Tobacco and bell pepper form a nightshade pair opposite cabbage.",
      "source": {
        "label": "Angiosperm Phylogeny Group (2016), flowering plant relationships",
        "url": "https://repository.naturalis.nl/pub/801236/APG-IV-A.pdf#page=4"
      },
      "sources": [
        {
          "label": "Grass Phylogeny Working Group III (2025), grass phylogeny",
          "url": "https://doi.org/10.1111/nph.20263"
        },
        {
          "label": "Deanna et al. (2026), nightshade family phylogeny",
          "url": "https://onlinelibrary.wiley.com/doi/full/10.1002/tax.70129"
        },
        {
          "label": "Peng et al. (2022), oat genome and cereal relationships",
          "url": "https://www.nature.com/articles/s41588-022-01127-7"
        }
      ]
    }
  ],
  [
    "hard-masked-carnivorans",
    {
      "id": "hard-masked-carnivorans",
      "title": "Pandas, masks, and marine hunters",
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
          "id": "mammal-fox",
          "common": "Red fox",
          "scientific": "Vulpes vulpes"
        },
        {
          "id": "mammal-gray-wolf",
          "common": "Gray wolf",
          "scientific": "Canis lupus"
        },
        {
          "id": "mammal-striped",
          "common": "Striped hyena",
          "scientific": "Hyaena hyaena"
        }
      ],
      "answer": [
        "mammal-striped",
        [
          [
            "mammal-fox",
            "mammal-gray-wolf"
          ],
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
          ]
        ]
      ],
      "explanation": "The giant panda pairs with the brown bear. The red panda is closer to the raccoon and otter. The seal joins their branch before the bears do. The striped hyena is outside the entire dog-like group.",
      "source": {
        "label": "Eizirik et al. (2010), carnivoran phylogeny",
        "url": "https://doi.org/10.1016/j.ympev.2010.01.033"
      },
      "sources": [
        {
          "label": "Eizirik et al. (2010), nuclear carnivoran phylogeny, figure 2",
          "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC7034395/"
        },
        {
          "label": "Lindblad-Toh et al. (2005), canid phylogeny, figure 10",
          "url": "https://www.nature.com/articles/nature04338"
        },
        {
          "label": "Chromosome-scale genomes (2025), nuclear bear species tree, figure 1",
          "url": "https://doi.org/10.1093/gbe/evaf188"
        }
      ]
    }
  ],
  [
    "hard-feliforms",
    {
      "id": "hard-feliforms",
      "title": "Cats and their deceptive cousins",
      "species": [
        {
          "id": "mammal-striped",
          "common": "Striped hyena",
          "scientific": "Hyaena hyaena"
        },
        {
          "id": "tiger",
          "common": "Tiger",
          "scientific": "Panthera tigris"
        },
        {
          "id": "leopard",
          "common": "Leopard",
          "scientific": "Panthera pardus"
        },
        {
          "id": "cheetah",
          "common": "Cheetah",
          "scientific": "Acinonyx jubatus"
        },
        {
          "id": "mammal-spotted",
          "common": "Spotted hyena",
          "scientific": "Crocuta crocuta"
        },
        {
          "id": "lion",
          "common": "Lion",
          "scientific": "Panthera leo"
        },
        {
          "id": "lynx",
          "common": "Canada lynx",
          "scientific": "Lynx canadensis"
        },
        {
          "id": "puma",
          "common": "Puma",
          "scientific": "Puma concolor"
        },
        {
          "id": "mammal-fox",
          "common": "Red fox",
          "scientific": "Vulpes vulpes"
        }
      ],
      "answer": [
        [
          [
            "mammal-striped",
            "mammal-spotted"
          ],
          [
            [
              "tiger",
              [
                "lion",
                "leopard"
              ]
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
        "mammal-fox"
      ],
      "explanation": "The red fox branches off before the hyenas and cats split. The lion pairs with the leopard, with the tiger next closest. On the other cat branch, the puma and cheetah are closer to each other than to the lynx.",
      "source": {
        "label": "Armstrong et al. (2020), lion genome and felid phylogeny",
        "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC6950864/"
      },
      "sources": [
        {
          "label": "Eizirik et al. (2010), nuclear carnivoran phylogeny, figure 2",
          "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC7034395/"
        },
        {
          "label": "Johnson et al. (2006), living cat lineages, figure 1",
          "url": "https://pubmed.ncbi.nlm.nih.gov/16400146/"
        },
        {
          "label": "Figueiró et al. (2017), Panthera species tree, figure 1A",
          "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC5517113/"
        }
      ]
    }
  ]
]);
export const largerStandard = [
  {
    "id": "larger-hooves-and-whales",
    "title": "Twelve hooves, fins, and flippers",
    "species": [
      {
        "id": "mammal-horse",
        "common": "Domestic horse",
        "scientific": "Equus caballus"
      },
      {
        "id": "mammal-zebra",
        "common": "Plains zebra",
        "scientific": "Equus quagga"
      },
      {
        "id": "wide-tapir",
        "common": "South American tapir",
        "scientific": "Tapirus terrestris"
      },
      {
        "id": "mammal-rhino",
        "common": "White rhinoceros",
        "scientific": "Ceratotherium simum"
      },
      {
        "id": "mammal-sheep",
        "common": "Domestic sheep",
        "scientific": "Ovis aries"
      },
      {
        "id": "mammal-goat",
        "common": "Domestic goat",
        "scientific": "Capra hircus"
      },
      {
        "id": "cattle",
        "common": "Domestic cattle",
        "scientific": "Bos taurus"
      },
      {
        "id": "hippo",
        "common": "Pygmy hippopotamus",
        "scientific": "Choeropsis liberiensis"
      },
      {
        "id": "orca",
        "common": "Orca",
        "scientific": "Orcinus orca"
      },
      {
        "id": "dolphin",
        "common": "Common bottlenose dolphin",
        "scientific": "Tursiops truncatus"
      },
      {
        "id": "blue-whale",
        "common": "Blue whale",
        "scientific": "Balaenoptera musculus"
      },
      {
        "id": "mammal-humpback",
        "common": "Humpback whale",
        "scientific": "Megaptera novaeangliae"
      }
    ],
    "answer": [
      [
        [
          "mammal-horse",
          "mammal-zebra"
        ],
        [
          "wide-tapir",
          "mammal-rhino"
        ]
      ],
      [
        [
          "cattle",
          [
            "mammal-sheep",
            "mammal-goat"
          ]
        ],
        [
          "hippo",
          [
            [
              "orca",
              "dolphin"
            ],
            [
              "blue-whale",
              "mammal-humpback"
            ]
          ]
        ]
      ]
    ],
    "explanation": "Horses and zebras share Equus; tapirs and rhinos share the other sampled odd-toed branch. Sheep and goats are close bovids, with cattle joining them. Hippos are closer to whales than to these ruminants. Orcas and dolphins are toothed whales, while blue and humpback whales are baleen whales.",
    "source": {
      "label": "Christmas et al. (2023), placental mammal phylogeny, figure 1B",
      "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC10250106/"
    },
    "sources": [
      {
        "label": "Foley et al. (2023), placental mammal species tree, figure 1",
        "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC10233747/"
      },
      {
        "label": "Price et al. (2005), phylogeny of Cetartiodactyla",
        "url": "https://pubmed.ncbi.nlm.nih.gov/16094808/"
      },
      {
        "label": "Bibi (2013), mitochondrial phylogeny of Bovidae",
        "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC3751017/"
      },
      {
        "label": "McGowen et al. (2020), cetacean phylogeny",
        "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC7164366/"
      },
      {
        "label": "Steiner and Ryder (2011), phylogeny of odd-toed ungulates",
        "url": "https://academic.oup.com/zoolinnean/article/163/4/1289/2626600"
      }
    ]
  }
];
export const largerExpert = [
  {
    "id": "larger-carnivoran-cousins",
    "title": "Twelve carnivoran cousins",
    "species": [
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
        "id": "tiger",
        "common": "Tiger",
        "scientific": "Panthera tigris"
      },
      {
        "id": "lion",
        "common": "Lion",
        "scientific": "Panthera leo"
      },
      {
        "id": "leopard",
        "common": "Leopard",
        "scientific": "Panthera pardus"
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
      },
      {
        "id": "mammal-fox",
        "common": "Red fox",
        "scientific": "Vulpes vulpes"
      },
      {
        "id": "mammal-gray-wolf",
        "common": "Gray wolf",
        "scientific": "Canis lupus"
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
      }
    ],
    "answer": [
      [
        [
          "mammal-striped",
          "mammal-spotted"
        ],
        [
          [
            "tiger",
            [
              "lion",
              "leopard"
            ]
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
      [
        [
          "mammal-fox",
          "mammal-gray-wolf"
        ],
        [
          "mammal-bear",
          "mammal-harbor-seal"
        ]
      ]
    ],
    "explanation": "Hyenas join the cats in Feliformia. Tigers, lions, and leopards form Panthera; lynx, puma, and cheetah represent other cat lineages. The fox and wolf are canids. The bear and seal are arctoids, closer to each other than to those canids.",
    "source": {
      "label": "Armstrong et al. (2020), lion genome and felid phylogeny",
      "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC6950864/"
    },
    "sources": [
      {
        "label": "Eizirik et al. (2010), nuclear carnivoran phylogeny, figure 2",
        "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC7034395/"
      },
      {
        "label": "Johnson et al. (2006), living cat lineages, figure 1",
        "url": "https://pubmed.ncbi.nlm.nih.gov/16400146/"
      },
      {
        "label": "Figueiró et al. (2017), Panthera species tree, figure 1A",
        "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC5517113/"
      },
      {
        "label": "Lindblad-Toh et al. (2005), canid phylogeny, figure 10",
        "url": "https://www.nature.com/articles/nature04338"
      }
    ]
  },
  {
    "id": "larger-amphibian-branches",
    "title": "Twelve amphibian branches",
    "species": [
      {
        "id": "amp-giant",
        "common": "Japanese giant salamander",
        "scientific": "Andrias japonicus"
      },
      {
        "id": "amp-hellbender",
        "common": "Hellbender",
        "scientific": "Cryptobranchus alleganiensis"
      },
      {
        "id": "amp-axolotl",
        "common": "Axolotl",
        "scientific": "Ambystoma mexicanum"
      },
      {
        "id": "amp-tiger",
        "common": "Eastern tiger salamander",
        "scientific": "Ambystoma tigrinum"
      },
      {
        "id": "amp-firesalamander",
        "common": "Fire salamander",
        "scientific": "Salamandra salamandra"
      },
      {
        "id": "amp-newt",
        "common": "Great crested newt",
        "scientific": "Triturus cristatus"
      },
      {
        "id": "amp-firebelly",
        "common": "Oriental fire-bellied toad",
        "scientific": "Bombina orientalis"
      },
      {
        "id": "amp-clawed",
        "common": "African clawed frog",
        "scientific": "Xenopus laevis"
      },
      {
        "id": "amp-frog",
        "common": "Common frog",
        "scientific": "Rana temporaria"
      },
      {
        "id": "sn-bullfrog",
        "common": "American bullfrog",
        "scientific": "Lithobates catesbeianus"
      },
      {
        "id": "amp-toad",
        "common": "Common toad",
        "scientific": "Bufo bufo"
      },
      {
        "id": "amp-treefrog",
        "common": "European tree frog",
        "scientific": "Hyla arborea"
      }
    ],
    "answer": [
      [
        [
          "amp-giant",
          "amp-hellbender"
        ],
        [
          [
            "amp-axolotl",
            "amp-tiger"
          ],
          [
            "amp-firesalamander",
            "amp-newt"
          ]
        ]
      ],
      [
        "amp-firebelly",
        [
          "amp-clawed",
          [
            [
              "amp-frog",
              "sn-bullfrog"
            ],
            [
              "amp-toad",
              "amp-treefrog"
            ]
          ]
        ]
      ]
    ],
    "explanation": "Six frogs and six salamanders form two distinct branches. The axolotl and tiger salamander share Ambystoma, and the giant salamander and hellbender are cryptobranchids. The fire salamander and newt are salamandrids. Among the sampled frogs, the fire-bellied toad branches first, followed by the clawed frog; the common frog and bullfrog are ranids.",
    "source": {
      "label": "Stewart and Wiens (2025), salamander species phylogeny",
      "url": "https://doi.org/10.1016/j.ympev.2024.108272"
    },
    "sources": [
      {
        "label": "Hime et al. (2021), amphibian phylogenomics",
        "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC7823230/"
      },
      {
        "label": "Irisarri et al. (2012), early frog branching order",
        "url": "https://doi.org/10.1186/1471-2164-13-626"
      },
      {
        "label": "Portik et al. (2023), frog species phylogeny",
        "url": "https://www.sciencedirect.com/science/article/pii/S1055790323002075"
      }
    ]
  }
];
