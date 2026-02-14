/**
 * Minimalist Modern Theme
 * Clean and simple with maximum readability
 */

import type { Theme } from '@/types/theme';

export const minimalistTheme: Theme = {
  name: 'minimalist',
  displayName: 'Minimalist Modern',
  colors: {
    bgPrimary: '#FFFFFF',
    bgSecondary: '#F8F9FA',
    bgTertiary: '#E9ECEF',
    textPrimary: '#212529',
    textSecondary: '#6C757D',
    accentPrimary: '#007BFF',
    accentSecondary: '#6C757D',
    accentTertiary: '#28A745',
    success: '#28A745',
    warning: '#FFC107',
    danger: '#DC3545',
    info: '#17A2B8',
    borderColor: '#DEE2E6',
    shadow: 'rgba(0, 0, 0, 0.1)',
  },
  typography: {
    headingFont: 'Roboto, sans-serif',
    bodyFont: 'Roboto, sans-serif',
    monospaceFont: 'Roboto Mono, monospace',
  },
  components: {
    borderRadius: '4px',
    cardStyle: 'outlined',
    buttonStyle: 'flat',
  },
};
