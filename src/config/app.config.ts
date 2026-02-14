/**
 * Application configuration
 * Centralized config for storage backend, dice backend, and API keys
 */

import type { StorageBackend } from '@/services/storage/storageFactory';
import type { DiceBackend } from '@/services/dice/diceService';

export interface AppConfig {
  storage: {
    backend: StorageBackend;
    serverUrl: string;
    apiKey: string;
  };
  dice: {
    backend: DiceBackend;
    roll20ApiKey: string;
  };
}

/**
 * Application configuration
 * Can be overridden via environment variables
 */
export const APP_CONFIG: AppConfig = {
  storage: {
    backend: ((import.meta as { env?: { VITE_STORAGE_BACKEND?: string } }).env?.VITE_STORAGE_BACKEND as StorageBackend) || 'localStorage',
    serverUrl: (import.meta as { env?: { VITE_API_URL?: string } }).env?.VITE_API_URL || '',
    apiKey: (import.meta as { env?: { VITE_API_KEY?: string } }).env?.VITE_API_KEY || '',
  },
  dice: {
    backend: ((import.meta as { env?: { VITE_DICE_BACKEND?: string } }).env?.VITE_DICE_BACKEND as DiceBackend) || 'local',
    roll20ApiKey: (import.meta as { env?: { VITE_ROLL20_API_KEY?: string } }).env?.VITE_ROLL20_API_KEY || '',
  },
};
