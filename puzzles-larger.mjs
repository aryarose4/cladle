import { puzzles } from './puzzles.mjs';
import { deepTimePuzzles } from './deep-time.mjs';
import { standardExpansion, expertExpansion } from './puzzles-expansion.mjs';
import { hardExpertPuzzles } from './puzzles-hard-expert.mjs';
const catalog = [...puzzles, ...deepTimePuzzles, ...standardExpansion, ...expertExpansion, ...hardExpertPuzzles];
const byId = new Map(catalog.map(p => [p.id,p]));
const species = new Map(catalog.flatMap(p=>p.species).map(s=>[s.id,s]));
const leaves = t => typeof t === 'string' ? [t] : t.flatMap(leaves);
const prune = (t, ids) => { if(typeof t === 'string') return ids.has(t)?t:null; const a=t.map(x=>prune(x,ids)).filter(Boolean); return a.length===2?a:a[0]||null; };
const canonical = t => typeof t==='string'?t: t.map(canonical).sort().join('|').replace(/^/,'(')+')';
const answer = id=>byId.get(id).answer;
const cats=answer('hard-feliforms');
const carnivores=[cats, [['mammal-fox','mammal-gray-wolf'],answer('hard-masked-carnivorans')]];
const hoofed=[[['mammal-horse','mammal-zebra'],['wide-tapir','mammal-rhino']], [['mammal-sheep','mammal-goat'],['cattle',['hippo',[['orca','dolphin'],['blue-whale','mammal-humpback']]]]]];
const mammals=[['mammal-elephant','mammal-asian-elephant'],[answer('great-apes'),[carnivores,hoofed]]];
const crops=answer('hard-crop-relatives');
// The crop guide adds rice on the grass branch and cabbage outside nightshades.
function replace(t,id,value){return typeof t==='string'?(t===id?value:t):t.map(x=>replace(x,id,value));}
const grasses=prune(crops,new Set(['corn','narrow-barley','narrow-sorghum','sn-oat','narrow-wheat']));
const shades=prune(crops,new Set(['sn-tobacco','narrow-eggplant','potato','narrow-pepper','tomato']));
const plants=['liverwort',['bracken',[['wide-pine','ginkgo'],[['rice',grasses],['cabbage',shades]]]]];
const guides=[...hardExpertPuzzles.map(p=>({tree:p.answer,round:p})),{tree:mammals,round:byId.get('mammal-odd-and-even')},{tree:plants,round:byId.get('wide-seed-packaging')}];
export const largerReplacements = new Map();
for(const p of catalog){
 if(p.species.length>=9)continue;
 const old=new Set(p.species.map(s=>s.id));
 const guide=guides.find(g=>{const available=new Set(leaves(g.tree)); return [...old].every(id=>available.has(id)) && available.size>=9 && canonical(prune(g.tree,old))===canonical(p.answer);});
 if(!guide)continue;
 const ids=new Set(old);
 // Add nearby relatives already supported by the same cited guide tree.
 function paths(t, path = [], result = new Map()) { if (typeof t === 'string') result.set(t,path); else t.forEach((child,i)=>paths(child,path.concat(i),result)); return result; }
 const positions=paths(guide.tree);
 const distance=(a,b)=>{let n=0;while(n<a.length && n<b.length && a[n]===b[n])n++;return a.length+b.length-2*n;};
 const nearby=leaves(guide.tree).sort((a,b)=>Math.min(...[...old].map(id=>distance(positions.get(a),positions.get(id))))-Math.min(...[...old].map(id=>distance(positions.get(b),positions.get(id)))));
 for(const id of nearby){if(ids.size>=9)break;ids.add(id);}
 const added=[...ids].filter(id=>!old.has(id));
 largerReplacements.set(p.id,{...p,species:[...p.species,...added.map(id=>species.get(id))],answer:prune(guide.tree,ids),explanation:p.explanation+' The expanded roster also includes '+added.map(id=>species.get(id).common).join(', ')+'. Read every relationship as a common-ancestry comparison among the sampled species.',sources:[...(p.sources||[]),guide.round.source,...(guide.round.sources||[])]});
}
function round(id,title,tree,reference){return {id,title,species:leaves(tree).map(id=>species.get(id)),answer:tree,explanation:reference.explanation,source:reference.source,sources:reference.sources||[]};}
const twelveCarnivores=prune(carnivores,new Set(['tiger','lion','leopard','lynx','puma','cheetah','mammal-striped','mammal-spotted','mammal-fox','mammal-gray-wolf','mammal-bear','mammal-harbor-seal']));
const twelveHoofed=prune(hoofed,new Set(leaves(hoofed)));
const twelveAmphibians=[answer('amp-salamanders'),answer('amp-frogs')];
export const largerStandard=[round('larger-hooves-and-whales','Twelve hooves, fins, and flippers',twelveHoofed,byId.get('mammal-odd-and-even'))];
export const largerExpert=[round('larger-carnivoran-cousins','Twelve carnivoran cousins',twelveCarnivores,byId.get('hard-feliforms')),round('larger-amphibian-branches','Twelve amphibian branches',twelveAmphibians,byId.get('hard-amphibian-pairs'))];

