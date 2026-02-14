/**
 * Card Grid Layout
 * Modular cards in responsive grid, everything visible with scrolling
 */

import { type ReactNode } from 'react';
import type { LayoutProps } from '@/types/layout';
import './CardGridLayout.css';

interface Card {
  id: string;
  title: string;
  content: ReactNode;
  span?: number; // Grid span (1-4)
}

/**
 * CardGridLayout component
 * Displays character sheet sections as cards in a grid
 */
export function CardGridLayout({ sections }: LayoutProps): JSX.Element {
  const cards: Card[] = [
    { id: 'stats', title: 'Stats', content: sections.stats, span: 2 },
    { id: 'combat', title: 'Combat', content: sections.combat, span: 2 },
    { id: 'spells', title: 'Spells', content: sections.spells, span: 3 },
    { id: 'equipment', title: 'Equipment', content: sections.equipment, span: 2 },
    { id: 'notes', title: 'Notes', content: sections.notes, span: 3 },
  ];

  return (
    <div className="card-grid-layout">
      <div className="card-grid-layout__grid">
        {cards.map((card) => (
          <div
            key={card.id}
            className="card-grid-layout__card"
            style={{ gridColumn: `span ${card.span || 1}` }}
          >
            <h2 className="card-grid-layout__card-title">{card.title}</h2>
            <div className="card-grid-layout__card-content">{card.content}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
