/**
 * Formula engine types
 */

export interface FormulaConfig {
  formula: string;
  description: string;
  table?: Record<string, number>;
}

export interface RulesetFormulas {
  abilityModifier: FormulaConfig;
  proficiencyBonus: FormulaConfig;
  armorClass: {
    unarmored: string;
    armored: string;
    description: string;
  };
  spellSaveDC: FormulaConfig;
  spellAttackBonus: FormulaConfig;
  skillBonus: FormulaConfig;
}
