import { createRoundSampler } from './puzzles-queue-expansion.mjs';

// Original ID | revised title (blank keeps original) | extra tips | teaching note.
// Retain the specialist references when expanding a round beyond its old scope.
const extensions = `
exp-marine-giants||dolphin seal +leatherback|Orca and bottlenose dolphin share a family. Blue and humpback whales form the baleen whale branch. The seal is closer to these whales than the manatee is, while the leatherback joins the mammals among amniotes.
exp-shore-and-reef|Two diving birds on a reef|ray puffin +little-penguin|The puffin and little penguin both use their wings underwater. These birds share a more recent ancestor with tuna than with the shark or stingray. Octopus and nautilus pair up on the mollusk branch, while jellyfish and anemone form the cnidarian branch.
exp-pond-life||+red-eared-slider treefrog newt|Newt and axolotl form the salamander branch. The tree frog pairs with the toad among frogs. The painted turtle and pond slider share a more recent ancestor with the mallard than with any amphibian here.
exp-bird-like-dinosaurs||allosaurus spinosaurus|Velociraptor is closer to birds than T. rex is. Allosaurus and Spinosaurus represent successively more distant relatives. Turkey and red junglefowl share a more recent ancestor than either does with mallard or ostrich.
exp-reptile-and-dinosaur|Scales, shells, and feathers|triceratops +chinese-softshell gharial|The two turtles are closer to archosaurs than to the anole. The gharial groups with the crocodile. Triceratops belongs on the dinosaur side, outside the theropod branch containing T. rex, Velociraptor and red junglefowl.
exp-elephants-and-apes||bonobo orangutan dt-mammal-mastodon|The mastodon falls outside the elephant family. The woolly mammoth is closer to the Asian elephant than to the African elephant. Among apes, humans are equally close to chimpanzees and bonobos.
exp-feathers-and-flight||wood-duck eagle chickadee +european-hedgehog|The butterfly and mantis are insects. The flying fox groups with the hedgehog among mammals. In the bird branch, the falcon is closer to the chickadee than to the eagle. The flightless ostrich branches off before the other birds split.
exp-cold-coasts||+polar-bear +arctic-fox +king-penguin|The two penguins share a genus. The harbor seal and sea otter are closest among the carnivorans here. The polar bear joins them before the Arctic fox does. The two whales group together despite their different feeding strategies.
exp-familiar-streams||ray newt tuna|The two ray-finned fishes are closer to the tetrapods than to shark and ray. Newt and axolotl form a salamander pair. The turtle shares a more recent ancestor with the two egg-laying mammals than with either salamander.
exp-australian-branches||swan +little-penguin|Platypus and echidna are monotremes, while koala and sugar glider are marsupials. The little penguin is closer to the budgerigar than to the black swan. The saltwater crocodile is the closest relative of all three birds here.
turtle-archosaurs||+red-eared-slider caiman chickadee|The painted turtle and slider are closer to archosaurs than to the anole. Alligator and caiman form one archosaur branch. Birds form the other, with the two songbirds together. The cat is the only mammal here.
mammal-cats-horses-rhinos|Hooves and paws|rhino cat goat wolf|Fox and wolf group with bear on the dog-like side of Carnivora. Tapir pairs with rhino among odd-toed ungulates. The sampled genome tree places these ungulates with carnivorans, while sheep and goat form a separate branch.
mammal-elephants-and-manatees||+aardvark +european-rabbit +house-mouse|Manatee and elephants group together within Afrotheria before the aardvark joins them. Rabbit is close to the two rodents. Among the odd-toed ungulates, tapir and rhino share a more recent ancestor than either does with horse.
dt-mammal-elephant-relatives||+aardvark +european-hedgehog|The aardvark joins the manatee and proboscideans within Afrotheria. The hedgehog sits outside that whole group.
sf-theropods||yutyrannus falcon budgerigar|Yutyrannus and T. rex form a tyrannosaur branch outside the group uniting Velociraptor and birds. Allosaurus and Spinosaurus are more distant relatives. The falcon shares a more recent ancestor with the budgerigar than with the eagle.
hard-galloanseres||gadwall whistling-duck|Landfowl and waterfowl form separate branches. The whistling duck branches off before the other waterfowl split. Mallard pairs with gadwall before wood duck joins them. The two geese pair up beside the swan.
hard-crocodylia|Crocodilians and their living relatives|ostrich +matamata +loggerhead|The caimans and alligators are two branches of Alligatoridae. Gharial and false gharial group with the saltwater crocodile. The ostrich is closer to all seven crocodilians than either turtle is.
exp-guano-and-grazers||cow spotted seal|The flying fox is a bat and splits off first. The tapir has hooves, yet in the mammal tree used here it shares a more recent ancestor with carnivorans than with cattle and goat. Other studies place odd-toed mammals differently.
exp-duck-shorebird||avocet wood-duck swan|Mallard and wood duck group together opposite swan and Canada goose. Whistling duck branches off earlier. Among shorebirds, avocet splits off before jacana and dunlin diverge from gull and puffin.
great-apes|Great apes and their primate cousins|+olive-baboon +rhesus-macaque +white-faced-capuchin +ring-tailed-lemur|Baboon and macaque are the closest relatives of the apes here. Capuchin and lemur represent successively more distant branches.
wild-cats||+caracal +ocelot +snow-leopard|Tiger pairs with snow leopard in this genomic tree. Lion and leopard form the other Panthera pair. On the smaller cat branch, cheetah and puma are closest, followed in turn by lynx, ocelot and caracal.
narrow-cereal-grasses|Cereals among ancient plant lineages|ginkgo wide-pine bracken clubmoss|Pine and ginkgo are the closest relatives of the grasses here. Bracken branches off before the seed plants split, and clubmoss diverges earlier still.
amp-frogs|Frogs, toads, and their tailed cousins|hellbender tiger-salamander|The two salamanders share a more recent common ancestor with each other than with any of the six frogs and toads.
amp-salamanders|Salamanders and other freshwater swimmers|salmon +chinese-softshell +matamata|The turtles and salamanders share a more recent ancestor with each other than either shares with salmon.
xb-shorebirds|Six shorebirds and two diving birds|+african-penguin +yellow-eyed-penguin|The two penguins form a branch outside Charadriiformes. Oystercatcher and avocet branch off together within the shorebirds. Jacana and dunlin form one pair, gull and puffin another.
xb-waterfowl|Ducks and long-legged shoreline neighbors|avocet puffin jacana dunlin|The puffin belongs with the shorebirds despite its duck-like silhouette. Jacana and dunlin pair up before joining the puffin. Among waterfowl the whistling duck branches off first, with mallard and gadwall opposite the swan and geese.
dt-dino-tyrannosauroids|A junglefowl among tyrannosaurs|velociraptor junglefowl triceratops|Red junglefowl and Velociraptor share a more recent ancestor with each other than either shares with T. rex. Triceratops branches off before all these theropods.
dt-dino-ceratopsians|Frills, horns, and predators|trex velociraptor|T. rex and Velociraptor represent the theropod side of the split from the horned dinosaurs here.
dt-mammal-ground-sloths|Sloths, an anteater, and four primates|+aye-aye +common-marmoset chimp human|The four primates form the other branch. The aye-aye diverges before the marmoset and apes split.
`.trim().split('\n');

export function enlarge(catalog) {
  const originals = new Map(catalog.map(puzzle => [puzzle.id, puzzle]));
  const replacements = new Map();
  const { make, cladeLabels } = createRoundSampler(catalog);
  for (const row of extensions) {
    const [id, title, additions, note] = row.split('|');
    const original = originals.get(id);
    const tips = original.species.map(species => species.id).join(' ');
    const explanation = id.startsWith('dt-') || ['great-apes', 'narrow-cereal-grasses', 'amp-frogs', 'amp-salamanders'].includes(id)
      ? original.explanation + ' ' + note
      : note;
    const sampled = make([id, title || original.title, '', tips + ' ' + additions, explanation].join('|'), id);
    const sources = [sampled.source, ...sampled.sources, original.source, ...(original.sources ?? [])];
    const unique = new Map(sources.map(source => [source.url, source]));
    const [source, ...others] = unique.values();
    replacements.set(id, { ...original, ...sampled, source, sources: others });
  }
  return { replacements, labels: cladeLabels };
}
