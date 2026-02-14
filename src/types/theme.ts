/**
 * Theme system types
 */

export type ThemeName =
  | 'parchment'
  | 'midnight'
  | 'forest'
  | 'arcane'
  | 'minimalist'
  | 'steampunk'
  | 'cyberpunk'
  | 'eldritch'
  | 'sunset'
  | 'ocean'
  | 'ornate'
  | 'crimson'
  | 'dnd';

/** Optional colors for the D&D Beyond–style layout; when set, the Beyond layout uses these instead of defaults */
export interface DDBColors {
  headerBg: string;
  headerBorder: string;
  accent: string;
  accentHover: string;
  panelBg: string;
  panelBorder: string;
  bodyBg: string;
  textOnAccent: string;
}

export interface ColorPalette {
  // Primary Colors
  bgPrimary: string;
  bgSecondary: string;
  bgTertiary: string;
  textPrimary: string;
  textSecondary: string;

  // Accent Colors
  accentPrimary: string;
  accentSecondary?: string;
  accentTertiary?: string;

  // Status Colors
  success: string;
  warning: string;
  danger: string;
  info: string;

  // Borders & Effects
  borderColor: string;
  shadow?: string;
  glow?: string;

  /** Optional: colors for the D&D Beyond layout */
  ddb?: DDBColors;
}

export interface TypographyConfig {
  headingFont: string;
  bodyFont: string;
  monospaceFont: string;
}

export interface ComponentStyles {
  borderRadius: string;
  cardStyle: 'flat' | 'elevated' | 'outlined';
  buttonStyle: 'flat' | 'raised' | 'outlined';
}

export interface Theme {
  name: ThemeName;
  displayName: string;
  colors: ColorPalette;
  typography: TypographyConfig;
  components: ComponentStyles;
}
