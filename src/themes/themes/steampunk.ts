/**
 * Steampunk Workshop Theme
 * Industrial with brass and copper
 */

import type { Theme } from '@/types/theme';

export const steampunkTheme: Theme = {
  name: 'steampunk',
  displayName: 'Steampunk Workshop',
  colors: {
    bgPrimary: '#2C2416',
    bgSecondary: '#3D3424',
    bgTertiary: '#4D4332',
    textPrimary: '#E8DCC6',
    textSecondary: '#C4B5A0',
    accentPrimary: '#CD7F32',
    accentSecondary: '#B87333',
    accentTertiary: '#8B6914',
    success: '#8B6914',
    warning: '#CD7F32',
    danger: '#8B4513',
    info: '#4682B4',
    borderColor: '#5D5240',
    shadow: 'rgba(205, 127, 50, 0.3)',
    glow: 'rgba(184, 115, 51, 0.4)',
  },
  typography: {
    headingFont: 'Cinzel, serif',
    bodyFont: 'Crimson Text, serif',
    monospaceFont: 'Courier New, monospace',
  },
  components: {
    borderRadius: '2px',
    cardStyle: 'outlined',
    buttonStyle: 'raised',
  },
};
