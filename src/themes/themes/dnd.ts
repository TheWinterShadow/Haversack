/**
 * D&D Beyond Theme
 * Red/dark palette for the D&D Beyond–style layout; also sets global DDB colors when this theme is active
 */

import type { Theme } from '@/types/theme';

export const dndTheme: Theme = {
  name: 'dnd',
  displayName: 'D&D Beyond',
  colors: {
    bgPrimary: '#faf8f4',
    bgSecondary: '#f5f0e8',
    bgTertiary: '#e8e0d5',
    textPrimary: '#2c2416',
    textSecondary: '#5c5244',
    accentPrimary: '#c41e3a',
    accentSecondary: '#a01830',
    accentTertiary: '#8b6914',
    success: '#228B22',
    warning: '#FF8C00',
    danger: '#c41e3a',
    info: '#4682B4',
    borderColor: '#d4c9b8',
    shadow: 'rgba(196, 30, 58, 0.15)',
    glow: 'rgba(196, 30, 58, 0.2)',
    ddb: {
      headerBg: '#2d2d2d',
      headerBorder: '#c41e3a',
      accent: '#c41e3a',
      accentHover: '#a01830',
      panelBg: '#fff',
      panelBorder: '#c41e3a',
      bodyBg: '#252525',
      textOnAccent: '#fff',
    },
  },
  typography: {
    headingFont: 'Georgia, serif',
    bodyFont: 'Roboto, sans-serif',
    monospaceFont: 'Courier New, monospace',
  },
  components: {
    borderRadius: '6px',
    cardStyle: 'outlined',
    buttonStyle: 'raised',
  },
};
