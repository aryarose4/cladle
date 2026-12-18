import { expansionFraming } from './photos-queue-expansion.mjs';

// Card thumbnails use centered cover unless a subject needs a different framing.
export const photoFraming = {
  ...expansionFraming,
  'amp-firesalamander': { position: '50% 0%' },
  'blue-whale': { fit: 'contain' },
  'flying-squirrel': { position: '50% 70%' },
  human: { position: '50% 0%' },
  koala: { position: '50% 0%' },
  'mammal-platypus': { position: '50% 100%' },
  'narrow-eagle': { position: '50% 0%' },
  'narrow-ostrich': { fit: 'contain' },
  'ss-colugo': { position: '50% 30%' },
  'wide-flying-fox': { position: '50% 74%' },
};


