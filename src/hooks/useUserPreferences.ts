/**
 * User Preferences Hook
 * Manages theme and layout preferences
 */

import { useState, useEffect } from 'react';
import type { ThemeName } from '@/types/theme';
import type { LayoutName } from '@/types/layout';
import { STORAGE_KEYS } from '@/core/enums/constants';

interface UserPreferences {
  theme: ThemeName;
  layout: LayoutName;
  updateTheme: (theme: ThemeName) => void;
  updateLayout: (layout: LayoutName) => void;
}

/**
 * Hook to manage user preferences (theme and layout)
 * @returns User preferences state and update functions
 */
export function useUserPreferences(): UserPreferences {
  const [theme, setTheme] = useState<ThemeName>(() => {
    const stored = localStorage.getItem(STORAGE_KEYS.THEME) as ThemeName | null;
    return stored || 'minimalist';
  });

  const [layout, setLayout] = useState<LayoutName>(() => {
    const stored = localStorage.getItem(STORAGE_KEYS.LAYOUT) as LayoutName | null;
    return stored || 'tabbed';
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.THEME, theme);
  }, [theme]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.LAYOUT, layout);
  }, [layout]);

  return {
    theme,
    layout,
    updateTheme: setTheme,
    updateLayout: setLayout,
  };
}
