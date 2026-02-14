/**
 * Crimson Battlefield Theme
 * Warrior theme with reds and blacks
 */

import type { Theme } from '@/types/theme';

export const crimsonTheme: Theme = {
  name: 'crimson',
  displayName: 'Crimson Battlefield',
  colors: {
    bgPrimary: '#1A0000',
    bgSecondary: '#2D0000',
    bgTertiary: '#400000',
    textPrimary: '#FFE5E5',
    textSecondary: '#FFB3B3',
    accentPrimary: '#DC143C',
    accentSecondary: '#B22222',
    accentTertiary: '#8B0000',
    success: '#228B22',
    warning: '#FF8C00',
    danger: '#DC143C',
    info: '#4682B4',
    borderColor: '#4D0000',
    shadow: 'rgba(220, 20, 60, 0.4)',
    glow: 'rgba(220, 20, 60, 0.5)',
  },
  typography: {
    headingFont: 'Bebas Neue, sans-serif',
    bodyFont: 'Roboto, sans-serif',
    monospaceFont: 'Courier New, monospace',
  },
  components: {
    borderRadius: '4px',
    cardStyle: 'outlined',
    buttonStyle: 'raised',
  },
};
