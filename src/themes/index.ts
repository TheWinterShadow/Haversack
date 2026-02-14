/**
 * Theme system exports
 */

import type { Theme, ThemeName } from '@/types/theme';
import { parchmentTheme } from './themes/parchment';
import { midnightTheme } from './themes/midnight';
import { forestTheme } from './themes/forest';
import { arcaneTheme } from './themes/arcane';
import { minimalistTheme } from './themes/minimalist';
import { steampunkTheme } from './themes/steampunk';
import { cyberpunkTheme } from './themes/cyberpunk';
import { eldritchTheme } from './themes/eldritch';
import { sunsetTheme } from './themes/sunset';
import { oceanTheme } from './themes/ocean';
import { ornateTheme } from './themes/ornate';
import { crimsonTheme } from './themes/crimson';
import { dndTheme } from './themes/dnd';

/**
 * All available themes
 */
export const themes: Record<ThemeName, Theme> = {
  parchment: parchmentTheme,
  midnight: midnightTheme,
  forest: forestTheme,
  arcane: arcaneTheme,
  minimalist: minimalistTheme,
  steampunk: steampunkTheme,
  cyberpunk: cyberpunkTheme,
  eldritch: eldritchTheme,
  sunset: sunsetTheme,
  ocean: oceanTheme,
  ornate: ornateTheme,
  crimson: crimsonTheme,
  dnd: dndTheme,
};

/**
 * Gets a theme by name
 * @param name - Theme name
 * @returns Theme object
 */
export function getTheme(name: ThemeName): Theme {
  return themes[name];
}

/**
 * Gets all available theme names
 * @returns Array of theme names
 */
export function getAllThemeNames(): ThemeName[] {
  return Object.keys(themes) as ThemeName[];
}

export * from './types';
export * from './ThemeProvider';
