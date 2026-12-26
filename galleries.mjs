import { deepTimeGalleries } from './deep-time.mjs';
import { livingGalleries } from './galleries-living.mjs';
import { hardExpertAlternatePhotos } from './photos-hard-expert.mjs';
import { coverageGalleries } from './galleries-coverage.mjs';
import { remainingGalleries } from './galleries-remaining.mjs';
import { expansionGalleries } from './photos-queue-expansion.mjs';
import { expansionGalleriesB } from './photos-queue-expansion-b.mjs';
import { galleries as vertebrateGalleries } from './diversity-vertebrates-media.mjs';
import { galleries as otherGalleries } from './diversity-other-media.mjs';

export const galleries = {
  ...vertebrateGalleries,
  ...otherGalleries,
  ...livingGalleries,
  ...deepTimeGalleries,
  ...hardExpertAlternatePhotos,
  ...coverageGalleries,
  ...remainingGalleries,
  ...expansionGalleries,
  ...expansionGalleriesB,
};
