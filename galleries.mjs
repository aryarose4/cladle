import { deepTimeGalleries } from './deep-time.mjs';
import { livingGalleries } from './galleries-living.mjs';
import { hardExpertAlternatePhotos } from './photos-hard-expert.mjs';

export const galleries = { ...livingGalleries, ...deepTimeGalleries, ...hardExpertAlternatePhotos };
