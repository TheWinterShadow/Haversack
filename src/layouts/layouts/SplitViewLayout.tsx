/**
 * Split View Layout
 * Two-column layout optimized for widescreen displays
 */

import type { LayoutProps } from '@/types/layout';
import './SplitViewLayout.css';

/**
 * SplitViewLayout component
 * Displays character sheet in a two-column split view
 */
export function SplitViewLayout({ sections }: LayoutProps): JSX.Element {
  return (
    <div className="split-view-layout">
      <div className="split-view-layout__left">
        <div className="split-view-layout__section">
          <h2 className="split-view-layout__section-title">Stats</h2>
          {sections.stats}
        </div>
        <div className="split-view-layout__section">
          <h2 className="split-view-layout__section-title">Combat</h2>
          {sections.combat}
        </div>
      </div>
      <div className="split-view-layout__right">
        <div className="split-view-layout__section">
          <h2 className="split-view-layout__section-title">Spells</h2>
          {sections.spells}
        </div>
        <div className="split-view-layout__section">
          <h2 className="split-view-layout__section-title">Equipment</h2>
          {sections.equipment}
        </div>
        <div className="split-view-layout__section">
          <h2 className="split-view-layout__section-title">Notes</h2>
          {sections.notes}
        </div>
      </div>
    </div>
  );
}
