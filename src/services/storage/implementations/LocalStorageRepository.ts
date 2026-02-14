/**
 * LocalStorage implementation of ICharacterRepository
 * Stores character data in browser localStorage
 */

import type { ICharacterRepository } from '@/types/storage';
import type { Character } from '@/types/character';
import { STORAGE_KEYS } from '@/core/enums/constants';

/**
 * LocalStorageRepository class
 * Implements character data persistence using browser localStorage
 */
export class LocalStorageRepository implements ICharacterRepository {
  /**
   * Saves a character to localStorage
   * @param character - Character object to save
   * @returns Promise that resolves when save is complete
   */
  async saveCharacter(character: Character): Promise<void> {
    try {
      const characters = await this.getAllCharacters();
      const index = characters.findIndex((c) => c.id === character.id);

      if (index >= 0) {
        characters[index] = character;
      } else {
        characters.push(character);
      }

      localStorage.setItem(STORAGE_KEYS.CHARACTERS, JSON.stringify(characters));
    } catch (error) {
      throw new Error(`Failed to save character: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }
  }

  /**
   * Retrieves a character by ID
   * @param characterId - Unique character identifier
   * @returns Promise resolving to Character or null if not found
   */
  async getCharacter(characterId: string): Promise<Character | null> {
    try {
      const characters = await this.getAllCharacters();
      return characters.find((c) => c.id === characterId) || null;
    } catch (error) {
      throw new Error(`Failed to get character: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }
  }

  /**
   * Retrieves all characters
   * @returns Promise resolving to array of all characters
   */
  async getAllCharacters(): Promise<Character[]> {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.CHARACTERS);
      if (!data) {
        return [];
      }
      return JSON.parse(data) as Character[];
    } catch (error) {
      console.error('Error parsing characters from localStorage:', error);
      return [];
    }
  }

  /**
   * Deletes a character
   * @param characterId - Character ID to delete
   * @returns Promise that resolves when deletion is complete
   */
  async deleteCharacter(characterId: string): Promise<void> {
    try {
      const characters = await this.getAllCharacters();
      const filtered = characters.filter((c) => c.id !== characterId);
      localStorage.setItem(STORAGE_KEYS.CHARACTERS, JSON.stringify(filtered));
    } catch (error) {
      throw new Error(`Failed to delete character: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }
  }

  /**
   * Exports all character data as JSON
   * @returns Promise resolving to JSON string
   */
  async exportData(): Promise<string> {
    try {
      const characters = await this.getAllCharacters();
      return JSON.stringify(characters, null, 2);
    } catch (error) {
      throw new Error(`Failed to export data: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }
  }

  /**
   * Imports character data from JSON
   * @param jsonData - JSON string containing character data
   * @returns Promise resolving to array of imported characters
   */
  async importData(jsonData: string): Promise<Character[]> {
    try {
      const imported = JSON.parse(jsonData) as Character[];
      if (!Array.isArray(imported)) {
        throw new Error('Imported data must be an array of characters');
      }

      // Validate basic structure
      for (const char of imported) {
        if (!char.id || !char.name || !char.ruleset) {
          throw new Error('Invalid character data: missing required fields');
        }
      }

      // Merge with existing characters (replace duplicates by ID)
      const existing = await this.getAllCharacters();
      const existingIds = new Set(existing.map((c) => c.id));

      for (const char of imported) {
        if (existingIds.has(char.id)) {
          const index = existing.findIndex((c) => c.id === char.id);
          existing[index] = char;
        } else {
          existing.push(char);
        }
      }

      localStorage.setItem(STORAGE_KEYS.CHARACTERS, JSON.stringify(existing));
      return imported;
    } catch (error) {
      throw new Error(`Failed to import data: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }
  }
}
