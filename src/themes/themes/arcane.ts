/**
 * Arcane Library Theme
 * Scholarly with deep blues and purples
 */

import type { Theme } from '@/types/theme';

export const arcaneTheme: Theme = {
  name: 'arcane',
  displayName: 'Arcane Library',
  colors: {
    bgPrimary: '#1A1B2E',
    bgSecondary: '#252840',
    bgTertiary: '#2F3152',
    textPrimary: '#E8E8F0',
    textSecondary: '#B8B8C8',
    accentPrimary: '#6C5CE7',
    accentSecondary: '#A29BFE',
    accentTertiary: '#FD79A8',
    success: '#00B894',
    warning: '#FDCB6E',
    danger: '#E17055',
    info: '#74B9FF',
    borderColor: '#3D3F5C',
    shadow: 'rgba(108, 92, 231, 0.3)',
    glow: 'rgba(162, 155, 254, 0.3)',
  },
  typography: {
    headingFont: 'Playfair Display, serif',
    bodyFont: 'Source Sans Pro, sans-serif',
    monospaceFont: 'Fira Code, monospace',
  },
  components: {
    borderRadius: '6px',
    cardStyle: 'elevated',
    buttonStyle: 'raised',
  },
};
