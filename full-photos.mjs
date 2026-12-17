import { fullPhotosA } from './photo-full-a.mjs';
import { fullPhotosB } from './photo-full-b.mjs';
import { hardExpertFullPhotos } from './photos-hard-expert.mjs';

export const fullPhotos = { ...fullPhotosA, ...fullPhotosB, ...hardExpertFullPhotos };
