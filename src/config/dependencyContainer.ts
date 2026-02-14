/**
 * Dependency Injection Container
 * Manages service dependencies and provides singleton instances
 */

import type { ICharacterRepository } from '@/types/storage';
import type { IDiceRoller } from '@/types/dice';
import { createStorageRepository } from '@/services/storage/storageFactory';
import { createDiceRoller } from '@/services/dice/diceService';
import { APP_CONFIG } from './app.config';

/**
 * Dependency container singleton
 */
class DependencyContainer {
  private storageRepository: ICharacterRepository | null = null;
  private diceRoller: IDiceRoller | null = null;

  /**
   * Gets the storage repository instance
   * @returns ICharacterRepository instance
   */
  getStorageRepository(): ICharacterRepository {
    if (!this.storageRepository) {
      this.storageRepository = createStorageRepository(APP_CONFIG.storage.backend);
    }
    return this.storageRepository;
  }

  /**
   * Gets the dice roller instance
   * @returns IDiceRoller instance
   */
  getDiceRoller(): IDiceRoller {
    if (!this.diceRoller) {
      this.diceRoller = createDiceRoller(APP_CONFIG.dice.backend);
    }
    return this.diceRoller;
  }

  /**
   * Resets all dependencies (useful for testing)
   */
  reset(): void {
    this.storageRepository = null;
    this.diceRoller = null;
  }
}

// Singleton instance
const container = new DependencyContainer();

export default container;
