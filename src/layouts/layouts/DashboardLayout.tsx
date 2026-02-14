/**
 * Dashboard with Widgets Layout
 * Customizable widget-based layout with drag-and-drop
 */

import { useState, type ReactNode } from 'react';
import type { LayoutProps } from '@/types/layout';
import './DashboardLayout.css';

interface Widget {
  id: string;
  title: string;
  content: ReactNode;
  x: number;
  y: number;
  w: number;
  h: number;
}

/**
 * DashboardLayout component
 * Displays character sheet as customizable widgets
 * Note: Full drag-and-drop implementation would require a library like react-grid-layout
 * This is a simplified version with basic grid positioning
 */
export function DashboardLayout({ sections }: LayoutProps): JSX.Element {
  const [widgets] = useState<Widget[]>([
    { id: 'stats', title: 'Stats', content: sections.stats, x: 0, y: 0, w: 2, h: 2 },
    { id: 'combat', title: 'Combat', content: sections.combat, x: 2, y: 0, w: 2, h: 2 },
    { id: 'spells', title: 'Spells', content: sections.spells, x: 0, y: 2, w: 3, h: 2 },
    { id: 'equipment', title: 'Equipment', content: sections.equipment, x: 3, y: 2, w: 1, h: 2 },
    { id: 'notes', title: 'Notes', content: sections.notes, x: 0, y: 4, w: 4, h: 1 },
  ]);

  return (
    <div className="dashboard-layout">
      <div className="dashboard-layout__grid">
        {widgets.map((widget) => (
          <div
            key={widget.id}
            className="dashboard-layout__widget"
            style={{
              gridColumn: `span ${widget.w}`,
              gridRow: `span ${widget.h}`,
            }}
          >
            <div className="dashboard-layout__widget-header">
              <h3 className="dashboard-layout__widget-title">{widget.title}</h3>
            </div>
            <div className="dashboard-layout__widget-content">{widget.content}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
