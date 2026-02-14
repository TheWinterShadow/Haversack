/**
 * Sunset Tavern Theme
 * Warm and cozy with oranges and reds
 */

import type { Theme } from '@/types/theme';

export const sunsetTheme: Theme = {
  name: 'sunset',
  displayName: 'Sunset Tavern',
  colors: {
    bgPrimary: '#FFF5E6',
    bgSecondary: '#FFE8CC',
    bgTertiary: '#FFD9B3',
    textPrimary: '#4A2C1A',
    textSecondary: '#6B4423',
    accentPrimary: '#FF6B35',
    accentSecondary: '#F7931E',
    accentTertiary: '#FFB84D',
    success: '#8B6914',
    warning: '#FF6B35',
    danger: '#CC4125',
    info: '#4682B4',
    borderColor: '#E6C9A8',
    shadow: 'rgba(255, 107, 53, 0.2)',
  },
  typography: {
    headingFont: 'Playfair Display, serif',
    bodyFont: 'Lora, serif',
    monospaceFont: 'Courier New, monospace',
  },
  components: {
    borderRadius: '6px',
    cardStyle: 'elevated',
    buttonStyle: 'raised',
  },
};
