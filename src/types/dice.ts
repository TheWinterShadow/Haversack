/**
 * Dice rolling types and interfaces
 */

export interface RollResult {
  notation: string;
  rolls: number[];
  modifier: number;
  total: number;
  backend: 'local' | 'roll20';
  raw?: unknown; // For Roll20 raw response
}

export interface DiceRollOptions {
  advantage?: boolean;
  disadvantage?: boolean;
  modifier?: number;
  characterName?: string;
}

/**
 * Interface for dice rolling services
 */
export interface IDiceRoller {
  /**
   * Rolls dice using the specified notation
   * @param notation - Dice notation (e.g., "2d6+3", "d20")
   * @param options - Optional roll options (advantage, disadvantage, modifier, character name)
   * @returns Promise resolving to roll result
   */
  roll(notation: string, options?: DiceRollOptions): Promise<RollResult>;
}
