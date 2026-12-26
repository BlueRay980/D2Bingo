// D2 Raid Bingo — square list
//
// Edit this file to add, remove or rename squares and categories.
//
// Each category has:
//   id     short unique key (letters only)
//   name   label shown in the app
//   color  dot color in the category list
//   items  the squares
//
// A square is either a plain string, or [text, group].
// Squares that share a group contradict each other (like "1 DPS phase" and
// "3 DPS phases"), so with "No contradicting squares" on, only one of them
// can land on a card.

window.BINGO_CATEGORIES = [
  {
    id: 'dps', name: 'DPS & damage', color: '#f08a24',
    items: [
      'Less than 10k DPS',
      'More than 100k DPS',
      'Thunderlord DPS',
      'Outbreak DPS',
      'Truth DPS',
      '1k DPS',
      'Strafes during rocket DPS',
      'DPS phase ends with sliver of boss health',
      'Wipe with sliver of boss health',
      ['1 DPS phase', 'phases'],
      ['2 DPS phases', 'phases'],
      ['3 DPS phases', 'phases'],
      ['More than 3 DPS phases', 'phases'],
    ],
  },
  {
    id: 'gear', name: 'Loadout & gear', color: '#4fb3e8',
    items: [
      'Bad loadout',
      '"Meta" loadout freak',
      'All blue weapons and/or armor',
      'Double primary',
      'Double special',
      ['Non-masterworked armor', 'mw-armor'],
      ['Fully masterworked armor', 'mw-armor'],
      ['Non-masterworked gun', 'mw-gun'],
      ['Fully masterworked gun', 'mw-gun'],
      'Terrible roll on gun',
      'Terrible roll on good gun',
      'No exotic weapons',
      'No exotic armor',
      'Mismatched exotic armor and subclass/weapons',
      'Wrong weapon surge',
    ],
  },
  {
    id: 'sub', name: 'Subclass', color: '#e05fd0',
    items: [
      'Stasis subclass',
      'Strand subclass',
      'Void subclass',
      'Solar subclass',
      'Arc subclass',
      'Prismatic subclass',
      'Refuses to swap subclasses',
    ],
  },
  {
    id: 'mic', name: 'Mic & comms', color: '#4cc28a',
    items: [
      ['Mute the entire time', 'mic'],
      ['Open mic', 'mic'],
      'Eating on mic',
      'Bathroom on mic',
      'Argument mid encounter',
      'Lore drop',
      'D1 mention',
      'Mentions streamer stat',
      'Mentions day 1 contest mode',
    ],
  },
  {
    id: 'quote', name: 'Quotes & excuses', color: '#e5b53c',
    items: [
      '"There goes flawless"',
      '"I\'ll be add clear"',
      '"I know what I\'m doing" after causing wipe',
      '"Invite me back when you reach the next encounter"',
      'Blames lag',
      'Blames bug',
    ],
  },
  {
    id: 'prof', name: 'Profile & looks', color: '#9a6bf0',
    items: [
      'F2P account',
      'Weird/funny name',
      'Ugly character',
      'Discolored Titan',
      'All black Hunter',
      'No clan',
      'No title',
      'Default banner',
      ['25,000+ kill counter', 'kills'],
      ['Under 1,000 kill counter', 'kills'],
      'Raid report abuser',
      'Cheater',
    ],
  },
  {
    id: 'death', name: 'Deaths & wipes', color: '#e0483c',
    items: [
      'Dies 3+ times in one encounter',
      'Dies 3+ times in traversal',
      'Wipes encounter 3 times',
      'Fails a triumph',
      "Doesn't KWTD",
      'Silent leave',
    ],
  },
  {
    id: 'move', name: 'Movement & cheese', color: '#7fc6d8',
    items: [
      'Skater',
      'Failed skate',
      'Skate pushes someone off the map',
      'Out of bounds',
      'Cheesing an encounter',
      'No rally flag',
    ],
  },
  {
    id: 'flow', name: 'Run flow', color: '#9aa4ad',
    items: [
      'Takes 5+ minute break',
      ['Less than 3 minutes of prep before encounter', 'prep'],
      ['More than 3 minutes of prep before encounter', 'prep'],
      'Improper use of fireteam finder',
      'Raid exotic drop',
      'Guest appearance mid raid/dungeon',
      'Everything goes smoothly',
    ],
  },
];
