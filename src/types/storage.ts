/**
 * Storage interface types for character data persistence
 */

import type { Character } from './character';

/**
 * Interface for character data persistence.
 * Implementations can use localStorage, IndexedDB, or server APIs.
 */
export interface ICharacterRepository {
  /**
   * Saves a character to storage
   * @param character - Character object to save
   * @returns Promise that resolves when save is complete
   * @throws Error if character validation fails or save operation fails
   */
  saveCharacter(character: Character): Promise<void>;

  /**
   * Retrieves a character by ID
   * @param characterId - Unique character identifier
   * @returns Promise resolving to Character or null if not found
   */
  getCharacter(characterId: string): Promise<Character | null>;

  /**
   * Retrieves all characters
   * @returns Promise resolving to array of all characters
   */
  getAllCharacters(): Promise<Character[]>;

  /**
   * Deletes a character
   * @param characterId - Character ID to delete
   * @returns Promise that resolves when deletion is complete
   */
  deleteCharacter(characterId: string): Promise<void>;

  /**
   * Exports all character data as JSON
   * @returns Promise resolving to JSON string
   */
  exportData(): Promise<string>;

  /**
   * Imports character data from JSON
   * @param jsonData - JSON string containing character data
   * @returns Promise resolving to array of imported characters
   * @throws Error if JSON is invalid or validation fails
   */
  importData(jsonData: string): Promise<Character[]>;
}
