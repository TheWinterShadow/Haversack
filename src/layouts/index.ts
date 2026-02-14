/**
 * Layout system exports
 */

import type { Layout, LayoutName } from '@/types/layout';
import { TabbedLayout } from './layouts/TabbedLayout';
import { SidebarLayout } from './layouts/SidebarLayout';
import { CardGridLayout } from './layouts/CardGridLayout';
import { SinglePageLayout } from './layouts/SinglePageLayout';
import { SplitViewLayout } from './layouts/SplitViewLayout';
import { AccordionLayout } from './layouts/AccordionLayout';
import { DashboardLayout } from './layouts/DashboardLayout';
import { FloatingPanelsLayout } from './layouts/FloatingPanelsLayout';
import { CommandCenterLayout } from './layouts/CommandCenterLayout';
import { ModularSheetLayout } from './layouts/ModularSheetLayout';
import { BeyondLayout } from './layouts/BeyondLayout';

/**
 * All available layouts
 */
export const layouts: Record<LayoutName, Layout> = {
  tabbed: {
    name: 'tabbed',
    displayName: 'Tabbed Navigation',
    component: TabbedLayout,
    mobileOptimized: true,
    desktopOptimized: true,
    description: 'Traditional horizontal tabs at top, one section at a time',
  },
  sidebar: {
    name: 'sidebar',
    displayName: 'Sidebar Navigation',
    component: SidebarLayout,
    mobileOptimized: true,
    desktopOptimized: true,
    description: 'Left sidebar menu with main content area on right',
  },
  'card-grid': {
    name: 'card-grid',
    displayName: 'Card Grid',
    component: CardGridLayout,
    mobileOptimized: true,
    desktopOptimized: true,
    description: 'Modular cards in responsive grid, everything visible with scrolling',
  },
  'single-page': {
    name: 'single-page',
    displayName: 'Single Page Scroll',
    component: SinglePageLayout,
    mobileOptimized: true,
    desktopOptimized: true,
    description: 'Traditional paper sheet layout, one long scrollable page',
  },
  'split-view': {
    name: 'split-view',
    displayName: 'Split View',
    component: SplitViewLayout,
    mobileOptimized: false,
    desktopOptimized: true,
    description: 'Two-column layout optimized for widescreen displays',
  },
  accordion: {
    name: 'accordion',
    displayName: 'Accordion',
    component: AccordionLayout,
    mobileOptimized: true,
    desktopOptimized: true,
    description: 'Space-efficient collapsible sections, expand as needed',
  },
  dashboard: {
    name: 'dashboard',
    displayName: 'Dashboard',
    component: DashboardLayout,
    mobileOptimized: true,
    desktopOptimized: true,
    description: 'Customizable widget-based layout with drag-and-drop',
  },
  'floating-panels': {
    name: 'floating-panels',
    displayName: 'Floating Panels',
    component: FloatingPanelsLayout,
    mobileOptimized: true,
    desktopOptimized: true,
    description: 'Overlay panels on main view, modern app-like interface',
  },
  'command-center': {
    name: 'command-center',
    displayName: 'Command Center',
    component: CommandCenterLayout,
    mobileOptimized: true,
    desktopOptimized: true,
    description: 'See everything at a glance with quick rolls (initiative, attack, saves, spells) and all sections visible',
  },
  modular: {
    name: 'modular',
    displayName: 'Modular Sheet',
    component: ModularSheetLayout,
    mobileOptimized: true,
    desktopOptimized: true,
    description: 'D&D Beyond style: banner, combat strip, sidebar (saves/senses/proficiencies), and tabbed content',
  },
  beyond: {
    name: 'beyond',
    displayName: 'D&D Beyond',
    component: BeyondLayout,
    mobileOptimized: false,
    desktopOptimized: true,
    description: 'Mimics D&D Beyond: dark header, ability/combat card rows, three-column body with Actions/Spells/Inventory tabs',
  },
};

/**
 * Gets a layout by name
 * @param name - Layout name
 * @returns Layout object
 */
export function getLayout(name: LayoutName): Layout {
  return layouts[name];
}

/**
 * Gets all available layout names
 * @returns Array of layout names
 */
export function getAllLayoutNames(): LayoutName[] {
  return Object.keys(layouts) as LayoutName[];
}

export * from './types';
export * from './LayoutProvider';
