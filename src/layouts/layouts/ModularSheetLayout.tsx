/**
 * Modular Sheet Layout
 * D&D Beyond style: banner, top combat strip, left sidebar (saves/senses/proficiencies), tabbed main content
 */

import { useState, type ReactNode } from 'react';
import type { LayoutProps } from '@/types/layout';
import './ModularSheetLayout.css';

type TabId = 'stats' | 'spells' | 'equipment' | 'features' | 'notes';

interface Tab {
  id: TabId;
  label: string;
  content: ReactNode;
}

export function ModularSheetLayout({ sections }: LayoutProps): JSX.Element {
  const [activeTab, setActiveTab] = useState<TabId>('stats');

  const tabs: Tab[] = [
    { id: 'stats', label: 'Stats', content: sections.stats },
    { id: 'spells', label: 'Spells', content: sections.spells },
    { id: 'equipment', label: 'Inventory', content: sections.equipment },
    { id: 'features', label: 'Features & Traits', content: sections.features ?? null },
    { id: 'notes', label: 'Notes', content: sections.notes },
  ].filter((t) => t.content != null) as Tab[];

  const hasBanner = sections.banner != null;
  const hasSidebar = sections.sidebar != null;

  return (
    <div className="modular-sheet">
      {hasBanner && <div className="modular-sheet__banner">{sections.banner}</div>}
      <div className="modular-sheet__combat-strip">{sections.combat}</div>
      <div className="modular-sheet__body">
        {hasSidebar && <div className="modular-sheet__sidebar">{sections.sidebar}</div>}
        <div className="modular-sheet__main">
          <div className="modular-sheet__tabs">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                className={`modular-sheet__tab ${activeTab === tab.id ? 'modular-sheet__tab--active' : ''}`}
                onClick={() => setActiveTab(tab.id)}
                type="button"
              >
                {tab.label}
              </button>
            ))}
          </div>
          <div className="modular-sheet__content">
            {tabs.find((t) => t.id === activeTab)?.content}
          </div>
        </div>
      </div>
    </div>
  );
}
