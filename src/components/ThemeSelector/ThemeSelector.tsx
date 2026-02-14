/**
 * Theme Selector Component
 * Allows users to select from all available themes
 */

import { useTheme } from '@/themes/ThemeProvider';
import { getAllThemeNames, getTheme } from '@/themes';
import './ThemeSelector.css';

/**
 * ThemeSelector component
 * Displays all available themes with color swatches for selection
 */
export function ThemeSelector(): JSX.Element {
  const { theme, setTheme } = useTheme();
  const themeNames = getAllThemeNames();

  return (
    <div className="theme-selector">
      <h3 className="theme-selector__title">Select Theme</h3>
      <div className="theme-selector__grid">
        {themeNames.map((themeName) => {
          const themeConfig = getTheme(themeName);
          const isActive = theme.name === themeName;

          return (
            <button
              key={themeName}
              className={`theme-selector__item ${isActive ? 'theme-selector__item--active' : ''}`}
              onClick={() => setTheme(themeName)}
              type="button"
              title={themeConfig.displayName}
            >
              <div
                className="theme-selector__swatch"
                style={{
                  background: `linear-gradient(135deg, ${themeConfig.colors.bgPrimary} 0%, ${themeConfig.colors.accentPrimary} 100%)`,
                }}
              />
              <span className="theme-selector__label">{themeConfig.displayName}</span>
              {isActive && <span className="theme-selector__check">✓</span>}
            </button>
          );
        })}
      </div>
    </div>
  );
}
