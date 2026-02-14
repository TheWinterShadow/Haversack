/**
 * D&D Beyond style layout: dark header, ability row, combat row, 3-column body (saves/senses/profs | skills | tabbed content)
 */

import { useState, type ReactNode } from 'react';
import type { LayoutProps } from '@/types/layout';
import './BeyondLayout.css';

type MainTabId = 'actions' | 'spells' | 'inventory' | 'features' | 'background' | 'notes' | 'extras';

interface TabSpec {
  id: MainTabId;
  label: string;
  content: ReactNode;
}

export function BeyondLayout({ sections }: LayoutProps): JSX.Element {
  const [activeTab, setActiveTab] = useState<MainTabId>('actions');

  const tabs: TabSpec[] = [
    { id: 'actions', label: 'Actions', content: sections.actions ?? null },
    { id: 'spells', label: 'Spells', content: sections.spells },
    { id: 'inventory', label: 'Inventory', content: sections.equipment },
    { id: 'features', label: 'Features & Traits', content: sections.features ?? null },
    { id: 'background', label: 'Background', content: sections.background ?? null },
    { id: 'notes', label: 'Notes', content: sections.notes },
    { id: 'extras', label: 'Extras', content: sections.extras ?? null },
  ].filter((t) => t.content != null) as TabSpec[];

  const effectiveTab =
    tabs.length > 0 && tabs.some((t) => t.id === activeTab) ? activeTab : (tabs[0]?.id ?? 'actions');

  const hasBanner = sections.banner != null;
  const hasAbilityRow = sections.abilityRow != null;
  const hasCombatRow = sections.combatRow != null;
  const hasLeftColumn = sections.leftColumn != null;
  const hasSkills = sections.skills != null;

  return (
    <div className="beyond-layout">
      {hasBanner && <div className="beyond-layout__banner">{sections.banner}</div>}
      {hasAbilityRow && <div className="beyond-layout__ability-row">{sections.abilityRow}</div>}
      {hasCombatRow && <div className="beyond-layout__combat-row">{sections.combatRow}</div>}

      <div className="beyond-layout__body">
        {hasLeftColumn && (
          <aside className="beyond-layout__left">
            {sections.leftColumn}
          </aside>
        )}
        {hasSkills && (
          <aside className="beyond-layout__middle">
            {sections.skills}
          </aside>
        )}
        <main className="beyond-layout__right">
          <div className="beyond-layout__tabs">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                type="button"
                className={`beyond-layout__tab ${effectiveTab === tab.id ? 'beyond-layout__tab--active' : ''}`}
                onClick={() => setActiveTab(tab.id)}
              >
                {tab.label}
              </button>
            ))}
          </div>
          <div className="beyond-layout__content">
            {tabs.find((t) => t.id === effectiveTab)?.content}
          </div>
        </main>
      </div>
    </div>
  );
}
