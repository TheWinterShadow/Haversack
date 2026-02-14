/**
 * Storage factory
 * Creates appropriate storage implementation based on configuration
 */

import type { ICharacterRepository } from '@/types/storage';
import { LocalStorageRepository } from './implementations/LocalStorageRepository';

export type StorageBackend = 'localStorage' | 'indexeddb' | 'server';

/**
 * Creates a storage repository instance based on the backend type
 * @param backend - Storage backend type ('localStorage', 'indexeddb', or 'server')
 * @returns ICharacterRepository instance
 */
export function createStorageRepository(backend: StorageBackend = 'localStorage'): ICharacterRepository {
  switch (backend) {
    case 'localStorage':
      return new LocalStorageRepository();
    case 'indexeddb':
      // TODO: Implement IndexedDBRepository
      throw new Error('IndexedDB storage not yet implemented');
    case 'server':
      // TODO: Implement ServerRepository
      throw new Error('Server storage not yet implemented');
    default:
      return new LocalStorageRepository();
  }
}
