import { deepTimeGalleries } from './deep-time.mjs';
import { livingGalleries } from './galleries-living.mjs';
import { hardExpertAlternatePhotos } from './photos-hard-expert.mjs';
import { coverageGalleries } from './galleries-coverage.mjs';
import { remainingGalleries } from './galleries-remaining.mjs';

export const galleries = {
  ...livingGalleries,
  ...deepTimeGalleries,
  ...hardExpertAlternatePhotos,
  ...coverageGalleries,
  ...remainingGalleries,
};
