/**
 * Parchment & Ink Theme
 * Classic fantasy with warm cream and brown ink
 */

import type { Theme } from '@/types/theme';

export const parchmentTheme: Theme = {
  name: 'parchment',
  displayName: 'Parchment & Ink',
  colors: {
    bgPrimary: '#F4E8D0',
    bgSecondary: '#F9F3E8',
    bgTertiary: '#FDF9F3',
    textPrimary: '#2C1810',
    textSecondary: '#5C4A3A',
    accentPrimary: '#C9A961',
    accentSecondary: '#8B4513',
    accentTertiary: '#4A5D7A',
    success: '#6B8E23',
    warning: '#D4A574',
    danger: '#8B4513',
    info: '#4A5D7A',
    borderColor: '#D4C4A8',
    shadow: 'rgba(44, 24, 16, 0.1)',
  },
  typography: {
    headingFont: 'Cinzel, serif',
    bodyFont: 'Crimson Pro, serif',
    monospaceFont: 'Courier New, monospace',
  },
  components: {
    borderRadius: '4px',
    cardStyle: 'elevated',
    buttonStyle: 'raised',
  },
};
