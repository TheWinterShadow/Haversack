/**
 * Core character data types for D&D 5e and 2024 rulesets
 */

export type Ruleset = '5e' | '2024';

export interface AbilityScores {
  strength: number;
  dexterity: number;
  constitution: number;
  intelligence: number;
  wisdom: number;
  charisma: number;
}

export interface HitPoints {
  current: number;
  max: number;
  temporary?: number;
}

export interface HitDice {
  type: string; // e.g., "d8"
  current: number;
  max: number;
}

export interface DeathSaves {
  successes: number;
  failures: number;
}

export interface SkillProficiency {
  proficient: boolean;
  expertise?: boolean;
}

export interface SavingThrowProficiency {
  proficient: boolean;
}

export interface Weapon {
  id: string;
  name: string;
  type: string; // melee, ranged, etc.
  attackBonus?: number;
  damage: string; // e.g., "1d6+3"
  damageType: string; // slashing, piercing, etc.
  properties?: string[]; // finesse, versatile, etc.
  notes?: string;
}

export interface Armor {
  id: string;
  name: string;
  type: string; // light, medium, heavy
  baseAC: number;
  maxDexBonus?: number;
  stealthDisadvantage?: boolean;
  notes?: string;
}

export interface Shield {
  id: string;
  name: string;
  acBonus: number;
  notes?: string;
}

export interface InventoryItem {
  id: string;
  name: string;
  quantity: number;
  weight?: number;
  description?: string;
}

export interface Coins {
  cp: number; // copper
  sp: number; // silver
  ep: number; // electrum
  gp: number; // gold
  pp: number; // platinum
}

export interface Spell {
  id: string;
  name: string;
  level: number;
  school: string;
  castingTime: string;
  range: string;
  components: string; // V, S, M
  duration: string;
  description: string;
  ritual?: boolean;
  concentration?: boolean;
  prepared?: boolean;
}

export interface Spellcasting {
  ability: string; // WIS, INT, CHA
  saveDC: number;
  attackBonus: number;
  spellSlots: Record<number, { total: number; expended: number }>;
  cantrips: Spell[];
  spells: Spell[];
}

export interface Feature {
  id: string;
  name: string;
  source: string; // class, species, feat, etc.
  description: string;
  uses?: number; // if limited uses
  usesRemaining?: number;
}

export interface Feat {
  id: string;
  name: string;
  description: string;
  source?: string;
}

export interface Proficiencies {
  weapons: string[];
  armor: string[];
  tools: string[];
  languages: string[];
}

export interface Appearance {
  gender?: string;
  age?: number;
  height?: string;
  weight?: number;
  skin?: string;
  eyes?: string;
  hair?: string;
}

/**
 * Main Character interface
 * Represents a complete D&D character for both 5e and 2024 rulesets
 */
export interface Character {
  // Basic Info
  id: string;
  name: string;
  class: string;
  level: number;
  species: string; // "race" in 5e, "species" in 2024
  background: string;
  subclass?: string;
  alignment: string;
  experiencePoints: number;
  ruleset: Ruleset; // Edition/ruleset identifier

  // Ability Scores & Modifiers
  abilities: AbilityScores;

  // Combat Stats
  hitPoints: HitPoints;
  armorClass: number;
  initiative: number;
  speed: number;
  proficiencyBonus: number;
  hitDice: HitDice;
  deathSaves: DeathSaves;
  heroicInspiration: number;

  // Skills (18 total)
  skills: Record<string, SkillProficiency>;

  // Saving Throws
  savingThrows: Record<string, SavingThrowProficiency>;

  // Equipment
  weapons: Weapon[];
  armor?: Armor;
  shield?: Shield;
  equipment: InventoryItem[];
  coins: Coins;

  // Spellcasting
  spellcasting?: Spellcasting;

  // Features & Traits
  classFeatures: Feature[];
  speciesTraits: Feature[];
  feats: Feat[];
  proficiencies: Proficiencies;

  // Character Details
  appearance: Appearance;
  backstory?: string;
  personalityTraits?: string[];
}
