import { deepTimeGalleries } from './deep-time.mjs';
import { livingGalleries } from './galleries-living.mjs';

export const galleries = { ...livingGalleries, ...deepTimeGalleries };
