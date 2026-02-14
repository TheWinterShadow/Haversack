/**
 * Layout Provider
 * React context provider for layout management
 */

import { createContext, useContext, useState, useEffect, type ReactNode } from 'react';
import type { Layout, LayoutName } from '@/types/layout';
import { layouts, getLayout } from './index';
import { STORAGE_KEYS } from '@/core/enums/constants';

interface LayoutContextType {
  layout: Layout;
  layoutName: LayoutName;
  setLayout: (name: LayoutName) => void;
}

const LayoutContext = createContext<LayoutContextType | undefined>(undefined);

interface LayoutProviderProps {
  children: ReactNode;
  defaultLayout?: LayoutName;
}

/**
 * LayoutProvider component
 * Provides layout context to all child components
 */
export function LayoutProvider({ children, defaultLayout = 'tabbed' }: LayoutProviderProps): JSX.Element {
  const [layoutName, setLayoutNameState] = useState<LayoutName>(() => {
    // Load from localStorage or use default
    const stored = localStorage.getItem(STORAGE_KEYS.LAYOUT) as LayoutName | null;
    return stored && stored in layouts ? stored : defaultLayout;
  });

  const [layout, setLayoutState] = useState<Layout>(() => getLayout(layoutName));

  // Update layout when layoutName changes
  useEffect(() => {
    setLayoutState(getLayout(layoutName));
    localStorage.setItem(STORAGE_KEYS.LAYOUT, layoutName);
  }, [layoutName]);

  const setLayout = (name: LayoutName): void => {
    setLayoutNameState(name);
  };

  return <LayoutContext.Provider value={{ layout, layoutName, setLayout }}>{children}</LayoutContext.Provider>;
}

/**
 * Hook to use layout context
 * @returns Layout context value
 */
export function useLayout(): LayoutContextType {
  const context = useContext(LayoutContext);
  if (context === undefined) {
    throw new Error('useLayout must be used within a LayoutProvider');
  }
  return context;
}
