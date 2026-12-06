// The word list at the heart of the game. A compound is two base words
// that fuse into one real English word, in this order: SUN + FLOWER is
// SUNFLOWER, but FLOWER + SUN is nothing. Every base below appears in at
// least one compound, so every tile on the tray can be part of a fusion.

/** Ordered pairs "FIRST+SECOND" -> the fused compound word. */
export const COMPOUNDS = {
  'SUN+FLOWER': 'SUNFLOWER',
  'SUN+LIGHT': 'SUNLIGHT',
  'SUN+SET': 'SUNSET',
  'MOON+LIGHT': 'MOONLIGHT',
  'MOON+BEAM': 'MOONBEAM',
  'STAR+FISH': 'STARFISH',
  'STAR+LIGHT': 'STARLIGHT',
  'FIRE+FLY': 'FIREFLY',
  'FIRE+WORK': 'FIREWORK',
  'FIRE+PLACE': 'FIREPLACE',
  'RAIN+BOW': 'RAINBOW',
  'RAIN+COAT': 'RAINCOAT',
  'BUTTER+FLY': 'BUTTERFLY',
  'SEA+HORSE': 'SEAHORSE',
  'SEA+SHELL': 'SEASHELL',
  'BOOK+WORM': 'BOOKWORM',
  'FOOT+BALL': 'FOOTBALL',
  'SNOW+BALL': 'SNOWBALL',
  'SNOW+MAN': 'SNOWMAN',
  'WATER+FALL': 'WATERFALL',
  'WATER+MELON': 'WATERMELON',
  'CUP+CAKE': 'CUPCAKE',
  'BIRD+HOUSE': 'BIRDHOUSE',
  'TREE+HOUSE': 'TREEHOUSE',
  'LIGHT+HOUSE': 'LIGHTHOUSE',
  'HONEY+MOON': 'HONEYMOON',
  'WIND+MILL': 'WINDMILL',
  'KEY+BOARD': 'KEYBOARD',
  'NOTE+BOOK': 'NOTEBOOK',
  'BLACK+BERRY': 'BLACKBERRY',
  'STRAW+BERRY': 'STRAWBERRY',
  'BASKET+BALL': 'BASKETBALL',
  'POP+CORN': 'POPCORN',
  'JELLY+FISH': 'JELLYFISH',
  'DRAGON+FLY': 'DRAGONFLY',
  'LADY+BUG': 'LADYBUG',
  'GRASS+HOPPER': 'GRASSHOPPER',
};

/** Every base word that can appear on a tile, each in at least one compound. */
export const BASES = [
  'SUN', 'FLOWER', 'LIGHT', 'SET', 'MOON', 'BEAM', 'STAR', 'FISH',
  'FIRE', 'FLY', 'WORK', 'PLACE', 'RAIN', 'BOW', 'COAT', 'BUTTER',
  'SEA', 'HORSE', 'SHELL', 'BOOK', 'WORM', 'FOOT', 'BALL', 'SNOW',
  'MAN', 'WATER', 'FALL', 'MELON', 'CUP', 'CAKE', 'BIRD', 'HOUSE',
  'TREE', 'HONEY', 'WIND', 'MILL', 'KEY', 'BOARD', 'NOTE', 'BLACK',
  'BERRY', 'STRAW', 'BASKET', 'POP', 'CORN', 'JELLY', 'DRAGON',
  'LADY', 'BUG', 'GRASS', 'HOPPER',
];

/** A few example fusions shown on the title screen's how-to panel. */
export const EXAMPLES = [
  ['SUN', 'FLOWER', 'SUNFLOWER'],
  ['FIRE', 'FLY', 'FIREFLY'],
  ['RAIN', 'BOW', 'RAINBOW'],
];
