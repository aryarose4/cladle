// Commons photographs resized for cards and 1800px popup images; framing preserved.
const cc3 = { license: 'CC BY-SA 3.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/' };
const cc4 = { license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/' };
export const hardExpertPhotos = {
  'hard-dwarf-caiman': { src: './assets/photos/hard-dwarf-caiman.jpg', creator: 'TimVickers', license: 'Public domain', licenseUrl: 'https://creativecommons.org/publicdomain/mark/1.0/', url: 'https://commons.wikimedia.org/wiki/File:Paleosuchus_palpebrosus.jpg' },
  'hard-red-panda': { src: './assets/photos/hard-red-panda.jpg', creator: 'Greg Hume', ...cc3, url: 'https://commons.wikimedia.org/wiki/File:RedPandaFullBody.JPG' },
  'hard-giant-panda': { src: './assets/photos/hard-giant-panda.jpg', creator: 'J. Patrick Fischer', ...cc3, url: 'https://commons.wikimedia.org/wiki/File:Grosser_Panda.JPG' },
  'hard-raccoon': { src: './assets/photos/hard-raccoon.jpg', creator: 'John Fowler', license: 'CC BY 2.0', licenseUrl: 'https://creativecommons.org/licenses/by/2.0/', url: 'https://commons.wikimedia.org/wiki/File:Raccoon_(4152678243).jpg' },
};
// Alternate shots depict exactly the species of their existing cards.
export const hardExpertAlternatePhotos = {
  'xb-puffin': [{ src: './assets/photos/expert-alt-puffin-card.jpg', creator: 'Charles J. Sharp', ...cc4, url: 'https://commons.wikimedia.org/wiki/File:Puffin_(Fratercula_arctica).jpg' }],
  'xb-avocet': [{ src: './assets/photos/expert-alt-avocet-card.jpg', creator: 'Charles J. Sharp', ...cc4, url: 'https://commons.wikimedia.org/wiki/File:Pied_avocet_(Recurvirostra_avosetta)_3.jpg' }],
};
export const hardExpertFullPhotos = {
  './assets/photos/hard-dwarf-caiman.jpg': './assets/photos/hard-dwarf-caiman-full.jpg',
  './assets/photos/hard-red-panda.jpg': './assets/photos/hard-red-panda-full.jpg',
  './assets/photos/hard-giant-panda.jpg': './assets/photos/hard-giant-panda-full.jpg',
  './assets/photos/hard-raccoon.jpg': './assets/photos/hard-raccoon-full.jpg',
  './assets/photos/expert-alt-puffin-card.jpg': './assets/photos/expert-alt-puffin.jpg',
  './assets/photos/expert-alt-avocet-card.jpg': './assets/photos/expert-alt-avocet.jpg',
};
