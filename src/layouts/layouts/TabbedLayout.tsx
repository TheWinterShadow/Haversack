/**
 * Tabbed Navigation Layout
 * Traditional horizontal tabs at top, one section at a time
 */

import { useState, type ReactNode } from 'react';
import type { LayoutProps } from '@/types/layout';
import './TabbedLayout.css';

type TabId = 'stats' | 'combat' | 'spells' | 'equipment' | 'notes';

interface Tab {
  id: TabId;
  label: string;
  content: ReactNode;
}

/**
 * TabbedLayout component
 * Displays character sheet sections in a tabbed interface
 */
export function TabbedLayout({ sections }: LayoutProps): JSX.Element {
  const [activeTab, setActiveTab] = useState<TabId>('stats');

  const tabs: Tab[] = [
    { id: 'stats', label: 'Stats', content: sections.stats },
    { id: 'combat', label: 'Combat', content: sections.combat },
    { id: 'spells', label: 'Spells', content: sections.spells },
    { id: 'equipment', label: 'Equipment', content: sections.equipment },
    { id: 'notes', label: 'Notes', content: sections.notes },
  ];

  return (
    <div className="tabbed-layout">
      <div className="tabbed-layout__tabs">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            className={`tabbed-layout__tab ${activeTab === tab.id ? 'tabbed-layout__tab--active' : ''}`}
            onClick={() => setActiveTab(tab.id)}
            type="button"
          >
            {tab.label}
          </button>
        ))}
      </div>
      <div className="tabbed-layout__content">
        {tabs.find((tab) => tab.id === activeTab)?.content}
      </div>
    </div>
  );
}
