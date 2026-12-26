import { queueSpecies } from './queue-species.mjs';
import { queueBackbones, queueSources } from './queue-backbones.mjs';
import { standardQueueRows, expertQueueRows } from './queue-rosters.mjs';

const aliases = Object.fromEntries(`
horse:mammal-horse zebra:mammal-zebra tapir:wide-tapir rhino:mammal-rhino
sheep:mammal-sheep goat:mammal-goat cow:cattle blue:blue-whale humpback:mammal-humpback
mallard:narrow-mallard turkey:narrow-turkey wood-duck:wide-wood-duck
spotted:mammal-spotted striped:mammal-striped wolf:mammal-gray-wolf seal:mammal-harbor-seal
fox:mammal-fox red-panda:hard-red-panda giant-panda:hard-giant-panda raccoon:hard-raccoon
bear:mammal-bear otter:mammal-sea-otter ray:wide-stingray shark:wide-shark tuna:wide-tuna
manatee:mammal-manatee nautilus:wide-nautilus anemone:wide-anemone
axolotl:amp-axolotl toad:amp-toad salmon:wide-salmon frog:amp-frog
trex:dt-dino-tyrannosaurus ostrich:narrow-ostrich velociraptor:sf-velociraptor
crocodile:narrow-crocodile elephant:mammal-elephant asian-elephant:mammal-asian-elephant
woolly:dt-mammal-woolly chimp:chimpanzee glider:sugar-glider echidna:mammal-echidna
squirrel:flying-squirrel platypus:mammal-platypus sumatran:ss-sumatran-orangutan
mantis:wide-mantis falcon:narrow-peregrine penguin:ss-emperor-penguin
chickadee:narrow-chickadee hawk:narrow-hawk eagle:narrow-eagle
swan:xb-black-swan canada-goose:xb-canada-goose greylag:xb-greylag
budgerigar:narrow-budgerigar pepper:narrow-pepper wheat:narrow-wheat oat:sn-oat
sorghum:narrow-sorghum barley:narrow-barley pine:wide-pine
chinese-alligator:narrow-chinese-alligator giant-salamander:amp-giant
gharial:narrow-gharial caiman:narrow-caiman dwarf-caiman:hard-dwarf-caiman
tomistoma:narrow-tomistoma colugo:ss-colugo avocet:xb-avocet puffin:xb-puffin
jacana:xb-jacana oystercatcher:xb-oystercatcher dunlin:xb-dunlin
tobacco:sn-tobacco eggplant:narrow-eggplant whistling-duck:xb-whistling-duck
gull:xb-herring-gull clubmoss:ss-clubmoss gadwall:xb-gadwall
hellbender:amp-hellbender tiger-salamander:amp-tiger fire-salamander:amp-firesalamander
newt:amp-newt firebelly:amp-firebelly clawed:amp-clawed bullfrog:sn-bullfrog treefrog:amp-treefrog
spinosaurus:sf-spinosaurus allosaurus:sf-allosaurus
psittacosaurus:dt-dino-psittacosaurus protoceratops:dt-dino-protoceratops
diabloceratops:dt-dino-diabloceratops centrosaurus:dt-dino-centrosaurus
styracosaurus:dt-dino-styracosaurus triceratops:dt-dino-triceratops anchiceratops:dt-dino-anchiceratops
yutyrannus:dt-dino-yutyrannus gorgosaurus:dt-dino-gorgosaurus albertosaurus:dt-dino-albertosaurus
daspletosaurus:dt-dino-daspletosaurus tarbosaurus:dt-dino-tarbosaurus
anteater:dt-mammal-giant-anteater hoffmann:dt-mammal-hoffmann-sloth mylodon:dt-mammal-mylodon
brown-sloth:dt-mammal-brown-throated-sloth megatherium:dt-mammal-megatherium shasta-sloth:dt-mammal-shasta-sloth
`.trim().split(/\s+/).map(pair => pair.split(':')));
const resolve = word => word[0] === '+' ? 'q-'+word.slice(1) : aliases[word] || word;
const leaves = tree => typeof tree === 'string' ? [tree] : leaves(tree.left).concat(leaves(tree.right));
function sample(tree, wanted) {
  if (typeof tree === 'string') return wanted.has(tree) ? tree : null;
  const kept = tree.children.map(child => sample(child, wanted)).filter(Boolean);
  if (kept.length > 2) throw new Error('Unresolved split in '+tree.name);
  if (kept.length < 2) return kept[0] || null;
  return {name:tree.name, source:tree.source, left:kept[0], right:kept[1]};
}
function hash(text) {
  let result = 2166136261;
  for (let i=0; i<text.length; i++) result = Math.imul(result ^ text.charCodeAt(i),16777619);
  return result >>> 0;
}
function inspect(tree, labels, evidence) {
  if (typeof tree === 'string') return tree;
  const members = leaves(tree);
  if (tree.name) labels.push({name:tree.name,members});
  evidence.push({members, source:queueSources[tree.source]});
  return [inspect(tree.left,labels,evidence),inspect(tree.right,labels,evidence)];
}

// Both expanded archive rounds and new rounds use the same trees and evidence.
export function createRoundSampler(baseCatalog) {
  const species = new Map(baseCatalog.flatMap(p => p.species.map(s => [s.id,s])));
  queueSpecies.forEach(s => species.set(s.id,s));
  const cladeLabels = {}, splitEvidence = {}, themes = {};
  function make(row, originalId) {
    const [slug,title,theme,roster,note] = row.split('|');
    if (!note) throw new Error('Incomplete row: '+slug);
    const ids = roster.split(/\s+/).map(resolve), wanted = new Set(ids);
    if (wanted.size !== ids.length) throw new Error('Repeated species: '+slug);
    if (ids.some(id => !species.has(id))) throw new Error('Unknown species in '+slug+': '+ids.filter(id=>!species.has(id)));
    const tree = Object.values(queueBackbones).map(t=>sample(t,wanted)).find(t=>t && leaves(t).length===ids.length);
    if (!tree) throw new Error('No supported backbone for '+slug);
    const id = originalId ?? 'queue-'+slug, labels = [], evidence = [];
    const answer = inspect(tree,labels,evidence);
    const sources = [...new Map(evidence.map(e=>[e.source.url,e.source])).values()];
    cladeLabels[id] = labels; splitEvidence[id] = evidence; themes[id] = theme;
    return {id,title,theme,species:ids.slice().sort((a,b)=>hash(slug+'/'+a)-hash(slug+'/'+b)).map(id=>species.get(id)),answer,
      explanation:note, source:sources[0], sources:sources.slice(1)};
  }
  return {make, cladeLabels, splitEvidence, themes};
}

export function createQueueExpansion(baseCatalog) {
  const {make, cladeLabels, splitEvidence, themes} = createRoundSampler(baseCatalog);
  return {
    standardQueueExpansion: standardQueueRows.map(row => make(row)),
    expertQueueExpansion: expertQueueRows.map(row => make(row)),
    queueCladeLabels:cladeLabels, queueSplitEvidence:splitEvidence, queueThemes:themes,
  };
}
