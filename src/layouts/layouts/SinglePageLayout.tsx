/**
 * Single Page Scroll Layout
 * Traditional paper sheet layout, one long scrollable page
 */

import { type ReactNode } from 'react';
import type { LayoutProps } from '@/types/layout';
import './SinglePageLayout.css';

interface Section {
  id: string;
  title: string;
  content: ReactNode;
}

/**
 * SinglePageLayout component
 * Displays character sheet as a single scrollable page
 */
export function SinglePageLayout({ sections }: LayoutProps): JSX.Element {
  const pageSections: Section[] = [
    { id: 'stats', title: 'Ability Scores & Skills', content: sections.stats },
    { id: 'combat', title: 'Combat Statistics', content: sections.combat },
    { id: 'spells', title: 'Spellcasting', content: sections.spells },
    { id: 'equipment', title: 'Equipment & Inventory', content: sections.equipment },
    { id: 'notes', title: 'Notes & Campaign Events', content: sections.notes },
  ];

  return (
    <div className="single-page-layout">
      <div className="single-page-layout__container">
        {pageSections.map((section, index) => (
          <section key={section.id} className="single-page-layout__section">
            <h2 className="single-page-layout__section-title">{section.title}</h2>
            <div className="single-page-layout__section-content">{section.content}</div>
            {index < pageSections.length - 1 && <hr className="single-page-layout__divider" />}
          </section>
        ))}
      </div>
    </div>
  );
}
