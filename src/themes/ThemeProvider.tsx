/**
 * Theme Provider
 * React context provider for theme management
 */

import { createContext, useContext, useState, useEffect, type ReactNode } from 'react';
import type { Theme, ThemeName } from '@/types/theme';
import { themes, getTheme } from './index';
import { STORAGE_KEYS } from '@/core/enums/constants';

interface ThemeContextType {
  theme: Theme;
  themeName: ThemeName;
  setTheme: (name: ThemeName) => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

interface ThemeProviderProps {
  children: ReactNode;
  defaultTheme?: ThemeName;
}

/**
 * ThemeProvider component
 * Provides theme context to all child components
 */
export function ThemeProvider({ children, defaultTheme = 'minimalist' }: ThemeProviderProps): JSX.Element {
  const [themeName, setThemeNameState] = useState<ThemeName>(() => {
    // Load from localStorage or use default
    const stored = localStorage.getItem(STORAGE_KEYS.THEME) as ThemeName | null;
    return stored && stored in themes ? stored : defaultTheme;
  });

  const [theme, setThemeState] = useState<Theme>(() => getTheme(themeName));

  // Update theme when themeName changes
  useEffect(() => {
    setThemeState(getTheme(themeName));
    localStorage.setItem(STORAGE_KEYS.THEME, themeName);
  }, [themeName]);

  // Apply theme CSS variables
  useEffect(() => {
    const root = document.documentElement;
    root.style.setProperty('--bg-primary', theme.colors.bgPrimary);
    root.style.setProperty('--bg-secondary', theme.colors.bgSecondary);
    root.style.setProperty('--bg-tertiary', theme.colors.bgTertiary);
    root.style.setProperty('--text-primary', theme.colors.textPrimary);
    root.style.setProperty('--text-secondary', theme.colors.textSecondary);
    root.style.setProperty('--accent-primary', theme.colors.accentPrimary);
    root.style.setProperty('--accent-secondary', theme.colors.accentSecondary || theme.colors.accentPrimary);
    root.style.setProperty('--accent-tertiary', theme.colors.accentTertiary || theme.colors.accentPrimary);
    root.style.setProperty('--success', theme.colors.success);
    root.style.setProperty('--warning', theme.colors.warning);
    root.style.setProperty('--danger', theme.colors.danger);
    root.style.setProperty('--info', theme.colors.info);
    root.style.setProperty('--border-color', theme.colors.borderColor);
    root.style.setProperty('--shadow', theme.colors.shadow || 'rgba(0, 0, 0, 0.1)');
    root.style.setProperty('--glow', theme.colors.glow || 'transparent');
    root.style.setProperty('--heading-font', theme.typography.headingFont);
    root.style.setProperty('--body-font', theme.typography.bodyFont);
    root.style.setProperty('--monospace-font', theme.typography.monospaceFont);
    root.style.setProperty('--border-radius', theme.components.borderRadius);

    const ddb = theme.colors.ddb;
    if (ddb) {
      root.style.setProperty('--ddb-header-bg', ddb.headerBg);
      root.style.setProperty('--ddb-header-border', ddb.headerBorder);
      root.style.setProperty('--ddb-accent', ddb.accent);
      root.style.setProperty('--ddb-accent-hover', ddb.accentHover);
      root.style.setProperty('--ddb-panel-bg', ddb.panelBg);
      root.style.setProperty('--ddb-panel-border', ddb.panelBorder);
      root.style.setProperty('--ddb-body-bg', ddb.bodyBg);
      root.style.setProperty('--ddb-text-on-accent', ddb.textOnAccent);
    } else {
      root.style.removeProperty('--ddb-header-bg');
      root.style.removeProperty('--ddb-header-border');
      root.style.removeProperty('--ddb-accent');
      root.style.removeProperty('--ddb-accent-hover');
      root.style.removeProperty('--ddb-panel-bg');
      root.style.removeProperty('--ddb-panel-border');
      root.style.removeProperty('--ddb-body-bg');
      root.style.removeProperty('--ddb-text-on-accent');
    }

    root.className = `theme-${theme.name}`;
  }, [theme]);

  const setTheme = (name: ThemeName): void => {
    setThemeNameState(name);
  };

  return <ThemeContext.Provider value={{ theme, themeName, setTheme }}>{children}</ThemeContext.Provider>;
}

/**
 * Hook to use theme context
 * @returns Theme context value
 */
export function useTheme(): ThemeContextType {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
}
