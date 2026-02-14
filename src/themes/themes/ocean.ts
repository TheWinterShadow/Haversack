/**
 * Ocean Depths Theme
 * Aquatic with blues and teals
 */

import type { Theme } from '@/types/theme';

export const oceanTheme: Theme = {
  name: 'ocean',
  displayName: 'Ocean Depths',
  colors: {
    bgPrimary: '#E0F2F1',
    bgSecondary: '#B2DFDB',
    bgTertiary: '#80CBC4',
    textPrimary: '#004D40',
    textSecondary: '#00695C',
    accentPrimary: '#00897B',
    accentSecondary: '#00ACC1',
    accentTertiary: '#0288D1',
    success: '#00796B',
    warning: '#FFA726',
    danger: '#E64A19',
    info: '#0277BD',
    borderColor: '#4DB6AC',
    shadow: 'rgba(0, 137, 123, 0.2)',
  },
  typography: {
    headingFont: 'Montserrat, sans-serif',
    bodyFont: 'Open Sans, sans-serif',
    monospaceFont: 'Roboto Mono, monospace',
  },
  components: {
    borderRadius: '8px',
    cardStyle: 'flat',
    buttonStyle: 'flat',
  },
};
