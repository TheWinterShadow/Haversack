/**
 * Forest Grove Theme
 * Nature-inspired with greens and earth tones
 */

import type { Theme } from '@/types/theme';

export const forestTheme: Theme = {
  name: 'forest',
  displayName: 'Forest Grove',
  colors: {
    bgPrimary: '#F5F5E8',
    bgSecondary: '#E8E8D5',
    bgTertiary: '#DCDCC5',
    textPrimary: '#2D3E2D',
    textSecondary: '#4A5A4A',
    accentPrimary: '#6B8E23',
    accentSecondary: '#8B7355',
    accentTertiary: '#A0522D',
    success: '#228B22',
    warning: '#DAA520',
    danger: '#8B4513',
    info: '#4682B4',
    borderColor: '#C0C0A0',
    shadow: 'rgba(45, 62, 45, 0.15)',
  },
  typography: {
    headingFont: 'Merriweather, serif',
    bodyFont: 'Lato, sans-serif',
    monospaceFont: 'Courier New, monospace',
  },
  components: {
    borderRadius: '6px',
    cardStyle: 'flat',
    buttonStyle: 'flat',
  },
};
