/**
 * PDF Importer Component
 * Allows users to upload and import character sheets from PDF files
 */

import { useState, useRef } from 'react';
import type { Character } from '@/types/character';
import { parsePDFCharacter } from '@/services/pdf/PDFCharacterParser';
import { Button } from '../Shared/Button';
import { Modal } from '../Shared/Modal';
import './PDFImporter.css';

interface PDFImporterProps {
  onImport: (character: Character) => void;
  onClose: () => void;
}

/**
 * PDFImporter component
 * Handles PDF file upload and parsing
 */
export function PDFImporter({ onImport, onClose }: PDFImporterProps): JSX.Element {
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [preview, setPreview] = useState<Character | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileSelect = async (event: React.ChangeEvent<HTMLInputElement>): Promise<void> => {
    const file = event.target.files?.[0];
    if (!file) return;

    if (file.type !== 'application/pdf') {
      setError('Please select a PDF file');
      return;
    }

    setIsProcessing(true);
    setError(null);
    setPreview(null);

    try {
      // Read PDF file
      const arrayBuffer = await file.arrayBuffer();
      
      // Use pdf-parse library to extract text
      // Note: pdf-parse works in Node.js, for browser we need pdf.js
      // For now, we'll use a browser-compatible approach
      const pdfText = await extractTextFromPDF(arrayBuffer);
      
      // Parse the character data
      const character = parsePDFCharacter(pdfText);
      setPreview(character);
    } catch (err) {
      console.error('PDF import error:', err);
      setError(err instanceof Error ? err.message : 'Failed to import PDF. Please ensure it is a valid D&D character sheet.');
    } finally {
      setIsProcessing(false);
    }
  };

  const handleImport = (): void => {
    if (preview) {
      onImport(preview);
      onClose();
    }
  };

  const handleReset = (): void => {
    setPreview(null);
    setError(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  return (
    <Modal isOpen={true} onClose={onClose} title="Import Character from PDF" size="large">
      <div className="pdf-importer">
        <div className="pdf-importer__upload">
          <input
            ref={fileInputRef}
            type="file"
            accept=".pdf"
            onChange={handleFileSelect}
            className="pdf-importer__file-input"
            id="pdf-file-input"
            disabled={isProcessing}
          />
          <label htmlFor="pdf-file-input" className="pdf-importer__file-label">
            {isProcessing ? (
              <div className="pdf-importer__processing">
                <div className="pdf-importer__spinner" />
                <span>Processing PDF...</span>
              </div>
            ) : (
              <>
                <span className="pdf-importer__upload-icon">📄</span>
                <span>Choose PDF File</span>
                <span className="pdf-importer__hint">Select a D&D character sheet PDF</span>
              </>
            )}
          </label>
        </div>

        {error && (
          <div className="pdf-importer__error">
            <span className="pdf-importer__error-icon">⚠️</span>
            <span>{error}</span>
          </div>
        )}

        {preview && (
          <div className="pdf-importer__preview">
            <h4 className="pdf-importer__preview-title">Imported Character Preview</h4>
            <div className="pdf-importer__preview-content">
              <div className="pdf-importer__preview-row">
                <strong>Name:</strong> {preview.name}
              </div>
              <div className="pdf-importer__preview-row">
                <strong>Class:</strong> {preview.class} {preview.level}
              </div>
              <div className="pdf-importer__preview-row">
                <strong>Species:</strong> {preview.species}
              </div>
              <div className="pdf-importer__preview-row">
                <strong>Background:</strong> {preview.background}
              </div>
              <div className="pdf-importer__preview-row">
                <strong>Ruleset:</strong> {preview.ruleset}
              </div>
              <div className="pdf-importer__preview-row">
                <strong>HP:</strong> {preview.hitPoints.current} / {preview.hitPoints.max}
              </div>
              <div className="pdf-importer__preview-row">
                <strong>AC:</strong> {preview.armorClass}
              </div>
              {preview.spellcasting && (
                <div className="pdf-importer__preview-row">
                  <strong>Spellcasting:</strong> {preview.spellcasting.cantrips.length} cantrips, {preview.spellcasting.spells.length} spells
                </div>
              )}
            </div>
            <div className="pdf-importer__actions">
              <Button onClick={handleImport} variant="primary">
                Import Character
              </Button>
              <Button onClick={handleReset} variant="secondary">
                Try Another File
              </Button>
            </div>
          </div>
        )}
      </div>
    </Modal>
  );
}

/**
 * Extracts text from PDF using pdf.js
 */
async function extractTextFromPDF(arrayBuffer: ArrayBuffer): Promise<string> {
  try {
    // Dynamically import pdf.js
    const pdfjsLib = await import('pdfjs-dist');
    
    // Set worker source for pdf.js - use local worker file
    if (typeof window !== 'undefined') {
      // Use local worker file from public directory (copied during build)
      // This avoids CDN loading issues
      pdfjsLib.GlobalWorkerOptions.workerSrc = '/pdf.worker.min.mjs';
    }

    // Load PDF document
    const loadingTask = pdfjsLib.getDocument({ data: arrayBuffer });
    const pdf = await loadingTask.promise;
    
    let fullText = '';

    // Extract text from all pages
    for (let pageNum = 1; pageNum <= pdf.numPages; pageNum++) {
      const page = await pdf.getPage(pageNum);
      const textContent = await page.getTextContent();
      const pageText = textContent.items
        .map((item) => {
          if ('str' in item) {
            return item.str;
          }
          return '';
        })
        .join(' ');
      fullText += pageText + '\n';
    }

    return fullText;
  } catch (error) {
    console.error('PDF extraction error:', error);
    
    // Provide more helpful error message
    if (error instanceof Error && error.message.includes('worker')) {
      throw new Error(
        'PDF worker failed to load. Please check your internet connection or try again. If the problem persists, the PDF format may not be supported.'
      );
    }
    
    throw new Error(
      `Failed to extract text from PDF: ${error instanceof Error ? error.message : 'Unknown error'}. Please ensure the PDF is a valid D&D character sheet.`
    );
  }
}
