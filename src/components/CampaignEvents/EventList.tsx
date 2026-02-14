/**
 * Campaign Events / Notes
 * Add, edit, and persist campaign notes in localStorage
 */

import { useState, useCallback } from 'react';
import { STORAGE_KEYS } from '@/core/enums/constants';
import './EventList.css';

export interface CampaignNote {
  id: string;
  title: string;
  content: string;
  createdAt: string;
}

function loadNotes(): CampaignNote[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.EVENTS);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as CampaignNote[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function saveNotes(notes: CampaignNote[]): void {
  localStorage.setItem(STORAGE_KEYS.EVENTS, JSON.stringify(notes));
}

export function CampaignEvents(): JSX.Element {
  const [notes, setNotes] = useState<CampaignNote[]>(loadNotes);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [newTitle, setNewTitle] = useState('');
  const [newContent, setNewContent] = useState('');
  const [showForm, setShowForm] = useState(false);

  const persist = useCallback((next: CampaignNote[]) => {
    setNotes(next);
    saveNotes(next);
  }, []);

  const addNote = (): void => {
    const title = newTitle.trim() || 'Untitled note';
    const content = newContent.trim();
    const note: CampaignNote = {
      id: `note-${Date.now()}-${Math.random().toString(36).slice(2)}`,
      title,
      content,
      createdAt: new Date().toISOString(),
    };
    persist([...notes, note]);
    setNewTitle('');
    setNewContent('');
    setShowForm(false);
  };

  const updateNote = (id: string, updates: Partial<Pick<CampaignNote, 'title' | 'content'>>): void => {
    persist(notes.map((n) => (n.id === id ? { ...n, ...updates } : n)));
    setEditingId(null);
  };

  const deleteNote = (id: string): void => {
    persist(notes.filter((n) => n.id !== id));
    setEditingId(null);
  };

  return (
    <div className="campaign-events">
      <div className="campaign-events__header">
        <h3 className="campaign-events__title">Campaign Notes</h3>
        <button
          type="button"
          className="campaign-events__add"
          onClick={() => setShowForm(!showForm)}
          aria-label={showForm ? 'Cancel new note' : 'Add note'}
        >
          {showForm ? 'Cancel' : '+ Add note'}
        </button>
      </div>

      {showForm && (
        <div className="campaign-events__form">
          <input
            type="text"
            className="campaign-events__input"
            placeholder="Note title"
            value={newTitle}
            onChange={(e) => setNewTitle(e.target.value)}
            aria-label="Note title"
          />
          <textarea
            className="campaign-events__textarea"
            placeholder="Write your note…"
            value={newContent}
            onChange={(e) => setNewContent(e.target.value)}
            rows={3}
            aria-label="Note content"
          />
          <button type="button" className="campaign-events__submit" onClick={addNote}>
            Save note
          </button>
        </div>
      )}

      <div className="campaign-events__list">
        {notes.length === 0 && !showForm && (
          <p className="campaign-events__placeholder">No notes yet. Add one to track session events, NPCs, or plot hooks.</p>
        )}
        {notes.map((note) => (
          <div key={note.id} className="campaign-events__card">
            {editingId === note.id ? (
              <>
                <input
                  type="text"
                  className="campaign-events__input"
                  value={note.title}
                  onChange={(e) => updateNote(note.id, { title: e.target.value })}
                  onBlur={() => setEditingId(null)}
                  autoFocus
                  aria-label="Edit title"
                />
                <textarea
                  className="campaign-events__textarea campaign-events__textarea--small"
                  value={note.content}
                  onChange={(e) => updateNote(note.id, { content: e.target.value })}
                  onBlur={() => setEditingId(null)}
                  rows={2}
                  aria-label="Edit content"
                />
              </>
            ) : (
              <>
                <div className="campaign-events__card-head">
                  <h4 className="campaign-events__card-title">{note.title}</h4>
                  <span className="campaign-events__card-date">
                    {new Date(note.createdAt).toLocaleDateString(undefined, { dateStyle: 'short' })}
                  </span>
                  <div className="campaign-events__card-actions">
                    <button type="button" className="campaign-events__btn campaign-events__btn--edit" onClick={() => setEditingId(note.id)} aria-label="Edit">Edit</button>
                    <button type="button" className="campaign-events__btn campaign-events__btn--delete" onClick={() => deleteNote(note.id)} aria-label="Delete">Delete</button>
                  </div>
                </div>
                {note.content && <p className="campaign-events__card-content">{note.content}</p>}
              </>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
