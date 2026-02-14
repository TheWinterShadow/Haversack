/**
 * Roll20 dice roller implementation
 * Hooks into Roll20's sendChat API for dice rolls in campaign chat
 */

import type { IDiceRoller, RollResult, DiceRollOptions } from '@/types/dice';

// Declare Roll20 API types (if available)
declare global {
  interface Window {
    sendChat?: (name: string, message: string) => void;
  }
}

/**
 * Roll20DiceRoller class
 * Implements dice rolling via Roll20's sendChat API
 */
export class Roll20DiceRoller implements IDiceRoller {
  /**
   * Checks if Roll20 API is available
   * @returns True if Roll20 API is detected
   */
  private isRoll20Available(): boolean {
    return typeof window !== 'undefined' && typeof window.sendChat === 'function';
  }

  /**
   * Rolls dice via Roll20 API
   * @param notation - Dice notation (e.g., "2d6+3", "d20")
   * @param options - Optional roll options (advantage, disadvantage, modifier, character name)
   * @returns Promise resolving to roll result
   */
  async roll(notation: string, options: DiceRollOptions = {}): Promise<RollResult> {
    if (!this.isRoll20Available()) {
      throw new Error('Roll20 API not available. Falling back to local dice rolling.');
    }

    // Format roll for Roll20 chat
    // Roll20 uses [[dice notation]] syntax
    let rollMessage = `[[${notation}]]`;

    // Handle advantage/disadvantage
    if (options.advantage) {
      rollMessage = `[[{${notation},${notation}}kh1]]`; // Keep highest
    } else if (options.disadvantage) {
      rollMessage = `[[{${notation},${notation}}kl1]]`; // Keep lowest
    }

    // Add modifier if provided
    if (options.modifier) {
      const sign = options.modifier >= 0 ? '+' : '';
      rollMessage = `[[${notation}${sign}${options.modifier}]]`;
    }

    // Send to Roll20 chat
    const characterName = options.characterName || 'Character';
    window.sendChat!(characterName, rollMessage);

    // Note: Roll20 handles the actual rolling and display
    // We return a placeholder result since we can't get the actual roll result
    // In a real implementation, you might need to parse Roll20's response
    return {
      notation,
      rolls: [], // Roll20 handles this
      modifier: options.modifier || 0,
      total: 0, // Roll20 displays this
      backend: 'roll20',
    };
  }
}
