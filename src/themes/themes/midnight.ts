/**
 * Midnight Dungeon Theme
 * Dark mode with purple and cyan accents
 */

import type { Theme } from '@/types/theme';

export const midnightTheme: Theme = {
  name: 'midnight',
  displayName: 'Midnight Dungeon',
  colors: {
    bgPrimary: '#0F0E17',
    bgSecondary: '#1A1825',
    bgTertiary: '#242030',
    textPrimary: '#E8E6F0',
    textSecondary: '#B8B5C7',
    accentPrimary: '#7B68EE',
    accentSecondary: '#00D4FF',
    accentTertiary: '#FFD700',
    success: '#4EC9B0',
    warning: '#FFB84D',
    danger: '#FF6B6B',
    info: '#7B68EE',
    borderColor: '#2D2A3E',
    shadow: 'rgba(123, 104, 238, 0.3)',
    glow: 'rgba(0, 212, 255, 0.3)',
  },
  typography: {
    headingFont: 'Orbitron, sans-serif',
    bodyFont: 'Inter, sans-serif',
    monospaceFont: 'JetBrains Mono, monospace',
  },
  components: {
    borderRadius: '8px',
    cardStyle: 'elevated',
    buttonStyle: 'raised',
  },
};
