/**
 * Eldritch Horror Theme
 * Cosmic horror with deep purples
 */

import type { Theme } from '@/types/theme';

export const eldritchTheme: Theme = {
  name: 'eldritch',
  displayName: 'Eldritch Horror',
  colors: {
    bgPrimary: '#0A0A0F',
    bgSecondary: '#151520',
    bgTertiary: '#1F1F2E',
    textPrimary: '#C8A2C8',
    textSecondary: '#9B7A9B',
    accentPrimary: '#9370DB',
    accentSecondary: '#BA55D3',
    accentTertiary: '#DA70D6',
    success: '#4B0082',
    warning: '#8B008B',
    danger: '#8B0000',
    info: '#483D8B',
    borderColor: '#2F2F3F',
    shadow: 'rgba(147, 112, 219, 0.4)',
    glow: 'rgba(186, 85, 211, 0.5)',
  },
  typography: {
    headingFont: 'Cinzel, serif',
    bodyFont: 'Crimson Text, serif',
    monospaceFont: 'Courier New, monospace',
  },
  components: {
    borderRadius: '8px',
    cardStyle: 'elevated',
    buttonStyle: 'raised',
  },
};
