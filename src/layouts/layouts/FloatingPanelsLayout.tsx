/**
 * Floating Panels Layout
 * Overlay panels on main view, modern app-like interface
 */

import { useState, type ReactNode } from 'react';
import type { LayoutProps } from '@/types/layout';
import './FloatingPanelsLayout.css';

type PanelId = 'stats' | 'combat' | 'spells' | 'equipment' | 'notes';

interface Panel {
  id: PanelId;
  label: string;
  content: ReactNode;
}

/**
 * FloatingPanelsLayout component
 * Displays character sheet sections as floating overlay panels
 */
export function FloatingPanelsLayout({ sections }: LayoutProps): JSX.Element {
  const [activePanel, setActivePanel] = useState<PanelId | null>('stats');
  const [panelsOpen, setPanelsOpen] = useState<Set<PanelId>>(new Set(['stats']));

  const panels: Panel[] = [
    { id: 'stats', label: 'Stats', content: sections.stats },
    { id: 'combat', label: 'Combat', content: sections.combat },
    { id: 'spells', label: 'Spells', content: sections.spells },
    { id: 'equipment', label: 'Equipment', content: sections.equipment },
    { id: 'notes', label: 'Notes', content: sections.notes },
  ];

  const togglePanel = (id: PanelId): void => {
    const newOpen = new Set(panelsOpen);
    if (newOpen.has(id)) {
      newOpen.delete(id);
      if (activePanel === id) {
        setActivePanel(null);
      }
    } else {
      newOpen.add(id);
      setActivePanel(id);
    }
    setPanelsOpen(newOpen);
  };

  return (
    <div className="floating-panels-layout">
      <div className="floating-panels-layout__toolbar">
        {panels.map((panel) => (
          <button
            key={panel.id}
            className={`floating-panels-layout__toolbar-button ${panelsOpen.has(panel.id) ? 'floating-panels-layout__toolbar-button--active' : ''}`}
            onClick={() => togglePanel(panel.id)}
            type="button"
          >
            {panel.label}
          </button>
        ))}
      </div>
      <div className="floating-panels-layout__panels">
        {panels.map((panel) => (
          <div
            key={panel.id}
            className={`floating-panels-layout__panel ${panelsOpen.has(panel.id) ? 'floating-panels-layout__panel--open' : ''} ${activePanel === panel.id ? 'floating-panels-layout__panel--active' : ''}`}
          >
            <div className="floating-panels-layout__panel-header">
              <h3 className="floating-panels-layout__panel-title">{panel.label}</h3>
              <button
                className="floating-panels-layout__panel-close"
                onClick={() => togglePanel(panel.id)}
                type="button"
                aria-label="Close panel"
              >
                ×
              </button>
            </div>
            <div className="floating-panels-layout__panel-content">{panel.content}</div>
          </div>
        ))}
      </div>
      {activePanel && (
        <div
          className="floating-panels-layout__backdrop"
          onClick={() => {
            setActivePanel(null);
            setPanelsOpen(new Set());
          }}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'Escape') {
              setActivePanel(null);
              setPanelsOpen(new Set());
            }
          }}
        />
      )}
    </div>
  );
}
