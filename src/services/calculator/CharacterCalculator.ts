/**
 * Character Calculator
 * Business logic for character calculations using FormulaEngine
 */

import type { Character, Ruleset } from '@/types/character';
import { getFormulaEngine } from '@/core/formulas/FormulaEngine';

/**
 * CharacterCalculator class
 * Provides methods for calculating character stats
 */
export class CharacterCalculator {
  private formulaEngine = getFormulaEngine();

  /**
   * Calculates ability modifier for a given ability score
   * @param score - Ability score
   * @param ruleset - D&D ruleset
   * @returns Ability modifier
   */
  calculateAbilityModifier(score: number, ruleset: Ruleset): number {
    return this.formulaEngine.calculateAbilityModifier(score, ruleset);
  }

  /**
   * Calculates proficiency bonus based on level
   * @param level - Character level
   * @param ruleset - D&D ruleset
   * @returns Proficiency bonus
   */
  calculateProficiencyBonus(level: number, ruleset: Ruleset): number {
    return this.formulaEngine.calculateProficiencyBonus(level, ruleset);
  }

  /**
   * Calculates skill bonus
   * @param character - Character object
   * @param skillName - Name of the skill
   * @returns Total skill bonus
   */
  calculateSkillBonus(character: Character, skillName: string): number {
    // Get ability modifier for the skill
    const skillAbilityMap: Record<string, keyof typeof character.abilities> = {
      Acrobatics: 'dexterity',
      'Animal Handling': 'wisdom',
      Arcana: 'intelligence',
      Athletics: 'strength',
      Deception: 'charisma',
      History: 'intelligence',
      Insight: 'wisdom',
      Intimidation: 'charisma',
      Investigation: 'intelligence',
      Medicine: 'wisdom',
      Nature: 'intelligence',
      Perception: 'wisdom',
      Performance: 'charisma',
      Persuasion: 'charisma',
      Religion: 'intelligence',
      'Sleight of Hand': 'dexterity',
      Stealth: 'dexterity',
      Survival: 'wisdom',
    };

    const abilityName = skillAbilityMap[skillName];
    if (!abilityName) {
      return 0;
    }

    const abilityScore = character.abilities[abilityName];
    const abilityModifier = this.calculateAbilityModifier(abilityScore, character.ruleset);
    const proficiencyBonus = this.calculateProficiencyBonus(character.level, character.ruleset);

    const skill = character.skills[skillName];
    const proficient = skill?.proficient || false;
    const expertise = skill?.expertise || false;

    return this.formulaEngine.calculateSkillBonus(
      abilityModifier,
      proficiencyBonus,
      proficient,
      expertise,
      character.ruleset
    );
  }

  /**
   * Calculates armor class
   * @param character - Character object
   * @returns Armor class
   */
  calculateArmorClass(character: Character): number {
    const dexModifier = this.calculateAbilityModifier(character.abilities.dexterity, character.ruleset);
    const armorBaseAC = character.armor?.baseAC;
    const shieldBonus = character.shield?.acBonus || 0;

    return this.formulaEngine.calculateArmorClass(dexModifier, armorBaseAC, shieldBonus, character.ruleset);
  }

  /**
   * Maps spellcasting ability string (e.g. WIS, INT) to character.abilities key
   */
  private spellcastingAbilityKey(ability: string): keyof Character['abilities'] | null {
    const map: Record<string, keyof Character['abilities']> = {
      str: 'strength',
      strength: 'strength',
      dex: 'dexterity',
      dexterity: 'dexterity',
      con: 'constitution',
      constitution: 'constitution',
      int: 'intelligence',
      intelligence: 'intelligence',
      wis: 'wisdom',
      wisdom: 'wisdom',
      cha: 'charisma',
      charisma: 'charisma',
    };
    const key = ability.toLowerCase().replace(/\s+/g, '');
    return map[key] ?? null;
  }

  /**
   * Calculates spell save DC
   * @param character - Character object
   * @returns Spell save DC
   */
  calculateSpellSaveDC(character: Character): number {
    if (!character.spellcasting) {
      return 0;
    }

    const proficiencyBonus = this.calculateProficiencyBonus(character.level, character.ruleset);
    const abilityKey = this.spellcastingAbilityKey(character.spellcasting.ability);
    const abilityModifier = abilityKey
      ? this.calculateAbilityModifier(character.abilities[abilityKey], character.ruleset)
      : 0;

    return this.formulaEngine.calculateSpellSaveDC(proficiencyBonus, abilityModifier, character.ruleset);
  }

  /**
   * Calculates spell attack bonus
   * @param character - Character object
   * @returns Spell attack bonus
   */
  calculateSpellAttackBonus(character: Character): number {
    if (!character.spellcasting) {
      return 0;
    }

    const proficiencyBonus = this.calculateProficiencyBonus(character.level, character.ruleset);
    const abilityKey = this.spellcastingAbilityKey(character.spellcasting.ability);
    const abilityModifier = abilityKey
      ? this.calculateAbilityModifier(character.abilities[abilityKey], character.ruleset)
      : 0;

    return this.formulaEngine.calculateSpellAttackBonus(proficiencyBonus, abilityModifier, character.ruleset);
  }

  /**
   * Recalculates all derived stats for a character
   * @param character - Character object to update
   * @returns Updated character with recalculated stats
   */
  recalculateCharacter(character: Character): Character {
    const updated = { ...character };

    // Recalculate proficiency bonus
    updated.proficiencyBonus = this.calculateProficiencyBonus(character.level, character.ruleset);

    // Recalculate armor class
    updated.armorClass = this.calculateArmorClass(updated);

    // Recalculate spellcasting stats if applicable
    if (updated.spellcasting) {
      updated.spellcasting.saveDC = this.calculateSpellSaveDC(updated);
      updated.spellcasting.attackBonus = this.calculateSpellAttackBonus(updated);
    }

    return updated;
  }
}

// Singleton instance
let calculatorInstance: CharacterCalculator | null = null;

/**
 * Gets the singleton CharacterCalculator instance
 * @returns CharacterCalculator instance
 */
export function getCharacterCalculator(): CharacterCalculator {
  if (!calculatorInstance) {
    calculatorInstance = new CharacterCalculator();
  }
  return calculatorInstance;
}

