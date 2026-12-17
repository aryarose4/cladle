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
            "mammal-sheep",
            "mammal-goat"
          ],
          [
            "cattle",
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
        ]
      ],
      "explanation": "Orcas and bottlenose dolphins are oceanic dolphins, part of the toothed whale branch. Blue and humpback whales belong to the baleen whale branch. Hippos are the closest living relatives of cetaceans outside the cetacean group. The expanded roster also includes Domestic sheep, Domestic goat, Domestic horse.",
      "source": {
        "label": "McGowen et al. (2020), cetacean phylogeny",
        "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC7164366/"
      },
      "sources": [
        {
          "label": "Christmas et al. (2023), placental mammal phylogeny, figure 1B",
          "url": "https://si.biostat.washington.edu/sites/default/files/modules/Christmas%20et%20al%202023%20Evolutionary%20constraint%20and%20innovation%20across%20hundreds%20of%20placental%20mammals.pdf#page=4"
        },
        {
          "label": "Crawford et al. (2012), turtle and archosaur relationships",
          "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC3440978/"
        },
        {
          "label": "Lartillot and Philippe (2008), bilaterian phylogeny",
          "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC2615818/"
        },
        {
          "label": "How bats took flight, a review",
          "url": "https://onlinelibrary.wiley.com/doi/full/10.1111/mam.12211"
        },
        {
          "label": "Prum et al. (2015), bird phylogeny",
          "url": "https://prumlab.yale.edu/sites/default/files/prum_et_al_2015.pdf#page=4"
        },
        {
          "label": "Hime et al. (2021), amphibian phylogenomics",
          "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC7823230/"
        },
        {
          "label": "Armstrong et al. (2020), lion genome and felid phylogeny",
          "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC6950864/"
        },
        {
          "label": "Eizirik et al. (2010), nuclear carnivoran phylogeny, figure 2",
          "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC7034395/"
        },
        {
          "label": "Johnson et al. (2006), relationships among living cats, figure 1",
          "url": "https://pubmed.ncbi.nlm.nih.gov/16400146/"
        },
        {
          "label": "Eizirik et al. (2010), carnivoran phylogeny",
          "url": "https://doi.org/10.1016/j.ympev.2010.01.033"
        },
        {
          "label": "Christmas et al. (2023), placental mammal phylogeny, figure 1B",
          "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC10250106/"
        },
        {
          "label": "Rio and Mannion (2021), the relationship of the two gharials",
          "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC8428266/"
        },
        {
          "label": "Stewart and Wiens (2025), salamander species phylogeny",
          "url": "https://doi.org/10.1016/j.ympev.2024.108272"
        },
        {
          "label": "Portik et al. (2023), frog species phylogeny",
          "url": "https://www.sciencedirect.com/science/article/pii/S1055790323002075"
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
        },
        {
          "label": "Zhou et al. (2021), platypus and echidna genomes, figure 1A",
          "url": "https://www.nature.com/articles/s41586-020-03039-0"
        },
        {
          "label": "Meredith et al. (2009), diprotodontian marsupial phylogeny",
          "url": "https://pubmed.ncbi.nlm.nih.gov/19249373/"
        },
        {
          "label": "Christmas et al. (2023), placental mammal relationships, figure 1",
          "url": "https://doi.org/10.1126/science.abn3943"
        },
        {
          "label": "Yoo et al. (2025), complete ape genomes",
          "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC12058530/"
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
      "explanation": "Maize, rice, and barley are grasses. Rice and barley share a more recent common ancestor with each other than with maize. Cabbage, tomato, and potato are eudicots. Tomato and potato both belong to the genus Solanum. The expanded roster also includes Sorghum, Bread wheat, Common oat.",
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
          "label": "Ran et al. (2018), seed plant phylogeny",
          "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC6030518/"
        },
        {
          "label": "One Thousand Plant Transcriptomes Initiative (2019), green plant phylogeny",
          "url": "https://www.nature.com/articles/s41586-019-1693-2"
        },
        {
          "label": "S?rkinen et al. (2013), nightshade phylogeny",
          "url": "https://pubmed.ncbi.nlm.nih.gov/24283922/"
        },
        {
          "label": "Grass Phylogeny Working Group III (2025), nuclear phylogeny of grasses",
          "url": "https://nph.onlinelibrary.wiley.com/doi/full/10.1111/nph.20263"
        },
        {
          "label": "Soreng et al. (2017), phylogenetic classification of grasses",
          "url": "https://onlinelibrary.wiley.com/doi/full/10.1111/jse.12262"
        },
        {
          "label": "Deanna et al. (2026), phylogeny of the nightshade family",
          "url": "https://onlinelibrary.wiley.com/doi/full/10.1002/tax.70129"
        },
        {
          "label": "Angiosperm Phylogeny Group (2026), flowering plant classification",
          "url": "https://onlinelibrary.wiley.com/doi/10.1111/jse.70096"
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
      "explanation": "Liverwort and bracken both reproduce by spores. Bracken shares the vascular plant branch with all six seed plants. Pine and ginkgo are gymnosperms. Pine produces woody cones, and ginkgo produces seeds with a fleshy outer coat. The flowering plants enclose their seeds in fruits. Tomato and pepper are nightshades, and maize and rice are grasses. The expanded roster also includes Sorghum.",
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
          "label": "Angiosperm Phylogeny Group (2016), flowering plant relationships",
          "url": "https://repository.naturalis.nl/pub/801236/APG-IV-A.pdf#page=4"
        },
        {
          "label": "S?rkinen et al. (2013), nightshade phylogeny",
          "url": "https://pubmed.ncbi.nlm.nih.gov/24283922/"
        },
        {
          "label": "Grass Phylogeny Working Group III (2025), nuclear phylogeny of grasses",
          "url": "https://nph.onlinelibrary.wiley.com/doi/full/10.1111/nph.20263"
        },
        {
          "label": "Soreng et al. (2017), phylogenetic classification of grasses",
          "url": "https://onlinelibrary.wiley.com/doi/full/10.1111/jse.12262"
        },
        {
          "label": "Deanna et al. (2026), phylogeny of the nightshade family",
          "url": "https://onlinelibrary.wiley.com/doi/full/10.1002/tax.70129"
        },
        {
          "label": "Angiosperm Phylogeny Group (2026), flowering plant classification",
          "url": "https://onlinelibrary.wiley.com/doi/10.1111/jse.70096"
        },
        {
          "label": "Grass Phylogeny Working Group III (2025), grass phylogeny",
          "url": "https://doi.org/10.1111/nph.20263"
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
      "explanation": "The ostrich is the only paleognath here. Among the remaining birds, the duck and the two landfowl form one branch, Galloanseres. Within that branch, the turkey and junglefowl are both galliforms. The falcon and finch represent Neoaves. The expanded roster also includes Wood duck, Black-capped chickadee, Budgerigar.",
      "source": {
        "label": "Stiller et al. (2024), bird family phylogeny, figure 1",
        "url": "https://www.nature.com/articles/s41586-024-07323-1#Fig1"
      },
      "sources": [
        {
          "label": "Sun et al. (2017), waterfowl phylogeny",
          "url": "https://doi.org/10.1371/journal.pone.0184529"
        },
        {
          "label": "Waterfowl genome phylogeny (2026), including geese and swans",
          "url": "https://doi.org/10.1093/molbev/msag018"
        },
        {
          "label": "Pan et al. (2021), mitogenome phylogeny of living crocodilians",
          "url": "https://academic.oup.com/zoolinnean/article-abstract/191/4/1075/5868621"
        },
        {
          "label": "Roos et al. (2007), mitogenomic phylogeny of crocodilians including dwarf caimans",
          "url": "https://pubmed.ncbi.nlm.nih.gov/17719245/"
        },
        {
          "label": "Crawford et al. (2012), turtle and archosaur relationships",
          "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC3440978/"
        },
        {
          "label": "Prum et al. (2015), bird phylogeny",
          "url": "https://prumlab.yale.edu/sites/default/files/prum_et_al_2015.pdf#page=4"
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
      "explanation": "The mallard is the waterfowl outgroup. The hawk and eagle belong to the same family, Accipitridae. The falcon shares a more recent common ancestor with parrots and songbirds than it does with hawks. Among the three, parrots and songbirds are sister branches. The expanded roster also includes Wood duck, Zebra finch, Black swan.",
      "source": {
        "label": "Stiller et al. (2024), bird family phylogeny, figure 1",
        "url": "https://www.nature.com/articles/s41586-024-07323-1#Fig1"
      },
      "sources": [
        {
          "label": "Sun et al. (2017), waterfowl phylogeny",
          "url": "https://doi.org/10.1371/journal.pone.0184529"
        },
        {
          "label": "Waterfowl genome phylogeny (2026), including geese and swans",
          "url": "https://doi.org/10.1093/molbev/msag018"
        },
        {
          "label": "Pan et al. (2021), mitogenome phylogeny of living crocodilians",
          "url": "https://academic.oup.com/zoolinnean/article-abstract/191/4/1075/5868621"
        },
        {
          "label": "Roos et al. (2007), mitogenomic phylogeny of crocodilians including dwarf caimans",
          "url": "https://pubmed.ncbi.nlm.nih.gov/17719245/"
        },
        {
          "label": "Crawford et al. (2012), turtle and archosaur relationships",
          "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC3440978/"
        },
        {
          "label": "Prum et al. (2015), bird phylogeny",
          "url": "https://prumlab.yale.edu/sites/default/files/prum_et_al_2015.pdf#page=4"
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
      "explanation": "The ostrich represents the bird branch outside Crocodylia. The alligator and caiman belong to Alligatoridae. The gharial and false gharial form a pair that shares a more recent common ancestor with the saltwater crocodile than with the alligator and caiman. The expanded roster also includes Cuvier’s dwarf caiman, American alligator, Painted turtle.",
      "source": {
        "label": "Pan et al. (2021), mitogenome phylogeny of living crocodilians",
        "url": "https://academic.oup.com/zoolinnean/article-abstract/191/4/1075/5868621"
      },
      "sources": [
        {
          "label": "Rio and Mannion (2021), the relationship of the two gharials",
          "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC8428266/"
        },
        {
          "label": "Crawford et al. (2012), turtle and archosaur relationships",
          "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC3440978/"
        },
        {
          "label": "Stiller et al. (2024), bird family phylogeny, figure 1",
          "url": "https://www.nature.com/articles/s41586-024-07323-1#Fig1"
        },
        {
          "label": "Sun et al. (2017), waterfowl phylogeny",
          "url": "https://doi.org/10.1371/journal.pone.0184529"
        },
        {
          "label": "Waterfowl genome phylogeny (2026), including geese and swans",
          "url": "https://doi.org/10.1093/molbev/msag018"
        },
        {
          "label": "Roos et al. (2007), mitogenomic phylogeny of crocodilians including dwarf caimans",
          "url": "https://pubmed.ncbi.nlm.nih.gov/17719245/"
        },
        {
          "label": "Prum et al. (2015), bird phylogeny",
          "url": "https://prumlab.yale.edu/sites/default/files/prum_et_al_2015.pdf#page=4"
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
      "explanation": "Cabbage belongs to the mustard family. The other crops are all nightshades. Tobacco represents Nicotianoideae, a separate branch from the peppers and Solanum crops in Solanoideae. Pepper is in the genus Capsicum. Eggplant shares the genus Solanum with potato and tomato, and those last two share a more recent common ancestor among the species shown. Potato also carries ancestry from a wild Solanum lineage outside this roster. The expanded roster also includes Common bracken, Scots pine, Ginkgo.",
      "source": {
        "label": "Deanna et al. (2026), phylogeny of the nightshade family",
        "url": "https://onlinelibrary.wiley.com/doi/full/10.1002/tax.70129"
      },
      "sources": [
        {
          "label": "Messeder et al. (2024), nuclear phylogeny of Solanum",
          "url": "https://nph.onlinelibrary.wiley.com/doi/full/10.1111/nph.19849"
        },
        {
          "label": "Zhang et al. (2025), hybrid origin of the potato lineage",
          "url": "https://doi.org/10.1016/j.cell.2025.06.034"
        },
        {
          "label": "Angiosperm Phylogeny Group (2026), flowering plant classification",
          "url": "https://onlinelibrary.wiley.com/doi/10.1111/jse.70096"
        },
        {
          "label": "Ran et al. (2018), seed plant phylogeny",
          "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC6030518/"
        },
        {
          "label": "One Thousand Plant Transcriptomes Initiative (2019), green plant phylogeny",
          "url": "https://www.nature.com/articles/s41586-019-1693-2"
        },
        {
          "label": "Angiosperm Phylogeny Group (2016), flowering plant relationships",
          "url": "https://repository.naturalis.nl/pub/801236/APG-IV-A.pdf#page=4"
        },
        {
          "label": "S?rkinen et al. (2013), nightshade phylogeny",
          "url": "https://pubmed.ncbi.nlm.nih.gov/24283922/"
        },
        {
          "label": "Grass Phylogeny Working Group III (2025), nuclear phylogeny of grasses",
          "url": "https://nph.onlinelibrary.wiley.com/doi/full/10.1111/nph.20263"
        },
        {
          "label": "Soreng et al. (2017), phylogenetic classification of grasses",
          "url": "https://onlinelibrary.wiley.com/doi/full/10.1111/jse.12262"
        },
        {
          "label": "Grass Phylogeny Working Group III (2025), grass phylogeny",
          "url": "https://doi.org/10.1111/nph.20263"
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
      "explanation": "Zebras and rhinos are odd-toed ungulates. Whales descend from even-toed ungulates. The humpback shares a more recent ancestor with the hippo than either shares with sheep or goats, which are both bovids. The expanded roster also includes Domestic horse, South American tapir, Blue whale.",
      "source": {
        "label": "Christmas et al. (2023), placental mammal phylogeny, figure 1B",
        "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC10250106/"
      },
      "sources": [
        {
          "label": "McGowen et al. (2020), cetacean phylogeny",
          "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC7164366/"
        },
        {
          "label": "Christmas et al. (2023), placental mammal phylogeny, figure 1B",
          "url": "https://si.biostat.washington.edu/sites/default/files/modules/Christmas%20et%20al%202023%20Evolutionary%20constraint%20and%20innovation%20across%20hundreds%20of%20placental%20mammals.pdf#page=4"
        },
        {
          "label": "Crawford et al. (2012), turtle and archosaur relationships",
          "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC3440978/"
        },
        {
          "label": "Lartillot and Philippe (2008), bilaterian phylogeny",
          "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC2615818/"
        },
        {
          "label": "How bats took flight, a review",
          "url": "https://onlinelibrary.wiley.com/doi/full/10.1111/mam.12211"
        },
        {
          "label": "Prum et al. (2015), bird phylogeny",
          "url": "https://prumlab.yale.edu/sites/default/files/prum_et_al_2015.pdf#page=4"
        },
        {
          "label": "Hime et al. (2021), amphibian phylogenomics",
          "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC7823230/"
        },
        {
          "label": "Armstrong et al. (2020), lion genome and felid phylogeny",
          "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC6950864/"
        },
        {
          "label": "Eizirik et al. (2010), nuclear carnivoran phylogeny, figure 2",
          "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC7034395/"
        },
        {
          "label": "Johnson et al. (2006), relationships among living cats, figure 1",
          "url": "https://pubmed.ncbi.nlm.nih.gov/16400146/"
        },
        {
          "label": "Eizirik et al. (2010), carnivoran phylogeny",
          "url": "https://doi.org/10.1016/j.ympev.2010.01.033"
        },
        {
          "label": "Rio and Mannion (2021), the relationship of the two gharials",
          "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC8428266/"
        },
        {
          "label": "Stewart and Wiens (2025), salamander species phylogeny",
          "url": "https://doi.org/10.1016/j.ympev.2024.108272"
        },
        {
          "label": "Portik et al. (2023), frog species phylogeny",
          "url": "https://www.sciencedirect.com/science/article/pii/S1055790323002075"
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
        },
        {
          "label": "Zhou et al. (2021), platypus and echidna genomes, figure 1A",
          "url": "https://www.nature.com/articles/s41586-020-03039-0"
        },
        {
          "label": "Meredith et al. (2009), diprotodontian marsupial phylogeny",
          "url": "https://pubmed.ncbi.nlm.nih.gov/19249373/"
        },
        {
          "label": "Christmas et al. (2023), placental mammal relationships, figure 1",
          "url": "https://doi.org/10.1126/science.abn3943"
        },
        {
          "label": "Yoo et al. (2025), complete ape genomes",
          "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC12058530/"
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
      "explanation": "The fox and wolf are both canids. They share the dog-like carnivoran branch, Caniformia, with the bear. Hyenas share the other major branch, Feliformia, with the cheetah. The striped and spotted hyenas are members of the same family. The expanded roster also includes Puma, Giant panda, Canada lynx.",
      "source": {
        "label": "Eizirik et al. (2010), carnivoran phylogeny",
        "url": "https://doi.org/10.1016/j.ympev.2010.01.033"
      },
      "sources": [
        {
          "label": "Christmas et al. (2023), placental mammal phylogeny, figure 1B",
          "url": "https://si.biostat.washington.edu/sites/default/files/modules/Christmas%20et%20al%202023%20Evolutionary%20constraint%20and%20innovation%20across%20hundreds%20of%20placental%20mammals.pdf#page=4"
        },
        {
          "label": "Crawford et al. (2012), turtle and archosaur relationships",
          "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC3440978/"
        },
        {
          "label": "Lartillot and Philippe (2008), bilaterian phylogeny",
          "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC2615818/"
        },
        {
          "label": "How bats took flight, a review",
          "url": "https://onlinelibrary.wiley.com/doi/full/10.1111/mam.12211"
        },
        {
          "label": "Prum et al. (2015), bird phylogeny",
          "url": "https://prumlab.yale.edu/sites/default/files/prum_et_al_2015.pdf#page=4"
        },
        {
          "label": "Hime et al. (2021), amphibian phylogenomics",
          "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC7823230/"
        },
        {
          "label": "Armstrong et al. (2020), lion genome and felid phylogeny",
          "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC6950864/"
        },
        {
          "label": "Eizirik et al. (2010), nuclear carnivoran phylogeny, figure 2",
          "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC7034395/"
        },
        {
          "label": "Johnson et al. (2006), relationships among living cats, figure 1",
          "url": "https://pubmed.ncbi.nlm.nih.gov/16400146/"
        },
        {
          "label": "Christmas et al. (2023), placental mammal phylogeny, figure 1B",
          "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC10250106/"
        },
        {
          "label": "McGowen et al. (2020), cetacean phylogeny",
          "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC7164366/"
        },
        {
          "label": "Rio and Mannion (2021), the relationship of the two gharials",
          "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC8428266/"
        },
        {
          "label": "Stewart and Wiens (2025), salamander species phylogeny",
          "url": "https://doi.org/10.1016/j.ympev.2024.108272"
        },
        {
          "label": "Portik et al. (2023), frog species phylogeny",
          "url": "https://www.sciencedirect.com/science/article/pii/S1055790323002075"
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
        },
        {
          "label": "Zhou et al. (2021), platypus and echidna genomes, figure 1A",
          "url": "https://www.nature.com/articles/s41586-020-03039-0"
        },
        {
          "label": "Meredith et al. (2009), diprotodontian marsupial phylogeny",
          "url": "https://pubmed.ncbi.nlm.nih.gov/19249373/"
        },
        {
          "label": "Christmas et al. (2023), placental mammal relationships, figure 1",
          "url": "https://doi.org/10.1126/science.abn3943"
        },
        {
          "label": "Yoo et al. (2025), complete ape genomes",
          "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC12058530/"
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
      "explanation": "Red junglefowl and turkeys are closer to ducks than to any of the hoofed mammals. On the mammal branch, cattle and goats share a more recent ancestor than either does with horses. The expanded roster also includes Wood duck, Plains zebra, Domestic sheep.",
      "source": {
        "label": "Christmas et al. (2023), placental mammal phylogeny, figure 1B",
        "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC10250106/"
      },
      "sources": [
        {
          "label": "Stiller et al. (2024), bird family phylogeny, figure 1",
          "url": "https://www.nature.com/articles/s41586-024-07323-1#Fig1"
        },
        {
          "label": "Christmas et al. (2023), placental mammal phylogeny, figure 1B",
          "url": "https://si.biostat.washington.edu/sites/default/files/modules/Christmas%20et%20al%202023%20Evolutionary%20constraint%20and%20innovation%20across%20hundreds%20of%20placental%20mammals.pdf#page=4"
        },
        {
          "label": "Crawford et al. (2012), turtle and archosaur relationships",
          "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC3440978/"
        },
        {
          "label": "Lartillot and Philippe (2008), bilaterian phylogeny",
          "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC2615818/"
        },
        {
          "label": "How bats took flight, a review",
          "url": "https://onlinelibrary.wiley.com/doi/full/10.1111/mam.12211"
        },
        {
          "label": "Prum et al. (2015), bird phylogeny",
          "url": "https://prumlab.yale.edu/sites/default/files/prum_et_al_2015.pdf#page=4"
        },
        {
          "label": "Hime et al. (2021), amphibian phylogenomics",
          "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC7823230/"
        },
        {
          "label": "Armstrong et al. (2020), lion genome and felid phylogeny",
          "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC6950864/"
        },
        {
          "label": "Eizirik et al. (2010), nuclear carnivoran phylogeny, figure 2",
          "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC7034395/"
        },
        {
          "label": "Johnson et al. (2006), relationships among living cats, figure 1",
          "url": "https://pubmed.ncbi.nlm.nih.gov/16400146/"
        },
        {
          "label": "Eizirik et al. (2010), carnivoran phylogeny",
          "url": "https://doi.org/10.1016/j.ympev.2010.01.033"
        },
        {
          "label": "McGowen et al. (2020), cetacean phylogeny",
          "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC7164366/"
        },
        {
          "label": "Sun et al. (2017), waterfowl phylogeny",
          "url": "https://doi.org/10.1371/journal.pone.0184529"
        },
        {
          "label": "Waterfowl genome phylogeny (2026), including geese and swans",
          "url": "https://doi.org/10.1093/molbev/msag018"
        },
        {
          "label": "Pan et al. (2021), mitogenome phylogeny of living crocodilians",
          "url": "https://academic.oup.com/zoolinnean/article-abstract/191/4/1075/5868621"
        },
        {
          "label": "Rio and Mannion (2021), the relationship of the two gharials",
          "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC8428266/"
        },
        {
          "label": "Roos et al. (2007), mitogenomic phylogeny of crocodilians including dwarf caimans",
          "url": "https://pubmed.ncbi.nlm.nih.gov/17719245/"
        },
        {
          "label": "Stewart and Wiens (2025), salamander species phylogeny",
          "url": "https://doi.org/10.1016/j.ympev.2024.108272"
        },
        {
          "label": "Portik et al. (2023), frog species phylogeny",
          "url": "https://www.sciencedirect.com/science/article/pii/S1055790323002075"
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
        },
        {
          "label": "Zhou et al. (2021), platypus and echidna genomes, figure 1A",
          "url": "https://www.nature.com/articles/s41586-020-03039-0"
        },
        {
          "label": "Meredith et al. (2009), diprotodontian marsupial phylogeny",
          "url": "https://pubmed.ncbi.nlm.nih.gov/19249373/"
        },
        {
          "label": "Christmas et al. (2023), placental mammal relationships, figure 1",
          "url": "https://doi.org/10.1126/science.abn3943"
        },
        {
          "label": "Yoo et al. (2025), complete ape genomes",
          "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC12058530/"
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
      "explanation": "A hyena shares a more recent ancestor with a lion or tiger than with a wolf. The harbor seal joins the wolf and fox on the other major branch of Carnivora. The expanded roster also includes Striped hyena, Leopard, Red panda.",
      "source": {
        "label": "Eizirik et al. (2010), carnivoran phylogeny",
        "url": "https://doi.org/10.1016/j.ympev.2010.01.033"
      },
      "sources": [
        {
          "label": "Armstrong et al. (2020), lion genome and felid phylogeny",
          "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC6950864/"
        },
        {
          "label": "Christmas et al. (2023), placental mammal phylogeny, figure 1B",
          "url": "https://si.biostat.washington.edu/sites/default/files/modules/Christmas%20et%20al%202023%20Evolutionary%20constraint%20and%20innovation%20across%20hundreds%20of%20placental%20mammals.pdf#page=4"
        },
        {
          "label": "Crawford et al. (2012), turtle and archosaur relationships",
          "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC3440978/"
        },
        {
          "label": "Lartillot and Philippe (2008), bilaterian phylogeny",
          "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC2615818/"
        },
        {
          "label": "How bats took flight, a review",
          "url": "https://onlinelibrary.wiley.com/doi/full/10.1111/mam.12211"
        },
        {
          "label": "Prum et al. (2015), bird phylogeny",
          "url": "https://prumlab.yale.edu/sites/default/files/prum_et_al_2015.pdf#page=4"
        },
        {
          "label": "Hime et al. (2021), amphibian phylogenomics",
          "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC7823230/"
        },
        {
          "label": "Eizirik et al. (2010), nuclear carnivoran phylogeny, figure 2",
          "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC7034395/"
        },
        {
          "label": "Johnson et al. (2006), relationships among living cats, figure 1",
          "url": "https://pubmed.ncbi.nlm.nih.gov/16400146/"
        },
        {
          "label": "Christmas et al. (2023), placental mammal phylogeny, figure 1B",
          "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC10250106/"
        },
        {
          "label": "McGowen et al. (2020), cetacean phylogeny",
          "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC7164366/"
        },
        {
          "label": "Rio and Mannion (2021), the relationship of the two gharials",
          "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC8428266/"
        },
        {
          "label": "Stewart and Wiens (2025), salamander species phylogeny",
          "url": "https://doi.org/10.1016/j.ympev.2024.108272"
        },
        {
          "label": "Portik et al. (2023), frog species phylogeny",
          "url": "https://www.sciencedirect.com/science/article/pii/S1055790323002075"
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
        },
        {
          "label": "Zhou et al. (2021), platypus and echidna genomes, figure 1A",
          "url": "https://www.nature.com/articles/s41586-020-03039-0"
        },
        {
          "label": "Meredith et al. (2009), diprotodontian marsupial phylogeny",
          "url": "https://pubmed.ncbi.nlm.nih.gov/19249373/"
        },
        {
          "label": "Christmas et al. (2023), placental mammal relationships, figure 1",
          "url": "https://doi.org/10.1126/science.abn3943"
        },
        {
          "label": "Yoo et al. (2025), complete ape genomes",
          "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC12058530/"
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
            "mammal-sheep",
            "mammal-goat"
          ],
          [
            "cattle",
            [
              "hippo",
              "orca"
            ]
          ]
        ]
      ],
      "explanation": "Horses and zebras belong to the same genus. Rhinoceroses are closer to both than cattle, sheep, or goats are. The expanded roster also includes South American tapir, Pygmy hippopotamus, Orca.",
      "source": {
        "label": "Christmas et al. (2023), placental mammal phylogeny, figure 1B",
        "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC10250106/"
      },
      "sources": [
        {
          "label": "Steiner and Ryder (2011), phylogeny of odd-toed ungulates",
          "url": "https://academic.oup.com/zoolinnean/article/163/4/1289/2626600"
        },
        {
          "label": "Christmas et al. (2023), placental mammal phylogeny, figure 1B",
          "url": "https://si.biostat.washington.edu/sites/default/files/modules/Christmas%20et%20al%202023%20Evolutionary%20constraint%20and%20innovation%20across%20hundreds%20of%20placental%20mammals.pdf#page=4"
        },
        {
          "label": "Crawford et al. (2012), turtle and archosaur relationships",
          "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC3440978/"
        },
        {
          "label": "Lartillot and Philippe (2008), bilaterian phylogeny",
          "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC2615818/"
        },
        {
          "label": "How bats took flight, a review",
          "url": "https://onlinelibrary.wiley.com/doi/full/10.1111/mam.12211"
        },
        {
          "label": "Prum et al. (2015), bird phylogeny",
          "url": "https://prumlab.yale.edu/sites/default/files/prum_et_al_2015.pdf#page=4"
        },
        {
          "label": "Hime et al. (2021), amphibian phylogenomics",
          "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC7823230/"
        },
        {
          "label": "Armstrong et al. (2020), lion genome and felid phylogeny",
          "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC6950864/"
        },
        {
          "label": "Eizirik et al. (2010), nuclear carnivoran phylogeny, figure 2",
          "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC7034395/"
        },
        {
          "label": "Johnson et al. (2006), relationships among living cats, figure 1",
          "url": "https://pubmed.ncbi.nlm.nih.gov/16400146/"
        },
        {
          "label": "Eizirik et al. (2010), carnivoran phylogeny",
          "url": "https://doi.org/10.1016/j.ympev.2010.01.033"
        },
        {
          "label": "McGowen et al. (2020), cetacean phylogeny",
          "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC7164366/"
        },
        {
          "label": "Rio and Mannion (2021), the relationship of the two gharials",
          "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC8428266/"
        },
        {
          "label": "Stewart and Wiens (2025), salamander species phylogeny",
          "url": "https://doi.org/10.1016/j.ympev.2024.108272"
        },
        {
          "label": "Portik et al. (2023), frog species phylogeny",
          "url": "https://www.sciencedirect.com/science/article/pii/S1055790323002075"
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
        },
        {
          "label": "Zhou et al. (2021), platypus and echidna genomes, figure 1A",
          "url": "https://www.nature.com/articles/s41586-020-03039-0"
        },
        {
          "label": "Meredith et al. (2009), diprotodontian marsupial phylogeny",
          "url": "https://pubmed.ncbi.nlm.nih.gov/19249373/"
        },
        {
          "label": "Christmas et al. (2023), placental mammal relationships, figure 1",
          "url": "https://doi.org/10.1126/science.abn3943"
        },
        {
          "label": "Yoo et al. (2025), complete ape genomes",
          "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC12058530/"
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
      "explanation": "Koalas and sugar gliders are marsupials. The flying squirrel belongs with the primates on a separate branch, and the echidna is the only egg-laying mammal shown. The expanded roster also includes Platypus, Sumatran orangutan.",
      "source": {
        "label": "Zhou et al. (2021), platypus and echidna genomes, figure 1A",
        "url": "https://www.nature.com/articles/s41586-020-03039-0"
      },
      "sources": [
        {
          "label": "Meredith et al. (2009), diprotodontian marsupial phylogeny",
          "url": "https://pubmed.ncbi.nlm.nih.gov/19249373/"
        },
        {
          "label": "Christmas et al. (2023), placental mammal relationships, figure 1",
          "url": "https://doi.org/10.1126/science.abn3943"
        },
        {
          "label": "Yoo et al. (2025), complete ape genomes",
          "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC12058530/"
        },
        {
          "label": "Armstrong et al. (2020), lion genome and felid phylogeny",
          "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC6950864/"
        },
        {
          "label": "Eizirik et al. (2010), nuclear carnivoran phylogeny, figure 2",
          "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC7034395/"
        },
        {
          "label": "Johnson et al. (2006), relationships among living cats, figure 1",
          "url": "https://pubmed.ncbi.nlm.nih.gov/16400146/"
        },
        {
          "label": "Eizirik et al. (2010), carnivoran phylogeny",
          "url": "https://doi.org/10.1016/j.ympev.2010.01.033"
        },
        {
          "label": "Christmas et al. (2023), placental mammal phylogeny, figure 1B",
          "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC10250106/"
        },
        {
          "label": "McGowen et al. (2020), cetacean phylogeny",
          "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC7164366/"
        },
        {
          "label": "Rio and Mannion (2021), the relationship of the two gharials",
          "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC8428266/"
        },
        {
          "label": "Stewart and Wiens (2025), salamander species phylogeny",
          "url": "https://doi.org/10.1016/j.ympev.2024.108272"
        },
        {
          "label": "Portik et al. (2023), frog species phylogeny",
          "url": "https://www.sciencedirect.com/science/article/pii/S1055790323002075"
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
        },
        {
          "label": "Christmas et al. (2023), placental mammal phylogeny, figure 1B",
          "url": "https://si.biostat.washington.edu/sites/default/files/modules/Christmas%20et%20al%202023%20Evolutionary%20constraint%20and%20innovation%20across%20hundreds%20of%20placental%20mammals.pdf#page=4"
        },
        {
          "label": "Lartillot and Philippe (2008), bilaterian phylogeny",
          "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC2615818/"
        },
        {
          "label": "How bats took flight, a review",
          "url": "https://onlinelibrary.wiley.com/doi/full/10.1111/mam.12211"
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
      "explanation": "The bald eagle and red-tailed hawk share a family. The wolf and bear sit on one branch of Carnivora, while the lynx belongs on the cat branch. The expanded roster also includes Mallard, Zebra finch.",
      "source": {
        "label": "Stiller et al. (2024), bird family phylogeny, figure 1",
        "url": "https://www.nature.com/articles/s41586-024-07323-1#Fig1"
      },
      "sources": [
        {
          "label": "Eizirik et al. (2010), carnivoran phylogeny",
          "url": "https://doi.org/10.1016/j.ympev.2010.01.033"
        },
        {
          "label": "Christmas et al. (2023), placental mammal phylogeny, figure 1B",
          "url": "https://si.biostat.washington.edu/sites/default/files/modules/Christmas%20et%20al%202023%20Evolutionary%20constraint%20and%20innovation%20across%20hundreds%20of%20placental%20mammals.pdf#page=4"
        },
        {
          "label": "Crawford et al. (2012), turtle and archosaur relationships",
          "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC3440978/"
        },
        {
          "label": "Lartillot and Philippe (2008), bilaterian phylogeny",
          "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC2615818/"
        },
        {
          "label": "How bats took flight, a review",
          "url": "https://onlinelibrary.wiley.com/doi/full/10.1111/mam.12211"
        },
        {
          "label": "Prum et al. (2015), bird phylogeny",
          "url": "https://prumlab.yale.edu/sites/default/files/prum_et_al_2015.pdf#page=4"
        },
        {
          "label": "Hime et al. (2021), amphibian phylogenomics",
          "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC7823230/"
        },
        {
          "label": "Armstrong et al. (2020), lion genome and felid phylogeny",
          "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC6950864/"
        },
        {
          "label": "Eizirik et al. (2010), nuclear carnivoran phylogeny, figure 2",
          "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC7034395/"
        },
        {
          "label": "Johnson et al. (2006), relationships among living cats, figure 1",
          "url": "https://pubmed.ncbi.nlm.nih.gov/16400146/"
        },
        {
          "label": "Christmas et al. (2023), placental mammal phylogeny, figure 1B",
          "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC10250106/"
        },
        {
          "label": "McGowen et al. (2020), cetacean phylogeny",
          "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC7164366/"
        },
        {
          "label": "Sun et al. (2017), waterfowl phylogeny",
          "url": "https://doi.org/10.1371/journal.pone.0184529"
        },
        {
          "label": "Waterfowl genome phylogeny (2026), including geese and swans",
          "url": "https://doi.org/10.1093/molbev/msag018"
        },
        {
          "label": "Pan et al. (2021), mitogenome phylogeny of living crocodilians",
          "url": "https://academic.oup.com/zoolinnean/article-abstract/191/4/1075/5868621"
        },
        {
          "label": "Rio and Mannion (2021), the relationship of the two gharials",
          "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC8428266/"
        },
        {
          "label": "Roos et al. (2007), mitogenomic phylogeny of crocodilians including dwarf caimans",
          "url": "https://pubmed.ncbi.nlm.nih.gov/17719245/"
        },
        {
          "label": "Stewart and Wiens (2025), salamander species phylogeny",
          "url": "https://doi.org/10.1016/j.ympev.2024.108272"
        },
        {
          "label": "Portik et al. (2023), frog species phylogeny",
          "url": "https://www.sciencedirect.com/science/article/pii/S1055790323002075"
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
        },
        {
          "label": "Zhou et al. (2021), platypus and echidna genomes, figure 1A",
          "url": "https://www.nature.com/articles/s41586-020-03039-0"
        },
        {
          "label": "Meredith et al. (2009), diprotodontian marsupial phylogeny",
          "url": "https://pubmed.ncbi.nlm.nih.gov/19249373/"
        },
        {
          "label": "Christmas et al. (2023), placental mammal relationships, figure 1",
          "url": "https://doi.org/10.1126/science.abn3943"
        },
        {
          "label": "Yoo et al. (2025), complete ape genomes",
          "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC12058530/"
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
      "explanation": "The swan and goose share a more recent ancestor with each other than either does with the mallard. Turkeys and red junglefowl together form the other major branch of the group that includes ducks and landfowl. The expanded roster also includes Wood duck, Greylag goose, Bald eagle.",
      "source": {
        "label": "Stiller et al. (2024), bird family phylogeny, figure 1",
        "url": "https://www.nature.com/articles/s41586-024-07323-1#Fig1"
      },
      "sources": [
        {
          "label": "Waterfowl genome phylogeny (2026), including geese and swans",
          "url": "https://doi.org/10.1093/molbev/msag018"
        },
        {
          "label": "Sun et al. (2017), waterfowl phylogeny",
          "url": "https://doi.org/10.1371/journal.pone.0184529"
        },
        {
          "label": "Pan et al. (2021), mitogenome phylogeny of living crocodilians",
          "url": "https://academic.oup.com/zoolinnean/article-abstract/191/4/1075/5868621"
        },
        {
          "label": "Roos et al. (2007), mitogenomic phylogeny of crocodilians including dwarf caimans",
          "url": "https://pubmed.ncbi.nlm.nih.gov/17719245/"
        },
        {
          "label": "Crawford et al. (2012), turtle and archosaur relationships",
          "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC3440978/"
        },
        {
          "label": "Prum et al. (2015), bird phylogeny",
          "url": "https://prumlab.yale.edu/sites/default/files/prum_et_al_2015.pdf#page=4"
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
      "explanation": "Rice, oats, wheat, and maize are grasses. Tomato and bell pepper sit together on the other branch, with cabbage as their more distant relative. The expanded roster also includes Sorghum, Barley.",
      "source": {
        "label": "Angiosperm Phylogeny Group (2016), flowering plant relationships",
        "url": "https://repository.naturalis.nl/pub/801236/APG-IV-A.pdf#page=4"
      },
      "sources": [
        {
          "label": "Grass Phylogeny Working Group III (2025), nuclear phylogeny of grasses",
          "url": "https://nph.onlinelibrary.wiley.com/doi/full/10.1111/nph.20263"
        },
        {
          "label": "Deanna et al. (2026), phylogeny of the nightshade family",
          "url": "https://onlinelibrary.wiley.com/doi/full/10.1002/tax.70129"
        },
        {
          "label": "Ran et al. (2018), seed plant phylogeny",
          "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC6030518/"
        },
        {
          "label": "One Thousand Plant Transcriptomes Initiative (2019), green plant phylogeny",
          "url": "https://www.nature.com/articles/s41586-019-1693-2"
        },
        {
          "label": "S?rkinen et al. (2013), nightshade phylogeny",
          "url": "https://pubmed.ncbi.nlm.nih.gov/24283922/"
        },
        {
          "label": "Soreng et al. (2017), phylogenetic classification of grasses",
          "url": "https://onlinelibrary.wiley.com/doi/full/10.1111/jse.12262"
        },
        {
          "label": "Angiosperm Phylogeny Group (2026), flowering plant classification",
          "url": "https://onlinelibrary.wiley.com/doi/10.1111/jse.70096"
        },
        {
          "label": "Grass Phylogeny Working Group III (2025), grass phylogeny",
          "url": "https://doi.org/10.1111/nph.20263"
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
      "explanation": "The fern lineage branches off before the seed plants. Pine and ginkgo are gymnosperms, while maize, tomato, and cabbage are flowering plants. The expanded roster also includes Sorghum, Potato, Common liverwort.",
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
          "label": "Angiosperm Phylogeny Group (2016), flowering plant relationships",
          "url": "https://repository.naturalis.nl/pub/801236/APG-IV-A.pdf#page=4"
        },
        {
          "label": "S?rkinen et al. (2013), nightshade phylogeny",
          "url": "https://pubmed.ncbi.nlm.nih.gov/24283922/"
        },
        {
          "label": "Grass Phylogeny Working Group III (2025), nuclear phylogeny of grasses",
          "url": "https://nph.onlinelibrary.wiley.com/doi/full/10.1111/nph.20263"
        },
        {
          "label": "Soreng et al. (2017), phylogenetic classification of grasses",
          "url": "https://onlinelibrary.wiley.com/doi/full/10.1111/jse.12262"
        },
        {
          "label": "Deanna et al. (2026), phylogeny of the nightshade family",
          "url": "https://onlinelibrary.wiley.com/doi/full/10.1002/tax.70129"
        },
        {
          "label": "Angiosperm Phylogeny Group (2026), flowering plant classification",
          "url": "https://onlinelibrary.wiley.com/doi/10.1111/jse.70096"
        },
        {
          "label": "Grass Phylogeny Working Group III (2025), grass phylogeny",
          "url": "https://doi.org/10.1111/nph.20263"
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
      "explanation": "Crocodiles and alligators are closer to each other than to a turtle. Among the mammals, the hippo shares a more recent ancestor with the dolphin than with the rhinoceros. The expanded roster also includes Chinese alligator, South American tapir, Orca.",
      "source": {
        "label": "Crawford et al. (2012), turtle phylogeny",
        "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC3440978/"
      },
      "sources": [
        {
          "label": "Pan et al. (2021), mitogenome phylogeny of living crocodilians",
          "url": "https://academic.oup.com/zoolinnean/article-abstract/191/4/1075/5868621"
        },
        {
          "label": "Christmas et al. (2023), placental mammal relationships, figure 1",
          "url": "https://doi.org/10.1126/science.abn3943"
        },
        {
          "label": "McGowen et al. (2020), cetacean phylogeny",
          "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC7164366/"
        },
        {
          "label": "Christmas et al. (2023), placental mammal phylogeny, figure 1B",
          "url": "https://si.biostat.washington.edu/sites/default/files/modules/Christmas%20et%20al%202023%20Evolutionary%20constraint%20and%20innovation%20across%20hundreds%20of%20placental%20mammals.pdf#page=4"
        },
        {
          "label": "Lartillot and Philippe (2008), bilaterian phylogeny",
          "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC2615818/"
        },
        {
          "label": "How bats took flight, a review",
          "url": "https://onlinelibrary.wiley.com/doi/full/10.1111/mam.12211"
        },
        {
          "label": "Prum et al. (2015), bird phylogeny",
          "url": "https://prumlab.yale.edu/sites/default/files/prum_et_al_2015.pdf#page=4"
        },
        {
          "label": "Hime et al. (2021), amphibian phylogenomics",
          "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC7823230/"
        },
        {
          "label": "Armstrong et al. (2020), lion genome and felid phylogeny",
          "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC6950864/"
        },
        {
          "label": "Eizirik et al. (2010), nuclear carnivoran phylogeny, figure 2",
          "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC7034395/"
        },
        {
          "label": "Johnson et al. (2006), relationships among living cats, figure 1",
          "url": "https://pubmed.ncbi.nlm.nih.gov/16400146/"
        },
        {
          "label": "Eizirik et al. (2010), carnivoran phylogeny",
          "url": "https://doi.org/10.1016/j.ympev.2010.01.033"
        },
        {
          "label": "Christmas et al. (2023), placental mammal phylogeny, figure 1B",
          "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC10250106/"
        },
        {
          "label": "Stiller et al. (2024), bird family phylogeny, figure 1",
          "url": "https://www.nature.com/articles/s41586-024-07323-1#Fig1"
        },
        {
          "label": "Sun et al. (2017), waterfowl phylogeny",
          "url": "https://doi.org/10.1371/journal.pone.0184529"
        },
        {
          "label": "Waterfowl genome phylogeny (2026), including geese and swans",
          "url": "https://doi.org/10.1093/molbev/msag018"
        },
        {
          "label": "Rio and Mannion (2021), the relationship of the two gharials",
          "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC8428266/"
        },
        {
          "label": "Roos et al. (2007), mitogenomic phylogeny of crocodilians including dwarf caimans",
          "url": "https://pubmed.ncbi.nlm.nih.gov/17719245/"
        },
        {
          "label": "Stewart and Wiens (2025), salamander species phylogeny",
          "url": "https://doi.org/10.1016/j.ympev.2024.108272"
        },
        {
          "label": "Portik et al. (2023), frog species phylogeny",
          "url": "https://www.sciencedirect.com/science/article/pii/S1055790323002075"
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
        },
        {
          "label": "Zhou et al. (2021), platypus and echidna genomes, figure 1A",
          "url": "https://www.nature.com/articles/s41586-020-03039-0"
        },
        {
          "label": "Meredith et al. (2009), diprotodontian marsupial phylogeny",
          "url": "https://pubmed.ncbi.nlm.nih.gov/19249373/"
        },
        {
          "label": "Yoo et al. (2025), complete ape genomes",
          "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC12058530/"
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
      "explanation": "The Japanese giant salamander branches off before the axolotl and newt split. On the frog branch, the fire-bellied toad is an earlier split than the common toad and tree frog. The expanded roster also includes Hellbender, Eastern tiger salamander, Fire salamander.",
      "source": {
        "label": "Portik et al. (2023), frog species phylogeny",
        "url": "https://www.sciencedirect.com/science/article/pii/S1055790323002075"
      },
      "sources": [
        {
          "label": "Stewart and Wiens (2025), salamander species phylogeny",
          "url": "https://doi.org/10.1016/j.ympev.2024.108272"
        },
        {
          "label": "Christmas et al. (2023), placental mammal phylogeny, figure 1B",
          "url": "https://si.biostat.washington.edu/sites/default/files/modules/Christmas%20et%20al%202023%20Evolutionary%20constraint%20and%20innovation%20across%20hundreds%20of%20placental%20mammals.pdf#page=4"
        },
        {
          "label": "Crawford et al. (2012), turtle and archosaur relationships",
          "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC3440978/"
        },
        {
          "label": "Lartillot and Philippe (2008), bilaterian phylogeny",
          "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC2615818/"
        },
        {
          "label": "How bats took flight, a review",
          "url": "https://onlinelibrary.wiley.com/doi/full/10.1111/mam.12211"
        },
        {
          "label": "Prum et al. (2015), bird phylogeny",
          "url": "https://prumlab.yale.edu/sites/default/files/prum_et_al_2015.pdf#page=4"
        },
        {
          "label": "Hime et al. (2021), amphibian phylogenomics",
          "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC7823230/"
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
      "explanation": "The giant ground sloth shares a more recent ancestor with the brown-throated sloth than with Hoffmann’s two-toed sloth. On the other branch, the woolly mammoth and Asian elephant share a more recent ancestor with each other than either does with the manatee. The expanded roster also includes Darwin’s ground sloth, American mastodon.",
      "source": {
        "label": "Delsuc et al. (2019), sloth evolutionary history from ancient mitochondrial genomes",
        "url": "https://pubmed.ncbi.nlm.nih.gov/31178321/"
      },
      "sources": [
        {
          "label": "Christmas et al. (2023), placental mammal relationships, figure 1",
          "url": "https://doi.org/10.1126/science.abn3943"
        },
        {
          "label": "Palkopoulou et al. (2018), genomes of extinct and living elephants, Figure 1",
          "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC5856550/"
        },
        {
          "label": "Presslee et al. (2019), sloth relationships from ancient collagen",
          "url": "https://www.nature.com/articles/s41559-019-0909-z"
        },
        {
          "label": "Christmas et al. (2023), placental mammal phylogeny, figure 1B",
          "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC10250106/"
        },
        {
          "label": "Armstrong et al. (2020), lion genome and felid phylogeny",
          "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC6950864/"
        },
        {
          "label": "Eizirik et al. (2010), nuclear carnivoran phylogeny, figure 2",
          "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC7034395/"
        },
        {
          "label": "Johnson et al. (2006), relationships among living cats, figure 1",
          "url": "https://pubmed.ncbi.nlm.nih.gov/16400146/"
        },
        {
          "label": "Eizirik et al. (2010), carnivoran phylogeny",
          "url": "https://doi.org/10.1016/j.ympev.2010.01.033"
        },
        {
          "label": "McGowen et al. (2020), cetacean phylogeny",
          "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC7164366/"
        },
        {
          "label": "Rio and Mannion (2021), the relationship of the two gharials",
          "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC8428266/"
        },
        {
          "label": "Stewart and Wiens (2025), salamander species phylogeny",
          "url": "https://doi.org/10.1016/j.ympev.2024.108272"
        },
        {
          "label": "Portik et al. (2023), frog species phylogeny",
          "url": "https://www.sciencedirect.com/science/article/pii/S1055790323002075"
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
        },
        {
          "label": "Zhou et al. (2021), platypus and echidna genomes, figure 1A",
          "url": "https://www.nature.com/articles/s41586-020-03039-0"
        },
        {
          "label": "Meredith et al. (2009), diprotodontian marsupial phylogeny",
          "url": "https://pubmed.ncbi.nlm.nih.gov/19249373/"
        },
        {
          "label": "Yoo et al. (2025), complete ape genomes",
          "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC12058530/"
        },
        {
          "label": "Christmas et al. (2023), placental mammal phylogeny, figure 1B",
          "url": "https://si.biostat.washington.edu/sites/default/files/modules/Christmas%20et%20al%202023%20Evolutionary%20constraint%20and%20innovation%20across%20hundreds%20of%20placental%20mammals.pdf#page=4"
        },
        {
          "label": "Lartillot and Philippe (2008), bilaterian phylogeny",
          "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC2615818/"
        },
        {
          "label": "How bats took flight, a review",
          "url": "https://onlinelibrary.wiley.com/doi/full/10.1111/mam.12211"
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
      "explanation": "The gharial and false gharial share a more recent ancestor than either does with the saltwater crocodile. The American alligator and spectacled caiman group together. The expanded roster also includes Cuvier’s dwarf caiman, Chinese alligator, Wood duck.",
      "source": {
        "label": "Pan et al. (2021), mitogenome phylogeny of living crocodilians",
        "url": "https://academic.oup.com/zoolinnean/article-abstract/191/4/1075/5868621"
      },
      "sources": [
        {
          "label": "Crawford et al. (2012), turtle and archosaur relationships",
          "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC3440978/"
        },
        {
          "label": "Stiller et al. (2024), bird family phylogeny, figure 1",
          "url": "https://www.nature.com/articles/s41586-024-07323-1#Fig1"
        },
        {
          "label": "Sun et al. (2017), waterfowl phylogeny",
          "url": "https://doi.org/10.1371/journal.pone.0184529"
        },
        {
          "label": "Waterfowl genome phylogeny (2026), including geese and swans",
          "url": "https://doi.org/10.1093/molbev/msag018"
        },
        {
          "label": "Roos et al. (2007), mitogenomic phylogeny of crocodilians including dwarf caimans",
          "url": "https://pubmed.ncbi.nlm.nih.gov/17719245/"
        },
        {
          "label": "Prum et al. (2015), bird phylogeny",
          "url": "https://prumlab.yale.edu/sites/default/files/prum_et_al_2015.pdf#page=4"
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
      "explanation": "Maize and sorghum share a more recent ancestor with each other than either does with rice or barley. Tobacco and bell pepper are both nightshades, and together they share a more recent ancestor than either does with cabbage. The expanded roster also includes Bread wheat, Common oat.",
      "source": {
        "label": "Angiosperm Phylogeny Group (2016), flowering plant relationships",
        "url": "https://repository.naturalis.nl/pub/801236/APG-IV-A.pdf#page=4"
      },
      "sources": [
        {
          "label": "Grass Phylogeny Working Group III (2025), nuclear phylogeny of grasses",
          "url": "https://nph.onlinelibrary.wiley.com/doi/full/10.1111/nph.20263"
        },
        {
          "label": "Deanna et al. (2026), phylogeny of the nightshade family",
          "url": "https://onlinelibrary.wiley.com/doi/full/10.1002/tax.70129"
        },
        {
          "label": "Ran et al. (2018), seed plant phylogeny",
          "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC6030518/"
        },
        {
          "label": "One Thousand Plant Transcriptomes Initiative (2019), green plant phylogeny",
          "url": "https://www.nature.com/articles/s41586-019-1693-2"
        },
        {
          "label": "S?rkinen et al. (2013), nightshade phylogeny",
          "url": "https://pubmed.ncbi.nlm.nih.gov/24283922/"
        },
        {
          "label": "Soreng et al. (2017), phylogenetic classification of grasses",
          "url": "https://onlinelibrary.wiley.com/doi/full/10.1111/jse.12262"
        },
        {
          "label": "Angiosperm Phylogeny Group (2026), flowering plant classification",
          "url": "https://onlinelibrary.wiley.com/doi/10.1111/jse.70096"
        },
        {
          "label": "Grass Phylogeny Working Group III (2025), grass phylogeny",
          "url": "https://doi.org/10.1111/nph.20263"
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
      "explanation": "The giant panda is a bear. The red panda instead joins the raccoon and otter on the mustelidan branch; the raccoon and otter share the more recent sampled ancestor. Seals join that branch before the bears do. The expanded roster also includes Red fox, Gray wolf, Striped hyena.",
      "source": {
        "label": "Eizirik et al. (2010), carnivoran phylogeny",
        "url": "https://doi.org/10.1016/j.ympev.2010.01.033"
      },
      "sources": [
        {
          "label": "Christmas et al. (2023), placental mammal phylogeny, figure 1B",
          "url": "https://si.biostat.washington.edu/sites/default/files/modules/Christmas%20et%20al%202023%20Evolutionary%20constraint%20and%20innovation%20across%20hundreds%20of%20placental%20mammals.pdf#page=4"
        },
        {
          "label": "Crawford et al. (2012), turtle and archosaur relationships",
          "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC3440978/"
        },
        {
          "label": "Lartillot and Philippe (2008), bilaterian phylogeny",
          "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC2615818/"
        },
        {
          "label": "How bats took flight, a review",
          "url": "https://onlinelibrary.wiley.com/doi/full/10.1111/mam.12211"
        },
        {
          "label": "Prum et al. (2015), bird phylogeny",
          "url": "https://prumlab.yale.edu/sites/default/files/prum_et_al_2015.pdf#page=4"
        },
        {
          "label": "Hime et al. (2021), amphibian phylogenomics",
          "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC7823230/"
        },
        {
          "label": "Armstrong et al. (2020), lion genome and felid phylogeny",
          "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC6950864/"
        },
        {
          "label": "Eizirik et al. (2010), nuclear carnivoran phylogeny, figure 2",
          "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC7034395/"
        },
        {
          "label": "Johnson et al. (2006), relationships among living cats, figure 1",
          "url": "https://pubmed.ncbi.nlm.nih.gov/16400146/"
        },
        {
          "label": "Christmas et al. (2023), placental mammal phylogeny, figure 1B",
          "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC10250106/"
        },
        {
          "label": "McGowen et al. (2020), cetacean phylogeny",
          "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC7164366/"
        },
        {
          "label": "Rio and Mannion (2021), the relationship of the two gharials",
          "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC8428266/"
        },
        {
          "label": "Stewart and Wiens (2025), salamander species phylogeny",
          "url": "https://doi.org/10.1016/j.ympev.2024.108272"
        },
        {
          "label": "Portik et al. (2023), frog species phylogeny",
          "url": "https://www.sciencedirect.com/science/article/pii/S1055790323002075"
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
        },
        {
          "label": "Zhou et al. (2021), platypus and echidna genomes, figure 1A",
          "url": "https://www.nature.com/articles/s41586-020-03039-0"
        },
        {
          "label": "Meredith et al. (2009), diprotodontian marsupial phylogeny",
          "url": "https://pubmed.ncbi.nlm.nih.gov/19249373/"
        },
        {
          "label": "Christmas et al. (2023), placental mammal relationships, figure 1",
          "url": "https://doi.org/10.1126/science.abn3943"
        },
        {
          "label": "Yoo et al. (2025), complete ape genomes",
          "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC12058530/"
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
      "explanation": "The hyenas are the closest sampled relatives of the cats. Within Panthera, the tiger branches before the lion and leopard pair. Among the smaller-cat lineages, the puma and cheetah are closer to each other than to the lynx. The expanded roster also includes Red fox.",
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
          "label": "Johnson et al. (2006), relationships among living cats, figure 1",
          "url": "https://pubmed.ncbi.nlm.nih.gov/16400146/"
        },
        {
          "label": "Christmas et al. (2023), placental mammal phylogeny, figure 1B",
          "url": "https://si.biostat.washington.edu/sites/default/files/modules/Christmas%20et%20al%202023%20Evolutionary%20constraint%20and%20innovation%20across%20hundreds%20of%20placental%20mammals.pdf#page=4"
        },
        {
          "label": "Crawford et al. (2012), turtle and archosaur relationships",
          "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC3440978/"
        },
        {
          "label": "Lartillot and Philippe (2008), bilaterian phylogeny",
          "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC2615818/"
        },
        {
          "label": "How bats took flight, a review",
          "url": "https://onlinelibrary.wiley.com/doi/full/10.1111/mam.12211"
        },
        {
          "label": "Prum et al. (2015), bird phylogeny",
          "url": "https://prumlab.yale.edu/sites/default/files/prum_et_al_2015.pdf#page=4"
        },
        {
          "label": "Hime et al. (2021), amphibian phylogenomics",
          "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC7823230/"
        },
        {
          "label": "Eizirik et al. (2010), carnivoran phylogeny",
          "url": "https://doi.org/10.1016/j.ympev.2010.01.033"
        },
        {
          "label": "Christmas et al. (2023), placental mammal phylogeny, figure 1B",
          "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC10250106/"
        },
        {
          "label": "McGowen et al. (2020), cetacean phylogeny",
          "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC7164366/"
        },
        {
          "label": "Rio and Mannion (2021), the relationship of the two gharials",
          "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC8428266/"
        },
        {
          "label": "Stewart and Wiens (2025), salamander species phylogeny",
          "url": "https://doi.org/10.1016/j.ympev.2024.108272"
        },
        {
          "label": "Portik et al. (2023), frog species phylogeny",
          "url": "https://www.sciencedirect.com/science/article/pii/S1055790323002075"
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
        },
        {
          "label": "Zhou et al. (2021), platypus and echidna genomes, figure 1A",
          "url": "https://www.nature.com/articles/s41586-020-03039-0"
        },
        {
          "label": "Meredith et al. (2009), diprotodontian marsupial phylogeny",
          "url": "https://pubmed.ncbi.nlm.nih.gov/19249373/"
        },
        {
          "label": "Christmas et al. (2023), placental mammal relationships, figure 1",
          "url": "https://doi.org/10.1126/science.abn3943"
        },
        {
          "label": "Yoo et al. (2025), complete ape genomes",
          "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC12058530/"
        }
      ]
    }
  ],
  [
    "hard-galloanseres",
    {
      "id": "hard-galloanseres",
      "title": "Webbed feet and scratching feet",
      "species": [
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
          "id": "xb-greylag",
          "common": "Greylag goose",
          "scientific": "Anser anser"
        },
        {
          "id": "narrow-ostrich",
          "common": "Common ostrich",
          "scientific": "Struthio camelus"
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
      "explanation": "Landfowl form one branch and waterfowl the other. The wood duck and mallard both belong to Anatinae. The swan joins the two geese in Anserinae, with the two geese forming the closest pair in that group. The expanded roster also includes Common ostrich, Bald eagle.",
      "source": {
        "label": "Sun et al. (2017), waterfowl phylogeny",
        "url": "https://doi.org/10.1371/journal.pone.0184529"
      },
      "sources": [
        {
          "label": "Waterfowl genome phylogeny (2026), including geese and swans",
          "url": "https://doi.org/10.1093/molbev/msag018"
        },
        {
          "label": "Stiller et al. (2024), bird family phylogeny, figure 1",
          "url": "https://www.nature.com/articles/s41586-024-07323-1#Fig1"
        },
        {
          "label": "Pan et al. (2021), mitogenome phylogeny of living crocodilians",
          "url": "https://academic.oup.com/zoolinnean/article-abstract/191/4/1075/5868621"
        },
        {
          "label": "Roos et al. (2007), mitogenomic phylogeny of crocodilians including dwarf caimans",
          "url": "https://pubmed.ncbi.nlm.nih.gov/17719245/"
        },
        {
          "label": "Crawford et al. (2012), turtle and archosaur relationships",
          "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC3440978/"
        },
        {
          "label": "Prum et al. (2015), bird phylogeny",
          "url": "https://prumlab.yale.edu/sites/default/files/prum_et_al_2015.pdf#page=4"
        }
      ]
    }
  ],
  [
    "hard-crocodylia",
    {
      "id": "hard-crocodylia",
      "title": "Seven crocodilian faces",
      "species": [
        {
          "id": "narrow-caiman",
          "common": "Spectacled caiman",
          "scientific": "Caiman crocodilus"
        },
        {
          "id": "narrow-chinese-alligator",
          "common": "Chinese alligator",
          "scientific": "Alligator sinensis"
        },
        {
          "id": "hard-dwarf-caiman",
          "common": "Cuvier’s dwarf caiman",
          "scientific": "Paleosuchus palpebrosus"
        },
        {
          "id": "narrow-gharial",
          "common": "Gharial",
          "scientific": "Gavialis gangeticus"
        },
        {
          "id": "alligator",
          "common": "American alligator",
          "scientific": "Alligator mississippiensis"
        },
        {
          "id": "narrow-crocodile",
          "common": "Saltwater crocodile",
          "scientific": "Crocodylus porosus"
        },
        {
          "id": "narrow-tomistoma",
          "common": "False gharial",
          "scientific": "Tomistoma schlegelii"
        },
        {
          "id": "turtle",
          "common": "Painted turtle",
          "scientific": "Chrysemys picta"
        },
        {
          "id": "narrow-ostrich",
          "common": "Common ostrich",
          "scientific": "Struthio camelus"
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
      "explanation": "The caimans and alligators are two branches of Alligatoridae. The long-snouted gharial and false gharial are closer to each other than to the saltwater crocodile. The crocodile and gharials share a branch separate from the alligators and caimans. The expanded roster also includes Painted turtle, Common ostrich.",
      "source": {
        "label": "Pan et al. (2021), mitogenome phylogeny of living crocodilians",
        "url": "https://academic.oup.com/zoolinnean/article-abstract/191/4/1075/5868621"
      },
      "sources": [
        {
          "label": "Rio and Mannion (2021), the relationship of the two gharials",
          "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC8428266/"
        },
        {
          "label": "Roos et al. (2007), mitogenomic phylogeny of crocodilians including dwarf caimans",
          "url": "https://pubmed.ncbi.nlm.nih.gov/17719245/"
        },
        {
          "label": "Crawford et al. (2012), turtle and archosaur relationships",
          "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC3440978/"
        },
        {
          "label": "Stiller et al. (2024), bird family phylogeny, figure 1",
          "url": "https://www.nature.com/articles/s41586-024-07323-1#Fig1"
        },
        {
          "label": "Sun et al. (2017), waterfowl phylogeny",
          "url": "https://doi.org/10.1371/journal.pone.0184529"
        },
        {
          "label": "Waterfowl genome phylogeny (2026), including geese and swans",
          "url": "https://doi.org/10.1093/molbev/msag018"
        },
        {
          "label": "Prum et al. (2015), bird phylogeny",
          "url": "https://prumlab.yale.edu/sites/default/files/prum_et_al_2015.pdf#page=4"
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
          "mammal-sheep",
          "mammal-goat"
        ],
        [
          "cattle",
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
      ]
    ],
    "explanation": "Horses and zebras share Equus; tapirs and rhinos share the other sampled odd-toed branch. Sheep and goats are close bovids, with cattle joining them. Hippos are closer to whales than to these ruminants. Orcas and dolphins are toothed whales, while blue and humpback whales are baleen whales.",
    "source": {
      "label": "Christmas et al. (2023), placental mammal phylogeny, figure 1B",
      "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC10250106/"
    },
    "sources": [
      {
        "label": "McGowen et al. (2020), cetacean phylogeny",
        "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC7164366/"
      },
      {
        "label": "Armstrong et al. (2020), lion genome and felid phylogeny",
        "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC6950864/"
      },
      {
        "label": "Eizirik et al. (2010), nuclear carnivoran phylogeny, figure 2",
        "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC7034395/"
      },
      {
        "label": "Johnson et al. (2006), relationships among living cats, figure 1",
        "url": "https://pubmed.ncbi.nlm.nih.gov/16400146/"
      },
      {
        "label": "Eizirik et al. (2010), carnivoran phylogeny",
        "url": "https://doi.org/10.1016/j.ympev.2010.01.033"
      },
      {
        "label": "Rio and Mannion (2021), the relationship of the two gharials",
        "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC8428266/"
      },
      {
        "label": "Stewart and Wiens (2025), salamander species phylogeny",
        "url": "https://doi.org/10.1016/j.ympev.2024.108272"
      },
      {
        "label": "Portik et al. (2023), frog species phylogeny",
        "url": "https://www.sciencedirect.com/science/article/pii/S1055790323002075"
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
      },
      {
        "label": "Zhou et al. (2021), platypus and echidna genomes, figure 1A",
        "url": "https://www.nature.com/articles/s41586-020-03039-0"
      },
      {
        "label": "Meredith et al. (2009), diprotodontian marsupial phylogeny",
        "url": "https://pubmed.ncbi.nlm.nih.gov/19249373/"
      },
      {
        "label": "Christmas et al. (2023), placental mammal relationships, figure 1",
        "url": "https://doi.org/10.1126/science.abn3943"
      },
      {
        "label": "Yoo et al. (2025), complete ape genomes",
        "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC12058530/"
      },
      {
        "label": "Christmas et al. (2023), placental mammal phylogeny, figure 1B",
        "url": "https://si.biostat.washington.edu/sites/default/files/modules/Christmas%20et%20al%202023%20Evolutionary%20constraint%20and%20innovation%20across%20hundreds%20of%20placental%20mammals.pdf#page=4"
      },
      {
        "label": "Lartillot and Philippe (2008), bilaterian phylogeny",
        "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC2615818/"
      },
      {
        "label": "How bats took flight, a review",
        "url": "https://onlinelibrary.wiley.com/doi/full/10.1111/mam.12211"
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
        "label": "Johnson et al. (2006), relationships among living cats, figure 1",
        "url": "https://pubmed.ncbi.nlm.nih.gov/16400146/"
      },
      {
        "label": "Eizirik et al. (2010), carnivoran phylogeny",
        "url": "https://doi.org/10.1016/j.ympev.2010.01.033"
      },
      {
        "label": "Christmas et al. (2023), placental mammal phylogeny, figure 1B",
        "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC10250106/"
      },
      {
        "label": "McGowen et al. (2020), cetacean phylogeny",
        "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC7164366/"
      },
      {
        "label": "Rio and Mannion (2021), the relationship of the two gharials",
        "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC8428266/"
      },
      {
        "label": "Stewart and Wiens (2025), salamander species phylogeny",
        "url": "https://doi.org/10.1016/j.ympev.2024.108272"
      },
      {
        "label": "Portik et al. (2023), frog species phylogeny",
        "url": "https://www.sciencedirect.com/science/article/pii/S1055790323002075"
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
      },
      {
        "label": "Zhou et al. (2021), platypus and echidna genomes, figure 1A",
        "url": "https://www.nature.com/articles/s41586-020-03039-0"
      },
      {
        "label": "Meredith et al. (2009), diprotodontian marsupial phylogeny",
        "url": "https://pubmed.ncbi.nlm.nih.gov/19249373/"
      },
      {
        "label": "Christmas et al. (2023), placental mammal relationships, figure 1",
        "url": "https://doi.org/10.1126/science.abn3943"
      },
      {
        "label": "Yoo et al. (2025), complete ape genomes",
        "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC12058530/"
      },
      {
        "label": "Christmas et al. (2023), placental mammal phylogeny, figure 1B",
        "url": "https://si.biostat.washington.edu/sites/default/files/modules/Christmas%20et%20al%202023%20Evolutionary%20constraint%20and%20innovation%20across%20hundreds%20of%20placental%20mammals.pdf#page=4"
      },
      {
        "label": "Lartillot and Philippe (2008), bilaterian phylogeny",
        "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC2615818/"
      },
      {
        "label": "How bats took flight, a review",
        "url": "https://onlinelibrary.wiley.com/doi/full/10.1111/mam.12211"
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
    "explanation": "Six frogs and six salamanders form two distinct branches. The axolotl and tiger salamander share Ambystoma, and the giant salamander and hellbender are cryptobranchids. The fire salamander and newt are salamandrids. Within frogs, the clawed frog branches first, followed by the fire-bellied toad; the common frog and bullfrog are ranids.",
    "source": {
      "label": "Stewart and Wiens (2025), salamander species phylogeny",
      "url": "https://doi.org/10.1016/j.ympev.2024.108272"
    },
    "sources": [
      {
        "label": "Portik et al. (2023), frog species phylogeny",
        "url": "https://www.sciencedirect.com/science/article/pii/S1055790323002075"
      },
      {
        "label": "Hime et al. (2021), amphibian phylogenomics",
        "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC7823230/"
      }
    ]
  }
];
