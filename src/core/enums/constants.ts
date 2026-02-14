/**
 * Constants and magic numbers for D&D calculations
 */

// Storage keys
export const STORAGE_KEYS = {
  CHARACTERS: 'haversack_characters',
  EVENTS: 'haversack_events',
  THEME: 'haversack_theme',
  LAYOUT: 'haversack_layout',
} as const;

// Character limits
export const CHARACTER_LIMITS = {
  MAX_LEVEL: 20,
  MIN_LEVEL: 1,
  MAX_ABILITY_SCORE: 30,
  MIN_ABILITY_SCORE: 1,
  MAX_ATTUNEMENT_SLOTS: 3,
} as const;

// Skill names (all 18 skills)
export const SKILL_NAMES = [
  'Acrobatics',
  'Animal Handling',
  'Arcana',
  'Athletics',
  'Deception',
  'History',
  'Insight',
  'Intimidation',
  'Investigation',
  'Medicine',
  'Nature',
  'Perception',
  'Performance',
  'Persuasion',
  'Religion',
  'Sleight of Hand',
  'Stealth',
  'Survival',
] as const;

// Ability score names (keys)
export const ABILITY_NAMES = [
  'strength',
  'dexterity',
  'constitution',
  'intelligence',
  'wisdom',
  'charisma',
] as const;

// Full display names for abilities (e.g. for saving throws, labels)
export const ABILITY_DISPLAY_NAMES: Record<(typeof ABILITY_NAMES)[number], string> = {
  strength: 'Strength',
  dexterity: 'Dexterity',
  constitution: 'Constitution',
  intelligence: 'Intelligence',
  wisdom: 'Wisdom',
  charisma: 'Charisma',
};

// Dice types
export const DICE_TYPES = ['d4', 'd6', 'd8', 'd10', 'd12', 'd20', 'd100'] as const;
