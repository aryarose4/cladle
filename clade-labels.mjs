import { starterCladeLabels } from './clade-labels-starter.mjs';
import { addedCladeLabels } from './clade-labels-living.mjs';
import { extinctCladeLabels } from './clade-labels-extinct.mjs';
import { standardFossilCladeLabels } from './clade-labels-standard-fossils.mjs';
import { expertBirdCladeLabels } from './clade-labels-expert-birds.mjs';
import { expansionCladeLabels } from './clade-labels-expansion.mjs';
import { hardExpertCladeLabels } from './clade-labels-hard-expert.mjs';
import { largerCladeLabels } from './clade-labels-larger.mjs';
import { highThresholdCladeLabels } from './clade-labels-high-threshold.mjs';
import { queueCladeLabels, enlargedLabels } from './puzzle-modes.mjs';
import { labels as vertebrateLabels } from './diversity-vertebrates.mjs';
import { labels as otherLabels } from './diversity-other.mjs';

export const cladeLabels = {
  ...starterCladeLabels,
  ...addedCladeLabels,
  ...extinctCladeLabels,
  ...standardFossilCladeLabels,
  ...expertBirdCladeLabels,
  ...expansionCladeLabels,
  ...hardExpertCladeLabels,
  ...largerCladeLabels,
  ...highThresholdCladeLabels,
  ...queueCladeLabels,
  ...enlargedLabels,
  ...vertebrateLabels,
  ...otherLabels,
};
