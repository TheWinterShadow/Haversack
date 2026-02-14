/**
 * Dice service wrapper
 * Selects appropriate dice implementation based on configuration
 */

import type { IDiceRoller } from '@/types/dice';
import { LocalDiceRoller } from './implementations/LocalDiceRoller';
import { Roll20DiceRoller } from './implementations/Roll20DiceRoller';

export type DiceBackend = 'local' | 'roll20';

/**
 * Creates a dice roller instance based on the backend type
 * @param backend - Dice backend type ('local' or 'roll20')
 * @returns IDiceRoller instance
 */
export function createDiceRoller(backend: DiceBackend = 'local'): IDiceRoller {
  switch (backend) {
    case 'local':
      return new LocalDiceRoller();
    case 'roll20':
      return new Roll20DiceRoller();
    default:
      return new LocalDiceRoller();
  }
}

// Default dice service instance
let diceServiceInstance: IDiceRoller | null = null;

/**
 * Gets the dice service instance
 * @param backend - Optional backend override
 * @returns IDiceRoller instance
 */
export function getDiceService(backend?: DiceBackend): IDiceRoller {
  if (!diceServiceInstance || backend) {
    diceServiceInstance = createDiceRoller(backend);
  }
  return diceServiceInstance;
}
