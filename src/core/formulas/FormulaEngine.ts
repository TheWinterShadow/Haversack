/**
 * Formula Engine
 * Loads and interprets D&D calculation formulas from JSON configuration files
 */

import type { Ruleset } from '@/types/character';
import type { RulesetFormulas } from './types';
import formulas5e from './rulesets/5e.json';
import formulas2024 from './rulesets/2024.json';

/**
 * FormulaEngine class that loads and interprets formula JSON files
 * Supports caching for performance
 */
export class FormulaEngine {
  private cache: Map<string, unknown> = new Map();
  private formulas: Record<Ruleset, RulesetFormulas>;

  constructor() {
    // Load formulas for each ruleset
    this.formulas = {
      '5e': formulas5e as RulesetFormulas,
      '2024': formulas2024 as RulesetFormulas,
    };
  }

  /**
   * Gets the formula configuration for a specific calculation
   * @param ruleset - The D&D ruleset ('5e' or '2024')
   * @param formulaName - Name of the formula to retrieve
   * @returns The formula configuration
   */
  getFormula(ruleset: Ruleset, formulaName: keyof RulesetFormulas): unknown {
    const cacheKey = `${ruleset}-${formulaName}`;
    if (this.cache.has(cacheKey)) {
      return this.cache.get(cacheKey);
    }

    const formula = this.formulas[ruleset][formulaName];
    this.cache.set(cacheKey, formula);
    return formula;
  }

  /**
   * Evaluates a simple formula string with variable substitution
   * Supports basic math operations: +, -, *, /, floor, ceil
   * @param formula - Formula string (e.g., "floor((score - 10) / 2)")
   * @param variables - Object with variable values to substitute
   * @returns Calculated result
   */
  evaluate(formula: string, variables: Record<string, number | boolean>): number {
    // Replace variables in formula
    let expression = formula;
    for (const [key, value] of Object.entries(variables)) {
      const regex = new RegExp(`\\b${key}\\b`, 'g');
      expression = expression.replace(regex, String(value));
    }

    // Replace function calls
    expression = expression.replace(/floor\(/g, 'Math.floor(');
    expression = expression.replace(/ceil\(/g, 'Math.ceil(');
    expression = expression.replace(/round\(/g, 'Math.round(');

    // Replace ternary operators (simple support)
    // This is a simplified parser - for complex formulas, consider a proper parser library
    expression = expression.replace(/\?/g, ' ? ');
    expression = expression.replace(/:/g, ' : ');

    try {
      // Use Function constructor for safe evaluation
      // In production, consider using a proper expression parser library
      const result = new Function('return ' + expression)();
      return typeof result === 'number' ? result : 0;
    } catch (error) {
      console.error(`Error evaluating formula: ${formula}`, error);
      return 0;
    }
  }

  /**
   * Calculates ability modifier
   * @param score - Ability score
   * @param ruleset - D&D ruleset
   * @returns Ability modifier
   */
  calculateAbilityModifier(score: number, ruleset: Ruleset): number {
    const config = this.getFormula(ruleset, 'abilityModifier') as { formula: string };
    return this.evaluate(config.formula, { score });
  }

  /**
   * Calculates proficiency bonus
   * @param level - Character level
   * @param ruleset - D&D ruleset
   * @returns Proficiency bonus
   */
  calculateProficiencyBonus(level: number, ruleset: Ruleset): number {
    const config = this.getFormula(ruleset, 'proficiencyBonus') as { formula: string };
    return this.evaluate(config.formula, { level });
  }

  /**
   * Calculates skill bonus
   * @param abilityModifier - Relevant ability modifier
   * @param proficiencyBonus - Character's proficiency bonus
   * @param proficient - Whether the skill is proficient
   * @param expertise - Whether the skill has expertise
   * @param ruleset - D&D ruleset
   * @returns Total skill bonus
   */
  calculateSkillBonus(
    abilityModifier: number,
    proficiencyBonus: number,
    proficient: boolean,
    expertise: boolean,
    ruleset: Ruleset
  ): number {
    const config = this.getFormula(ruleset, 'skillBonus') as { formula: string };
    return this.evaluate(config.formula, {
      abilityModifier,
      proficiencyBonus,
      proficient: proficient ? 1 : 0,
      expertise: expertise ? 1 : 0,
    });
  }

  /**
   * Calculates spell save DC
   * @param proficiencyBonus - Character's proficiency bonus
   * @param spellcastingAbilityModifier - Spellcasting ability modifier
   * @param ruleset - D&D ruleset
   * @returns Spell save DC
   */
  calculateSpellSaveDC(
    proficiencyBonus: number,
    spellcastingAbilityModifier: number,
    ruleset: Ruleset
  ): number {
    const config = this.getFormula(ruleset, 'spellSaveDC') as { formula: string };
    return this.evaluate(config.formula, {
      proficiencyBonus,
      spellcastingAbilityModifier,
    });
  }

  /**
   * Calculates spell attack bonus
   * @param proficiencyBonus - Character's proficiency bonus
   * @param spellcastingAbilityModifier - Spellcasting ability modifier
   * @param ruleset - D&D ruleset
   * @returns Spell attack bonus
   */
  calculateSpellAttackBonus(
    proficiencyBonus: number,
    spellcastingAbilityModifier: number,
    ruleset: Ruleset
  ): number {
    const config = this.getFormula(ruleset, 'spellAttackBonus') as { formula: string };
    return this.evaluate(config.formula, {
      proficiencyBonus,
      spellcastingAbilityModifier,
    });
  }

  /**
   * Calculates armor class
   * @param dexModifier - Dexterity modifier
   * @param armorBaseAC - Base AC from armor (if wearing armor)
   * @param shieldBonus - AC bonus from shield (if equipped)
   * @param ruleset - D&D ruleset
   * @returns Armor class
   */
  calculateArmorClass(
    dexModifier: number,
    armorBaseAC?: number,
    shieldBonus?: number,
    ruleset: Ruleset = '5e'
  ): number {
    const config = this.getFormula(ruleset, 'armorClass') as {
      unarmored: string;
      armored: string;
    };

    if (armorBaseAC !== undefined) {
      return this.evaluate(config.armored, {
        armorBaseAC,
        dexModifier,
        shieldBonus: shieldBonus || 0,
      });
    }

    return this.evaluate(config.unarmored, { dexModifier });
  }
}

// Singleton instance
let formulaEngineInstance: FormulaEngine | null = null;

/**
 * Gets the singleton FormulaEngine instance
 * @returns FormulaEngine instance
 */
export function getFormulaEngine(): FormulaEngine {
  if (!formulaEngineInstance) {
    formulaEngineInstance = new FormulaEngine();
  }
  return formulaEngineInstance;
}
