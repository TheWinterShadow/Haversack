/**
 * Layout system types
 */

import type { ReactNode } from 'react';

export type LayoutName =
  | 'tabbed'
  | 'sidebar'
  | 'card-grid'
  | 'single-page'
  | 'split-view'
  | 'accordion'
  | 'dashboard'
  | 'floating-panels'
  | 'command-center'
  | 'modular'
  | 'beyond';

export interface LayoutProps {
  sections: {
    stats: ReactNode;
    combat: ReactNode;
    spells: ReactNode;
    equipment: ReactNode;
    notes: ReactNode;
    quickActions?: ReactNode;
    banner?: ReactNode;
    sidebar?: ReactNode;
    features?: ReactNode;
    /** D&D Beyond layout: top row of 6 ability cards */
    abilityRow?: ReactNode;
    /** D&D Beyond layout: second row (prof, speed, init, AC, HP, etc.) */
    combatRow?: ReactNode;
    /** D&D Beyond layout: left column (saves, senses, proficiencies) */
    leftColumn?: ReactNode;
    /** D&D Beyond layout: middle column skills list */
    skills?: ReactNode;
    /** D&D Beyond layout: Actions tab (attacks + combat actions) */
    actions?: ReactNode;
    /** D&D Beyond layout: Background tab */
    background?: ReactNode;
    /** D&D Beyond layout: Extras tab */
    extras?: ReactNode;
  };
}

export interface Layout {
  name: LayoutName;
  displayName: string;
  component: React.ComponentType<LayoutProps>;
  mobileOptimized: boolean;
  desktopOptimized: boolean;
  description: string;
}
