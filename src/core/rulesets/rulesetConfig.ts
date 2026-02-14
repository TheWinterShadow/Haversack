/**
 * Ruleset configuration system
 * Handles differences between 5e and 2024 rulesets (terminology, optional features, UI labels)
 */

import type { Ruleset } from '@/types/character';

export interface RulesetConfig {
  terminology: {
    species: string; // "Race" in 5e, "Species" in 2024
    subclass: string;
    background: string;
  };
  features: {
    weaponMasteries?: boolean; // 2024 feature
    epicBoon?: boolean; // 2024 feature
  };
  uiLabels: {
    createCharacter: string;
    editCharacter: string;
    level: string;
    experience: string;
  };
}

/**
 * Ruleset configurations
 */
const rulesetConfigs: Record<Ruleset, RulesetConfig> = {
  '5e': {
    terminology: {
      species: 'Race',
      subclass: 'Subclass',
      background: 'Background',
    },
    features: {
      weaponMasteries: false,
      epicBoon: false,
    },
    uiLabels: {
      createCharacter: 'Create Character',
      editCharacter: 'Edit Character',
      level: 'Level',
      experience: 'Experience Points',
    },
  },
  '2024': {
    terminology: {
      species: 'Species',
      subclass: 'Subclass',
      background: 'Background',
    },
    features: {
      weaponMasteries: true,
      epicBoon: true,
    },
    uiLabels: {
      createCharacter: 'Create Character',
      editCharacter: 'Edit Character',
      level: 'Level',
      experience: 'Experience Points',
    },
  },
};

/**
 * Gets the ruleset configuration for a given ruleset
 * @param ruleset - D&D ruleset ('5e' or '2024')
 * @returns RulesetConfig object
 */
export function getRulesetConfig(ruleset: Ruleset): RulesetConfig {
  return rulesetConfigs[ruleset];
}

/**
 * Gets terminology for a given ruleset
 * @param ruleset - D&D ruleset
 * @param key - Terminology key
 * @returns Terminology string
 */
export function getTerminology(ruleset: Ruleset, key: keyof RulesetConfig['terminology']): string {
  return getRulesetConfig(ruleset).terminology[key];
}

/**
 * Checks if a feature is available for a ruleset
 * @param ruleset - D&D ruleset
 * @param feature - Feature name
 * @returns True if feature is available
 */
export function hasFeature(ruleset: Ruleset, feature: keyof RulesetConfig['features']): boolean {
  const config = getRulesetConfig(ruleset);
  return config.features[feature] === true;
}
