/**
 * Accordion/Collapsible Layout
 * Space-efficient collapsible sections, expand as needed
 */

import { useState, type ReactNode } from 'react';
import type { LayoutProps } from '@/types/layout';
import './AccordionLayout.css';

type SectionId = 'stats' | 'combat' | 'spells' | 'equipment' | 'notes';

interface AccordionSection {
  id: SectionId;
  title: string;
  content: ReactNode;
}

/**
 * AccordionLayout component
 * Displays character sheet sections in collapsible accordion format
 */
export function AccordionLayout({ sections }: LayoutProps): JSX.Element {
  const [expandedSections, setExpandedSections] = useState<Set<SectionId>>(new Set(['stats']));

  const accordionSections: AccordionSection[] = [
    { id: 'stats', title: 'Stats', content: sections.stats },
    { id: 'combat', title: 'Combat', content: sections.combat },
    { id: 'spells', title: 'Spells', content: sections.spells },
    { id: 'equipment', title: 'Equipment', content: sections.equipment },
    { id: 'notes', title: 'Notes', content: sections.notes },
  ];

  const toggleSection = (id: SectionId): void => {
    const newExpanded = new Set(expandedSections);
    if (newExpanded.has(id)) {
      newExpanded.delete(id);
    } else {
      newExpanded.add(id);
    }
    setExpandedSections(newExpanded);
  };

  return (
    <div className="accordion-layout">
      {accordionSections.map((section) => {
        const isExpanded = expandedSections.has(section.id);
        return (
          <div key={section.id} className="accordion-layout__item">
            <button
              className={`accordion-layout__header ${isExpanded ? 'accordion-layout__header--expanded' : ''}`}
              onClick={() => toggleSection(section.id)}
              type="button"
              aria-expanded={isExpanded}
            >
              <span className="accordion-layout__title">{section.title}</span>
              <span className="accordion-layout__icon">{isExpanded ? '−' : '+'}</span>
            </button>
            <div
              className={`accordion-layout__content ${isExpanded ? 'accordion-layout__content--expanded' : ''}`}
            >
              {section.content}
            </div>
          </div>
        );
      })}
    </div>
  );
}
