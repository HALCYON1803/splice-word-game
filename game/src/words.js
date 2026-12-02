// The word list for SPLICE! — hand-written, no network, no library.
//
// Every round shows two compound words, each split into a head and a tail:
//   SUN + SHINE   and   MOON + LIGHT
// Swap the tails and you get two brand-new words: SUNLIGHT and MOONSHINE.
// A round is VALID when both swapped words are real English words in
// DICTIONARY below. A round is a DECOY when at least one swapped word is
// NOT in the dictionary — then the smart move is to KEEP the words as they
// are. The fake swapped words (STARSET, BOOKFLY, RAINFOOD, SEABOW) are
// deliberately ABSENT from DICTIONARY: that absence is the whole game.

/** Real English words the game accepts. Uppercase, one word each. */
export const DICTIONARY = new Set([
  // --- every base word and every real swapped word in the 8 rounds ---
  'SUNSHINE', 'MOONLIGHT', 'SUNLIGHT', 'MOONSHINE',
  'SUNSET', 'STARFISH', 'SUNFISH',
  'TEAPOT', 'COFFEECUP', 'TEACUP', 'COFFEEPOT',
  'FIREFLY', 'BOOKWORM', 'FIREWORM',
  'HANDMADE', 'HOMEWORK', 'HANDWORK', 'HOMEMADE',
  'STARDUST', 'GOLDFISH', 'GOLDDUST',
  'RAINBOW', 'SEAFOOD',
  'WATERWAY', 'HALLMARK', 'WATERMARK', 'HALLWAY',
  // --- more real compounds, so the dictionary reads like a dictionary ---
  'SUNFLOWER', 'SUNBEAM', 'SUNBURN', 'SUNRISE', 'SUNROOF', 'SUNSPOT',
  'SUNDOWN', 'MOONBEAM', 'MOONSET', 'MOONRISE', 'MOONWALK', 'MOONCAKE',
  'STARLIGHT', 'STARBOARD', 'STARBURST', 'STARDUST',
  'FIREWORK', 'FIREBALL', 'FIREHOUSE', 'FIREPLACE', 'FIREWOOD',
  'FIREMAN', 'FIRECRACKER', 'FIRESIDE', 'FIREARM',
  'WATERFALL', 'WATERMELON', 'WATERPROOF', 'WATERSKI',
  'SEASHORE', 'SEASHELL', 'SEASIDE', 'SEAWATER', 'SEAPORT', 'SEASICK',
  'BUTTERFLY', 'BUTTERCUP', 'BUTTERMILK', 'BUTTERSCOTCH',
  'RAINFALL', 'RAINDROP', 'RAINCOAT', 'RAINSTORM', 'RAINCHECK',
  'SNOWDROP', 'SNOWFALL', 'SNOWBALL', 'SNOWMAN', 'SNOWFLAKE', 'SNOWBOARD',
  'THUNDERSTORM', 'THUNDERBOLT', 'THUNDERCLAP', 'THUNDERHEAD',
  'LIGHTNING', 'LIGHTNINGBUG',
  'BOOKMARK', 'BOOKCASE', 'BOOKSHOP', 'BOOKSTORE', 'BOOKSHELF', 'BOOKLET',
  'CHECKMARK', 'CHECKPOINT', 'CHECKBOOK', 'CHECKOUT', 'CHECKLIST',
  'KEYBOARD', 'KEYSTONE', 'KEYCHAIN', 'KEYHOLE', 'KEYWORD', 'KEYNOTE',
  'CUPCAKE', 'CUPBOARD', 'CUPFUL',
  'PANCAKE', 'TEACUP', 'TEASPOON', 'TEATIME', 'TEABAG',
  'COFFEESHOP', 'COFFEEBREAK',
  'TABLESPOON', 'TABLECLOTH', 'TABLETOP',
  'CATWALK', 'CATFISH', 'CATNAP', 'CATCALL', 'CATHOUSE',
  'DOGHOUSE', 'DOGWOOD', 'DOGNAP',
  'HANDSHAKE', 'HANDCUFF', 'HANDBAG', 'HANDFUL', 'HANDWRITING',
  'FOOTBALL', 'FOOTPRINT', 'FOOTSTEP', 'FOOTPATH', 'FOOTNOTE', 'FOOTLOOSE',
  'EYEBALL', 'EYELASH', 'EYEBROW', 'EYESIGHT', 'EYEGLASS', 'EYEWITNESS',
  'HOMEMADE', 'HOMESICK', 'HOMETOWN', 'HOMEOWNER', 'HOMELAND',
  'HEADPHONE', 'HEADLINE', 'EARPHONE',
  'SEAFOOD', 'FASTFOOD', 'HONEYMELON',
  'BLACKBIRD', 'HUMMINGBIRD',
  'DRAGONFLY', 'JELLYFISH',
  'GOLDDUST', 'GOLDFISH',
  'WALLFLOWER', 'CAULIFLOWER',
  'MOONWALK', 'SKYWALK',
  'FIREHOUSE', 'LIGHTHOUSE',
  'WATERMARK', 'BENCHMARK', 'LANDMARK',
  'HOMESICK', 'SEASICK',
  'COFFEESHOP', 'BARBERSHOP',
  'BOOKWORM', 'EARTHWORM',
  'SEASHELL', 'NUTSHELL',
  'MOONWALK', 'CATWALK',
  'SUNROOF', 'MOONROOF',
  'FIREPLACE', 'BIRTHPLACE',
  'BUTTERFLY', 'FIREFLY',
  'TEATIME', 'BEDTIME',
  'KEYHOLE', 'PEEPHOLE',
  'WATERSKI', 'JETSKI',
  'SNOWMAN', 'FIREMAN',
  'HEADPHONE', 'EARPHONE',
  'HOMESICK', 'SEASICK',
  'BOOKSHELF', 'SELF',
  'CUPFUL', 'HANDFUL',
  'EYELASH', 'BACKLASH',
  'FIREARM', 'SIDEARM',
  'WATERLINE', 'POWERLINE',
  'STARBOARD', 'KEYBOARD',
  'MOONLIGHT', 'DAYLIGHT',
  'SUNLIGHT', 'DAYLIGHT',
  'FIREWOOD', 'DOGWOOD',
  'SEAWATER', 'FRESHWATER',
  'RAINWATER', 'SEAWATER',
  'SNOWFLAKE', 'CORNFLAKE',
  'BOOKCASE', 'SHOWCASE',
  'CHECKPOINT', 'CHECKMARK',
  'SUNDOWN',
  'STARBURST', 'SUNBURST',
  'EYEGLASS', 'HOURGLASS',
  'FOOTPRINT', 'FINGERPRINT',
  'HANDCUFF', 'EARCUFF',
  'WATERWAY', 'HALLWAY',
  'BOOKSTORE', 'DRUGSTORE',
  'COFFEESHOP', 'BARBERSHOP',
  'TEASPOON', 'TABLESPOON',
  // --- plain everyday words, for flavour ---
  'APPLE', 'BANANA', 'ORANGE', 'GRAPE', 'LEMON', 'MELON', 'PEACH',
  'HAPPY', 'SMILE', 'DREAM', 'MAGIC', 'BRAVE', 'QUICK', 'SWEET',
  'OCEAN', 'RIVER', 'MOUNTAIN', 'FOREST', 'GARDEN', 'BRIDGE', 'CASTLE',
  'ROBOT', 'ROCKET', 'PLANET', 'COMET', 'GALAXY', 'METEOR',
  'PUZZLE', 'RIDDLE', 'LETTER', 'ALPHABET', 'SYLLABLE',
]);

/** Words worth a rarity bonus when you splice them (+8 each). */
export const RARE_WORDS = new Set([
  'MOONSHINE', 'GOLDDUST', 'COFFEEPOT', 'HANDWORK', 'WATERMARK',
  'MOONBEAM', 'STARFISH', 'FIREWORM', 'DOGNAP',
]);

/**
 * One round: two base words, each split head + tail.
 *   swapWordA = a.head + b.tail, swapWordB = b.head + a.tail
 * `valid` is true when BOTH swapped words are in DICTIONARY.
 * `tip` is what Pip says when the player asks for a hint.
 */
export const ROUNDS = [
  {
    a: { head: 'SUN', tail: 'SHINE' },
    b: { head: 'MOON', tail: 'LIGHT' },
    valid: true,
    tip: 'Both new words are real — shine on!',
  },
  {
    a: { head: 'SUN', tail: 'SET' },
    b: { head: 'STAR', tail: 'FISH' },
    valid: false,
    tip: 'One of the new words is NOT real. Trust your nose!',
  },
  {
    a: { head: 'TEA', tail: 'POT' },
    b: { head: 'COFFEE', tail: 'CUP' },
    valid: true,
    tip: 'Both new words are real — piping hot!',
  },
  {
    a: { head: 'FIRE', tail: 'FLY' },
    b: { head: 'BOOK', tail: 'WORM' },
    valid: false,
    tip: 'One of the new words is NOT real. Trust your nose!',
  },
  {
    a: { head: 'HAND', tail: 'MADE' },
    b: { head: 'HOME', tail: 'WORK' },
    valid: true,
    tip: 'Both new words are real — nicely built!',
  },
  {
    a: { head: 'STAR', tail: 'DUST' },
    b: { head: 'GOLD', tail: 'FISH' },
    valid: true,
    tip: 'Both new words are real — pure gold!',
  },
  {
    a: { head: 'RAIN', tail: 'BOW' },
    b: { head: 'SEA', tail: 'FOOD' },
    valid: false,
    tip: 'Neither new word is real. Keep them as they are!',
  },
  {
    a: { head: 'WATER', tail: 'WAY' },
    b: { head: 'HALL', tail: 'MARK' },
    valid: true,
    tip: 'Both new words are real — a grand finish!',
  },
];

/** The two words a swap would make, for a round. */
export function swappedWords(round) {
  return [round.a.head + round.b.tail, round.b.head + round.a.tail];
}

/** The two words as they stand now, for a round. */
export function baseWords(round) {
  return [round.a.head + round.a.tail, round.b.head + round.b.tail];
}

/** True when a word is in the game's dictionary. */
export function isRealWord(word) {
  return DICTIONARY.has(word);
}

/** True when a word earns the rarity bonus. */
export function isRareWord(word) {
  return RARE_WORDS.has(word);
}
