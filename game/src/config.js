// Static facts about The Keeper's Last Light: the story text, the two
// inventory objects, and the win message. Nothing here changes while playing.
export const GAME_TITLE = "The Keeper's Last Light";

export const OBJECTIVE =
  'Relight the great lamp before the ship comes in at midnight.';

export const MAREN_LINES = [
  'The lamp went dark an hour ago, Wren. A ship is due by midnight.',
  'The spare wick is in my sea chest. The key is in your pocket \u2014 I pressed it into your hand.',
  'Oil for the lantern, wick in its place, then light it. The sea is waiting.',
];

export const MAREN_AFTER_WICK =
  'You found the wick! Now the oil, then the flame \u2014 quickly, the ship is close.';

export const MAREN_AFTER_WIN =
  'There she burns. I knew those hands of yours would do it, Wren.';

export const NARRATION = {
  chestLocked: 'Locked tight. The brass key should fit.',
  chestOpened: 'You fit the spare wick from the chest into the lantern.',
  chestOpenAgain: 'The chest stands open, empty but for the smell of salt and oil.',
  lanternDark: 'Dark and cold. It needs a wick, then oil.',
  lanternNeedsOil: 'The wick is in place. It needs oil now.',
  lanternLit: 'The lantern catches \u2014 warm gold spills across the study!',
  keyOnLantern: 'The key will not light a lamp. It needs a wick first.',
  oilOnChest: 'Oil will not open a lock. The brass key should fit.',
};

export const WIN_TITLE = 'The light is back.';

export const WIN_TEXT =
  "Out at sea, the Grey Gull's beam finds the ship \u2014 and guides her home.";

export const ITEMS = [
  {
    id: 'key',
    name: 'Brass Key',
    hint: 'The key to Maren\u2019s sea chest.',
    icon: '<svg viewBox="0 0 64 64" role="img" aria-label="Brass Key">'
      + '<circle cx="20" cy="20" r="11" fill="none" stroke="#e8b64c" stroke-width="5"/>'
      + '<circle cx="20" cy="20" r="4" fill="#8a5a1d"/>'
      + '<path d="M28 28 L52 52" stroke="#e8b64c" stroke-width="6" stroke-linecap="round"/>'
      + '<path d="M44 44 l7 -2 M48 48 l7 -2" stroke="#e8b64c" stroke-width="5" stroke-linecap="round"/>'
      + '</svg>',
  },
  {
    id: 'oil',
    name: 'Lamp Oil',
    hint: 'A small flask of lamp oil.',
    icon: '<svg viewBox="0 0 64 64" role="img" aria-label="Lamp Oil">'
      + '<path d="M26 14 h12 v8 H26 z" fill="#c98f2e"/>'
      + '<path d="M38 18 L54 10 l3 5 -14 8 z" fill="#e8b64c"/>'
      + '<path d="M20 24 h24 c6 10 8 18 8 26 a10 10 0 0 1 -10 10 H22 a10 10 0 0 1 -10 -10 c0 -8 2 -16 8 -26 z" fill="#b5761f" stroke="#e8b64c" stroke-width="3"/>'
      + '<path d="M22 34 h20" stroke="#f5d67a" stroke-width="4" stroke-linecap="round"/>'
      + '<circle cx="32" cy="46" r="5" fill="#f5d67a"/>'
      + '</svg>',
  },
];

export const INVENTORY_HINT =
  'Click an item to hold it, then click something in the room. Keys 1 and 2 pick items.';
