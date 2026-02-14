/**
 * High Fantasy Ornate Theme
 * Regal with gold and jewel tones
 */

import type { Theme } from '@/types/theme';

export const ornateTheme: Theme = {
  name: 'ornate',
  displayName: 'High Fantasy Ornate',
  colors: {
    bgPrimary: '#1A1A2E',
    bgSecondary: '#16213E',
    bgTertiary: '#0F3460',
    textPrimary: '#F4D03F',
    textSecondary: '#F7DC6F',
    accentPrimary: '#FFD700',
    accentSecondary: '#FFA500',
    accentTertiary: '#FF6347',
    success: '#32CD32',
    warning: '#FFD700',
    danger: '#DC143C',
    info: '#4169E1',
    borderColor: '#2E4057',
    shadow: 'rgba(255, 215, 0, 0.3)',
    glow: 'rgba(244, 208, 63, 0.4)',
  },
  typography: {
    headingFont: 'Cinzel, serif',
    bodyFont: 'Crimson Text, serif',
    monospaceFont: 'Courier New, monospace',
  },
  components: {
    borderRadius: '4px',
    cardStyle: 'elevated',
    buttonStyle: 'raised',
  },
};
