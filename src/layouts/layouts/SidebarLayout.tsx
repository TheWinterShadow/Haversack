/**
 * Sidebar Navigation Layout
 * Left sidebar menu with main content area on right
 */

import { useState, type ReactNode } from 'react';
import type { LayoutProps } from '@/types/layout';
import './SidebarLayout.css';

type SectionId = 'stats' | 'combat' | 'spells' | 'equipment' | 'notes';

interface Section {
  id: SectionId;
  label: string;
  icon?: string;
  content: ReactNode;
}

/**
 * SidebarLayout component
 * Displays character sheet with sidebar navigation
 */
export function SidebarLayout({ sections }: LayoutProps): JSX.Element {
  const [activeSection, setActiveSection] = useState<SectionId>('stats');
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const sectionList: Section[] = [
    { id: 'stats', label: 'Stats', content: sections.stats },
    { id: 'combat', label: 'Combat', content: sections.combat },
    { id: 'spells', label: 'Spells', content: sections.spells },
    { id: 'equipment', label: 'Equipment', content: sections.equipment },
    { id: 'notes', label: 'Notes', content: sections.notes },
  ];

  return (
    <div className="sidebar-layout">
      <aside className={`sidebar-layout__sidebar ${sidebarOpen ? 'sidebar-layout__sidebar--open' : 'sidebar-layout__sidebar--closed'}`}>
        <button
          className="sidebar-layout__toggle"
          onClick={() => setSidebarOpen(!sidebarOpen)}
          type="button"
          aria-label={sidebarOpen ? 'Close sidebar' : 'Open sidebar'}
        >
          {sidebarOpen ? '←' : '→'}
        </button>
        <nav className="sidebar-layout__nav">
          {sectionList.map((section) => (
            <button
              key={section.id}
              className={`sidebar-layout__nav-item ${activeSection === section.id ? 'sidebar-layout__nav-item--active' : ''}`}
              onClick={() => setActiveSection(section.id)}
              type="button"
            >
              {section.label}
            </button>
          ))}
        </nav>
      </aside>
      <main className="sidebar-layout__main">
        {sectionList.find((s) => s.id === activeSection)?.content}
      </main>
    </div>
  );
}
