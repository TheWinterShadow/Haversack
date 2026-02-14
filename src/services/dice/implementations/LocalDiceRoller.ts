/**
 * Local dice roller implementation
 * Handles dice rolling locally without external dependencies
 */

import type { IDiceRoller, RollResult, DiceRollOptions } from '@/types/dice';

/**
 * Parses dice notation (e.g., "2d6+3", "d20")
 * @param notation - Dice notation string
 * @returns Object with count, sides, and modifier
 */
function parseDiceNotation(notation: string): { count: number; sides: number; modifier: number } {
  // Remove whitespace
  notation = notation.trim().toLowerCase();

  // Extract modifier
  let modifier = 0;
  const modifierMatch = notation.match(/([+-]\d+)$/);
  if (modifierMatch) {
    modifier = parseInt(modifierMatch[1], 10);
    notation = notation.replace(/([+-]\d+)$/, '');
  }

  // Parse dice part (e.g., "2d6" or "d20")
  const diceMatch = notation.match(/(\d*)d(\d+)/);
  if (!diceMatch) {
    throw new Error(`Invalid dice notation: ${notation}`);
  }

  const count = diceMatch[1] ? parseInt(diceMatch[1], 10) : 1;
  const sides = parseInt(diceMatch[2], 10);

  return { count, sides, modifier };
}

/**
 * Rolls a single die
 * @param sides - Number of sides on the die
 * @returns Random number between 1 and sides
 */
function rollDie(sides: number): number {
  return Math.floor(Math.random() * sides) + 1;
}

/**
 * LocalDiceRoller class
 * Implements dice rolling using JavaScript Math.random()
 */
export class LocalDiceRoller implements IDiceRoller {
  /**
   * Rolls dice using the specified notation
   * @param notation - Dice notation (e.g., "2d6+3", "d20")
   * @param options - Optional roll options (advantage, disadvantage, modifier, character name)
   * @returns Promise resolving to roll result
   */
  async roll(notation: string, options: DiceRollOptions = {}): Promise<RollResult> {
    const { count, sides, modifier: notationModifier } = parseDiceNotation(notation);
    const totalModifier = (options.modifier || 0) + notationModifier;

    let rolls: number[];

    // Handle advantage/disadvantage for d20 rolls
    if (sides === 20 && count === 1) {
      if (options.advantage) {
        const roll1 = rollDie(20);
        const roll2 = rollDie(20);
        rolls = [Math.max(roll1, roll2)];
      } else if (options.disadvantage) {
        const roll1 = rollDie(20);
        const roll2 = rollDie(20);
        rolls = [Math.min(roll1, roll2)];
      } else {
        rolls = [rollDie(20)];
      }
    } else {
      // Regular dice roll
      rolls = Array.from({ length: count }, () => rollDie(sides));
    }

    const total = rolls.reduce((sum, roll) => sum + roll, 0) + totalModifier;

    return {
      notation,
      rolls,
      modifier: totalModifier,
      total,
      backend: 'local',
    };
  }
}
