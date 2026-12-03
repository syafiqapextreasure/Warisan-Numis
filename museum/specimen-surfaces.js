// Normalized [left, top, right, bottom], measured from the original image.
// The rectangles retain the full face/board wherever the source shows it.
export const surfaces = {
  '/media/coin.webp':   { rect: [0.190, 0.078, 0.790, 0.674], metal: 'gold' },
  // The 50-sen source is cut off along its bottom edge. The unphotographed arc uses the plain metal finish.
  '/media/sold-3.webp': { rect: [0.226, 0.000, 0.764, 1.000], metal: 'silver' },
  '/media/sold-4.webp': { rect: [0.308, 0.024, 0.688, 0.915], metal: 'gold' },
  '/media/sold-5.webp': { rect: [0.296, 0.037, 0.704, 0.986], metal: 'silver' },
  '/media/book.webp':   { rect: [0.222, 0.046, 0.849, 0.928] },
  // This source shows the open album, not its front cover. The right panel
  // is the cleanest rectangular board without the central rings or table.
  '/media/album.webp':  { rect: [0.535, 0.056, 0.970, 0.920] }
};
