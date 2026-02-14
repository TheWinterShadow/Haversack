/**
 * Main App Component
 */

import { useState, useEffect } from 'react';
import { ThemeProvider } from '@/themes/ThemeProvider';
import { LayoutProvider } from '@/layouts/LayoutProvider';
import { CharacterSheet } from '@/components/CharacterSheet/CharacterSheet';
import { ThemeSelector } from '@/components/ThemeSelector/ThemeSelector';
import { LayoutSelector } from '@/components/LayoutSelector/LayoutSelector';
import { ImportExport } from '@/components/ImportExport/ImportExport';
import type { Character } from '@/types/character';
import dependencyContainer from '@/config/dependencyContainer';
import { useKeyboardShortcuts } from '@/hooks/useKeyboardShortcuts';
import './App.css';

/**
 * Creates a default character for demonstration
 */
function createDefaultCharacter(): Character {
  return {
    id: '1',
    name: 'Sample Character',
    class: 'Fighter',
    level: 1,
    species: 'Human',
    background: 'Soldier',
    alignment: 'Lawful Good',
    experiencePoints: 0,
    ruleset: '5e',
    abilities: {
      strength: 16,
      dexterity: 14,
      constitution: 15,
      intelligence: 12,
      wisdom: 13,
      charisma: 10,
    },
    hitPoints: {
      current: 12,
      max: 12,
    },
    armorClass: 16,
    initiative: 2,
    speed: 30,
    proficiencyBonus: 2,
    hitDice: {
      type: 'd10',
      current: 1,
      max: 1,
    },
    deathSaves: {
      successes: 0,
      failures: 0,
    },
    heroicInspiration: 0,
    skills: {},
    savingThrows: {},
    weapons: [],
    equipment: [],
    coins: {
      cp: 0,
      sp: 0,
      ep: 0,
      gp: 150,
      pp: 0,
    },
    classFeatures: [],
    speciesTraits: [],
    feats: [],
    proficiencies: {
      weapons: [],
      armor: [],
      tools: [],
      languages: [],
    },
    appearance: {},
  };
}

function AppContent(): JSX.Element {
  const [character, setCharacter] = useState<Character>(createDefaultCharacter());
  const [showSettings, setShowSettings] = useState(false);
  const [showImportExport, setShowImportExport] = useState(false);
  const [toast, setToast] = useState('');

  // Load saved character from storage on mount
  useEffect(() => {
    const storage = dependencyContainer.getStorageRepository();
    storage.getAllCharacters().then((saved) => {
      if (saved.length > 0) {
        setCharacter(saved[0]);
      }
    });
  }, []);

  const handleCharacterUpdate = (updated: Character): void => {
    setCharacter(updated);
    const storage = dependencyContainer.getStorageRepository();
    storage.saveCharacter(updated).catch(console.error);
  };

  const handleShareCharacter = (c: Character): void => {
    const blob = new Blob([JSON.stringify(c, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `character-${c.name.replace(/\s+/g, '-')}-${Date.now()}.json`;
    a.click();
    URL.revokeObjectURL(url);
    setToast('Character exported');
    setTimeout(() => setToast(''), 2500);
  };

  // Keyboard shortcuts
  useKeyboardShortcuts([
    {
      key: 't',
      ctrl: true,
      handler: () => setShowSettings(!showSettings),
    },
    {
      key: 'i',
      ctrl: true,
      handler: () => setShowImportExport(!showImportExport),
    },
    {
      key: 's',
      ctrl: true,
      handler: () => {
        const storage = dependencyContainer.getStorageRepository();
        storage.exportData().then((data) => {
          const blob = new Blob([data], { type: 'application/json' });
          const url = URL.createObjectURL(blob);
          const a = document.createElement('a');
          a.href = url;
          a.download = `character-${character.name}-${Date.now()}.json`;
          a.click();
          URL.revokeObjectURL(url);
        });
      },
    },
  ]);

  return (
    <div className="app">
      <header className="app__header">
        <h1 className="app__title">Haversack - D&D Character Manager</h1>
        <div className="app__header-actions">
          <button
            className="app__header-button"
            onClick={() => setShowImportExport(!showImportExport)}
            type="button"
            aria-label="Toggle import/export"
            title="Import/Export (Ctrl+I)"
          >
            📥
          </button>
          <button
            className="app__header-button"
            onClick={() => setShowSettings(!showSettings)}
            type="button"
            aria-label="Toggle settings"
            title="Toggle Settings (Ctrl+T)"
          >
            ⚙️
          </button>
        </div>
      </header>
      {showSettings && (
        <div className="app__settings">
          <div className="app__settings-section">
            <ThemeSelector />
          </div>
          <div className="app__settings-section">
            <LayoutSelector />
          </div>
        </div>
      )}
      {showImportExport && (
        <div className="app__import-export">
          <ImportExport
            onCharacterImported={(importedCharacter) => {
              setCharacter(importedCharacter);
              setShowImportExport(false);
            }}
          />
        </div>
      )}
      <main className="app__main">
        <CharacterSheet
          character={character}
          onUpdate={handleCharacterUpdate}
          onShare={handleShareCharacter}
          onManage={() => setShowSettings(true)}
          onManageCustom={() => setShowImportExport(true)}
        />
      </main>
      {toast && (
        <div className="app__toast" role="status">
          {toast}
        </div>
      )}
    </div>
  );
}

function App(): JSX.Element {
  return (
    <ThemeProvider>
      <LayoutProvider>
        <AppContent />
      </LayoutProvider>
    </ThemeProvider>
  );
}

export default App;
