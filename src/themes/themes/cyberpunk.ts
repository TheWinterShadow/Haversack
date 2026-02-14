/**
 * Cyberpunk Neon Theme
 * Futuristic with neon colors
 */

import type { Theme } from '@/types/theme';

export const cyberpunkTheme: Theme = {
  name: 'cyberpunk',
  displayName: 'Cyberpunk Neon',
  colors: {
    bgPrimary: '#0D0D0D',
    bgSecondary: '#1A1A1A',
    bgTertiary: '#262626',
    textPrimary: '#00FF41',
    textSecondary: '#00CC33',
    accentPrimary: '#FF00FF',
    accentSecondary: '#00FFFF',
    accentTertiary: '#FFFF00',
    success: '#00FF41',
    warning: '#FFFF00',
    danger: '#FF0040',
    info: '#00FFFF',
    borderColor: '#333333',
    shadow: 'rgba(0, 255, 65, 0.3)',
    glow: 'rgba(255, 0, 255, 0.5)',
  },
  typography: {
    headingFont: 'Orbitron, sans-serif',
    bodyFont: 'Rajdhani, sans-serif',
    monospaceFont: 'JetBrains Mono, monospace',
  },
  components: {
    borderRadius: '0px',
    cardStyle: 'outlined',
    buttonStyle: 'flat',
  },
};
