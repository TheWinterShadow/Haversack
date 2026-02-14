/**
 * Import/Export Component
 * Provides UI for importing and exporting character data
 */

import { useState } from 'react';
import type { Character } from '@/types/character';
import dependencyContainer from '@/config/dependencyContainer';
import { PDFImporter } from './PDFImporter';
import { Button } from '../Shared/Button';
import './ImportExport.css';

interface ImportExportProps {
  onCharacterImported?: (character: Character) => void;
}

/**
 * ImportExport component
 * Handles character import/export functionality
 */
export function ImportExport({ onCharacterImported }: ImportExportProps): JSX.Element {
  const [showPDFImporter, setShowPDFImporter] = useState(false);
  const [isExporting, setIsExporting] = useState(false);

  const handleExport = async (): Promise<void> => {
    setIsExporting(true);
    try {
      const storage = dependencyContainer.getStorageRepository();
      const jsonData = await storage.exportData();
      
      // Create download link
      const blob = new Blob([jsonData], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `haversack-characters-${new Date().toISOString().split('T')[0]}.json`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    } catch (error) {
      console.error('Export error:', error);
      alert('Failed to export characters. Please try again.');
    } finally {
      setIsExporting(false);
    }
  };

  const handleImportJSON = (): void => {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = '.json';
    input.onchange = async (e) => {
      const file = (e.target as HTMLInputElement).files?.[0];
      if (!file) return;

      try {
        const text = await file.text();
        const storage = dependencyContainer.getStorageRepository();
        const imported = await storage.importData(text);
        
        if (imported.length > 0 && onCharacterImported) {
          onCharacterImported(imported[0]);
        }
        
        alert(`Successfully imported ${imported.length} character(s)!`);
      } catch (error) {
        console.error('Import error:', error);
        alert(`Failed to import: ${error instanceof Error ? error.message : 'Unknown error'}`);
      }
    };
    input.click();
  };

  const handlePDFImport = (character: Character): void => {
    if (onCharacterImported) {
      onCharacterImported(character);
    }
    setShowPDFImporter(false);
  };

  return (
    <div className="import-export">
      <h3 className="import-export__title">Import & Export</h3>
      <div className="import-export__actions">
        <div className="import-export__section">
          <h4 className="import-export__section-title">Export</h4>
          <p className="import-export__description">Export all characters to a JSON file</p>
          <Button onClick={handleExport} variant="primary" disabled={isExporting}>
            {isExporting ? 'Exporting...' : 'Export to JSON'}
          </Button>
        </div>
        <div className="import-export__section">
          <h4 className="import-export__section-title">Import</h4>
          <p className="import-export__description">Import characters from JSON or PDF</p>
          <div className="import-export__import-buttons">
            <Button onClick={handleImportJSON} variant="secondary">
              Import from JSON
            </Button>
            <Button onClick={() => setShowPDFImporter(true)} variant="secondary">
              Import from PDF
            </Button>
          </div>
        </div>
      </div>

      {showPDFImporter && (
        <PDFImporter onImport={handlePDFImport} onClose={() => setShowPDFImporter(false)} />
      )}
    </div>
  );
}
